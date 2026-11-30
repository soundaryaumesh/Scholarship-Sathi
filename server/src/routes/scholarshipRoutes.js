import { Router } from "express";
import Scholarship from "../models/Scholarship.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const { search = "", educationLevel = "", state = "" } = req.query;
    const filter = { isActive: true };

    if (educationLevel) filter.educationLevels = educationLevel;
    if (state) filter.states = { $in: [state, "All India"] };

    if (search.trim()) {
      filter.$or = [
        { name: { $regex: search.trim(), $options: "i" } },
        { provider: { $regex: search.trim(), $options: "i" } },
        { description: { $regex: search.trim(), $options: "i" } }
      ];
    }

    const scholarships = await Scholarship.find(filter).sort({ deadline: 1 }).limit(100);
    res.json({ scholarships });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const scholarship = await Scholarship.findOne({ _id: req.params.id, isActive: true });
    if (!scholarship) return res.status(404).json({ message: "Scholarship not found" });
    res.json({ scholarship });
  } catch (error) {
    next(error);
  }
});

router.post("/check-eligibility", async (req, res, next) => {
  try {
    const { educationLevel, state, percentage, familyIncome, category } = req.body;

    if (!educationLevel || !state || percentage === undefined || familyIncome === undefined) {
      return res.status(400).json({ message: "Please provide education level, state, percentage and family income." });
    }

    const pct = Number(percentage);
    const income = Number(familyIncome);
    if (!Number.isFinite(pct) || pct < 0 || pct > 100 || !Number.isFinite(income) || income < 0) {
      return res.status(400).json({ message: "Enter a valid percentage (0–100) and non-negative family income." });
    }

    const candidates = await Scholarship.find({
      isActive: true,
      educationLevels: educationLevel,
      states: { $in: [state, "All India"] }
    });

    const results = candidates.map((s) => {
      const checks = [
        { label: "Education level", passed: s.educationLevels.includes(educationLevel) },
        { label: "State", passed: s.states.includes("All India") || s.states.includes(state) },
        { label: "Minimum percentage", passed: s.minimumPercentage == null || pct >= s.minimumPercentage },
        { label: "Family income", passed: s.maximumFamilyIncome == null || income <= s.maximumFamilyIncome },
        { label: "Category", passed: !s.categories?.length || (category && s.categories.includes(category)) }
      ];
      return {
        scholarship: s,
        checks,
        likelyMatch: checks.every((check) => check.passed),
        note: "This is a preliminary match against the sample fields stored in this project, not an official eligibility decision."
      };
    });

    res.json({
      results: results.sort((a, b) => Number(b.likelyMatch) - Number(a.likelyMatch)),
      disclaimer: "Always verify the complete eligibility rules on the official scheme website before applying."
    });
  } catch (error) {
    next(error);
  }
});

export default router;
