import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import Scholarship from "./models/Scholarship.js";

const verifiedScholarships = [
  {
    name: "AICTE Pragati Scholarship Scheme (Technical Degree)",
    provider: "AICTE, Government of India",
    description:
      "Scholarship scheme for eligible girl students admitted to the first year of a technical degree course or second year through lateral entry in an AICTE-approved institution. Family income and other scheme conditions apply. Check the current official guidelines before applying.",
    educationLevels: ["Undergraduate"],
    states: ["All India"],
    categories: ["Female"],
    minimumPercentage: null,
    maximumFamilyIncome: null,
    benefits: "Financial assistance as prescribed under the applicable AICTE Pragati guidelines.",
    requiredDocuments: [
      "Aadhaar or applicable identity document",
      "Admission proof",
      "Previous academic marksheet",
      "Income certificate",
      "Bank account details",
      "Other documents specified in official guidelines"
    ],
    deadline: null,
    officialUrl: "https://scholarships.gov.in/All-Scholarships",
    sourceName: "National Scholarship Portal (NSP) - AICTE Pragati",
    lastVerified: new Date("2026-11-30"),
    isActive: true
  },

  {
    name: "AICTE Saksham Scholarship Scheme (Technical Degree)",
    provider: "AICTE, Government of India",
    description:
      "Scholarship for eligible specially-abled students pursuing technical degree courses in AICTE-approved institutions. Disability percentage, admission and other eligibility requirements are governed by the applicable official scheme guidelines.",
    educationLevels: ["Undergraduate"],
    states: ["All India"],
    categories: ["Persons with Disabilities"],
    minimumPercentage: null,
    maximumFamilyIncome: null,
    benefits: "Financial assistance as prescribed under the applicable AICTE Saksham guidelines.",
    requiredDocuments: [
      "Disability certificate",
      "Admission proof",
      "Previous academic marksheet",
      "Income certificate",
      "Bank account details",
      "Other documents specified in official guidelines"
    ],
    deadline: null,
    officialUrl: "https://scholarships.gov.in/All-Scholarships",
    sourceName: "National Scholarship Portal (NSP) - AICTE Saksham",
    lastVerified: new Date("2026-11-30"),
    isActive: true
  },

  {
    name: "AICTE Swanath Scholarship Scheme (Technical Degree)",
    provider: "AICTE, Government of India",
    description:
      "Scholarship for eligible students belonging to specified categories under the AICTE Swanath scheme, including eligible orphan students, students whose parents died due to COVID-19, and wards of armed forces or central paramilitary forces personnel martyred in action, subject to applicable guidelines.",
    educationLevels: ["Undergraduate"],
    states: ["All India"],
    categories: ["Specified eligible categories"],
    minimumPercentage: null,
    maximumFamilyIncome: null,
    benefits: "Financial assistance as prescribed under the applicable AICTE Swanath guidelines.",
    requiredDocuments: [
      "Admission proof",
      "Previous academic marksheet",
      "Income certificate",
      "Relevant category or supporting certificate",
      "Bank account details",
      "Other documents specified in official guidelines"
    ],
    deadline: null,
    officialUrl: "https://scholarships.gov.in/All-Scholarships",
    sourceName: "National Scholarship Portal (NSP) - AICTE Swanath",
    lastVerified: new Date("2026-11-30"),
    isActive: true
  },

  {
    name: "PM-USP Central Sector Scheme of Scholarship for College and University Students (CSSS)",
    provider: "Department of Higher Education, Ministry of Education, Government of India",
    description:
      "Merit-based scholarship for eligible students who have achieved the required position in their Class 12 board examination and are pursuing higher education. Eligibility includes board percentile, family income, regular course enrollment and other conditions prescribed by the scheme.",
    educationLevels: ["Undergraduate", "Postgraduate"],
    states: ["All India"],
    categories: ["Merit Based"],
    minimumPercentage: null,
    maximumFamilyIncome: null,
    benefits: "Scholarship amount and duration are determined according to the official PM-USP CSSS guidelines and the course/year of study.",
    requiredDocuments: [
      "Class 12 marksheet",
      "Admission proof",
      "Income certificate",
      "Bank account details",
      "Other documents specified in NSP guidelines"
    ],
    deadline: null,
    officialUrl: "https://scholarships.gov.in/All-Scholarships",
    sourceName: "National Scholarship Portal / Ministry of Education - PM-USP CSSS",
    lastVerified: new Date("2026-11-30"),
    isActive: true
  },

  {
    name: "Top Class Education Scheme for SC Students",
    provider: "Ministry of Social Justice and Empowerment, Government of India",
    description:
      "Scholarship for eligible Scheduled Caste students pursuing higher education in institutions notified under the scheme. Eligibility is subject to the applicable family income limit, institution list, allocated slots and other official conditions.",
    educationLevels: ["Undergraduate", "Postgraduate"],
    states: ["All India"],
    categories: ["SC"],
    minimumPercentage: null,
    maximumFamilyIncome: null,
    benefits: "Eligible tuition fee support and academic allowance according to the current scheme guidelines and notified institution requirements.",
    requiredDocuments: [
      "SC certificate",
      "Income certificate",
      "Admission proof",
      "Academic records",
      "Bank account details",
      "Other documents specified in official guidelines"
    ],
    deadline: null,
    officialUrl: "https://socialjustice.gov.in/schemes/27",
    sourceName: "Ministry of Social Justice and Empowerment - Top Class Education for SC Students",
    lastVerified: new Date("2026-11-30"),
    isActive: true
  },

  {
    name: "Ishan Uday Special Scholarship Scheme for North Eastern Region",
    provider: "University Grants Commission, Government of India",
    description:
      "Scholarship for eligible students from the North Eastern Region who have passed Class 12 from a school in the North Eastern Region and are enrolled in the first year of a recognized regular undergraduate degree course. Income, course and other eligibility conditions apply.",
    educationLevels: ["Undergraduate"],
    states: [
      "Assam",
      "Arunachal Pradesh",
      "Manipur",
      "Meghalaya",
      "Mizoram",
      "Nagaland",
      "Sikkim",
      "Tripura"
    ],
    categories: ["North Eastern Region"],
    minimumPercentage: null,
    maximumFamilyIncome: null,
    benefits: "Financial assistance according to the applicable UGC Ishan Uday guidelines.",
    requiredDocuments: [
      "Class 12 marksheet",
      "Domicile or relevant regional certificate",
      "Admission proof",
      "Income certificate",
      "Bank account details",
      "Other documents specified in official guidelines"
    ],
    deadline: null,
    officialUrl: "https://www.ugc.gov.in/Scholarships/stu_Scholarship5",
    sourceName: "UGC - Ishan Uday Special Scholarship Scheme",
    lastVerified: new Date("2026-11-30"),
    isActive: true
  },

  {
    name: "National Scholarship for Post Graduate Studies",
    provider: "University Grants Commission, Government of India",
    description:
      "Scholarship scheme for eligible students pursuing postgraduate studies, subject to the current UGC guidelines, course eligibility, admission requirements, age criteria where applicable and other conditions.",
    educationLevels: ["Postgraduate"],
    states: ["All India"],
    categories: ["Merit Based"],
    minimumPercentage: null,
    maximumFamilyIncome: null,
    benefits: "Financial assistance as prescribed under the applicable UGC National Scholarship for Post Graduate Studies guidelines.",
    requiredDocuments: [
      "Graduation marksheet",
      "Postgraduate admission proof",
      "Bank account details",
      "Other documents specified in official guidelines"
    ],
    deadline: null,
    officialUrl: "https://scholarships.gov.in/All-Scholarships",
    sourceName: "National Scholarship Portal / UGC - National Scholarship for Post Graduate Studies",
    lastVerified: new Date("2026-11-30"),
    isActive: true
  },

  {
    name: "Post-Matric Scholarship for SC Students (Karnataka)",
    provider: "Government of Karnataka",
    description:
      "Post-matric scholarship support for eligible Scheduled Caste students studying after matriculation in Karnataka. Eligibility, income limits, fee coverage, course requirements and application procedures are determined by the applicable state scheme guidelines.",
    educationLevels: ["Undergraduate", "Postgraduate", "Other"],
    states: ["Karnataka"],
    categories: ["SC"],
    minimumPercentage: null,
    maximumFamilyIncome: null,
    benefits: "Scholarship and eligible educational assistance according to the applicable Karnataka government scheme.",
    requiredDocuments: [
      "SC certificate",
      "Income certificate",
      "Aadhaar or applicable identity document",
      "Admission proof",
      "Academic records",
      "Bank account details",
      "Other documents required by SSP"
    ],
    deadline: null,
    officialUrl: "https://ssp.postmatric.karnataka.gov.in/",
    sourceName: "Karnataka State Scholarship Portal (SSP)",
    lastVerified: new Date("2026-11-30"),
    isActive: true
  },

  {
    name: "Post-Matric Scholarship for ST Students (Karnataka)",
    provider: "Government of Karnataka",
    description:
      "Post-matric scholarship support for eligible Scheduled Tribe students pursuing post-secondary education in Karnataka. Eligibility and assistance are subject to the current state and applicable centrally sponsored scheme guidelines.",
    educationLevels: ["Undergraduate", "Postgraduate", "Other"],
    states: ["Karnataka"],
    categories: ["ST"],
    minimumPercentage: null,
    maximumFamilyIncome: null,
    benefits: "Scholarship and eligible educational assistance according to the applicable Karnataka government scheme.",
    requiredDocuments: [
      "ST certificate",
      "Income certificate",
      "Aadhaar or applicable identity document",
      "Admission proof",
      "Academic records",
      "Bank account details",
      "Other documents required by SSP"
    ],
    deadline: null,
    officialUrl: "https://ssp.postmatric.karnataka.gov.in/",
    sourceName: "Karnataka State Scholarship Portal (SSP)",
    lastVerified: new Date("2026-11-30"),
    isActive: true
  },

  {
    name: "Post-Matric Scholarship for Minority Students (Karnataka)",
    provider: "Government of Karnataka",
    description:
      "Post-matric scholarship assistance for eligible students belonging to notified minority communities and pursuing post-secondary education. Eligibility, income limits, academic requirements and assistance are subject to the applicable state scheme guidelines.",
    educationLevels: ["Undergraduate", "Postgraduate", "Other"],
    states: ["Karnataka"],
    categories: ["Minority"],
    minimumPercentage: null,
    maximumFamilyIncome: null,
    benefits: "Financial assistance according to the applicable Karnataka minority scholarship guidelines.",
    requiredDocuments: [
      "Minority community certificate or applicable proof",
      "Income certificate",
      "Admission proof",
      "Academic records",
      "Bank account details",
      "Other documents required by the relevant portal"
    ],
    deadline: null,
    officialUrl: "https://ssp.postmatric.karnataka.gov.in/",
    sourceName: "Karnataka State Scholarship Portal (SSP)",
    lastVerified: new Date("2026-11-30"),
    isActive: true
  }
];

try {
  await connectDB();

  await Scholarship.deleteMany({
    provider: "Scholarship Sathi Demonstration Dataset"
  });

  await Scholarship.insertMany(verifiedScholarships);

  console.log(`Successfully inserted ${verifiedScholarships.length} scholarship records.`);
} catch (error) {
  console.error("Error inserting scholarships:", error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}