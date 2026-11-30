import { Router } from "express";
import Groq from "groq-sdk";
import Scholarship from "../models/Scholarship.js";
import Chat from "../models/Chat.js";

const router = Router();

router.post("/", async (req, res, next) => {
  try {
    const { message, userId } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ message: "Please enter a question." });
    }

    if (message.length > 1500) {
      return res.status(400).json({
        message: "Please keep your question under 1,500 characters."
      });
    }

    if (!process.env.GROQ_API_KEY) {
      return res.status(503).json({
        message: "Groq API is not configured. Add GROQ_API_KEY to server/.env."
      });
    }

    // Retrieve scholarship information from MongoDB
    const records = await Scholarship.find({ isActive: true })
      .select(
        "name provider description educationLevels states categories minimumPercentage maximumFamilyIncome benefits requiredDocuments deadline officialUrl sourceName lastVerified"
      )
      .limit(30)
      .lean();

    const context = records.map((s, i) => ({
      id: i + 1,
      name: s.name,
      provider: s.provider,
      description: s.description,
      educationLevels: s.educationLevels,
      states: s.states,
      categories: s.categories,
      minimumPercentage: s.minimumPercentage,
      maximumFamilyIncome: s.maximumFamilyIncome,
      benefits: s.benefits,
      requiredDocuments: s.requiredDocuments,
      deadline: s.deadline,
      officialUrl: s.officialUrl,
      sourceName: s.sourceName,
      lastVerified: s.lastVerified
    }));

    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY
    });

    const prompt = `You are Scholarship Sathi, a careful scholarship information assistant for students in India.

Answer in clear, simple language. Use ONLY the scholarship context below for specific scheme facts. If the context does not contain the answer, say that you do not have verified information and direct the student to the relevant official source. Never invent deadlines, income limits, benefits, eligibility rules, or URLs. Distinguish a preliminary match from official eligibility. Encourage users to verify details before applying. Do not ask for Aadhaar numbers, passwords, bank details, or other highly sensitive credentials.

When useful, mention the scheme name and its official URL from the context.

Scholarship context:
${JSON.stringify(context)}

Student question:
${message.trim()}`;

    const response = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.3
    });

    const answer =
      response.choices?.[0]?.message?.content ||
      "I couldn't generate a response. Please try again.";

    // Optional chat history storage
    if (userId && typeof userId === "string" && userId.length <= 100) {
      await Chat.findOneAndUpdate(
        { userId },
        {
          $push: {
            messages: {
              $each: [
                { role: "user", content: message.trim() },
                { role: "assistant", content: answer }
              ]
            }
          }
        },
        { upsert: true, new: true }
      );
    }

    res.json({
      answer,
      sources: records.map((s) => ({
        name: s.name,
        url: s.officialUrl,
        lastVerified: s.lastVerified
      }))
    });
  } catch (error) {
    console.error("Groq chatbot error:", error);
    next(error);
  }
});

export default router;