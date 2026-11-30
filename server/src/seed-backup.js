import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import Scholarship from "./models/Scholarship.js";

const sampleScholarships = [
  {
    name: "Demo Undergraduate Merit Scholarship",
    provider: "Scholarship Sathi Demonstration Dataset",
    description: "A fictional sample record used to demonstrate scholarship search and eligibility matching for undergraduate students.",
    educationLevels: ["Undergraduate"],
    states: ["All India"],
    categories: [],
    minimumPercentage: 60,
    maximumFamilyIncome: 300000,
    benefits: "Illustrative financial assistance. This is not a real scholarship offer.",
    requiredDocuments: ["Previous academic marksheet", "Income certificate", "Institution ID"],
    deadline: new Date("2027-03-31T00:00:00.000Z"),
    officialUrl: "https://scholarships.gov.in/",
    sourceName: "Replace with the relevant official scheme guideline",
    lastVerified: null
  },
  {
    name: "Demo Need-Based Education Support",
    provider: "Scholarship Sathi Demonstration Dataset",
    description: "A fictional sample record for testing income-based scholarship discovery and chatbot explanations.",
    educationLevels: ["Undergraduate", "Postgraduate"],
    states: ["Karnataka"],
    categories: [],
    minimumPercentage: 50,
    maximumFamilyIncome: 250000,
    benefits: "Illustrative tuition support. This is not a real scholarship offer.",
    requiredDocuments: ["Income certificate", "Academic marksheet", "Bank account proof as required by the official scheme"],
    deadline: new Date("2027-02-28T00:00:00.000Z"),
    officialUrl: "https://ssp.postmatric.karnataka.gov.in/",
    sourceName: "Karnataka State Scholarship Portal (verify scheme-specific details)",
    lastVerified: null
  },
  {
    name: "Demo Postgraduate Academic Excellence Award",
    provider: "Scholarship Sathi Demonstration Dataset",
    description: "A fictional sample record for demonstrating postgraduate scholarship filters.",
    educationLevels: ["Postgraduate"],
    states: ["All India"],
    categories: [],
    minimumPercentage: 70,
    maximumFamilyIncome: null,
    benefits: "Illustrative academic award. This is not a real scholarship offer.",
    requiredDocuments: ["Graduation marksheets", "Admission proof"],
    deadline: null,
    officialUrl: "https://scholarships.gov.in/",
    sourceName: "Replace with the relevant official scheme guideline",
    lastVerified: null
  }
];

try {
  await connectDB();
  await Scholarship.deleteMany({ provider: "Scholarship Sathi Demonstration Dataset" });
  await Scholarship.insertMany(sampleScholarships);
  console.log(`Inserted ${sampleScholarships.length} clearly labelled demonstration records.`);
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
