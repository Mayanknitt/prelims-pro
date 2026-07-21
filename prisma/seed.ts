import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

// Load .env before any database calls
const dotenv = require("dotenv");
dotenv.config();

const connectionString = process.env.DATABASE_URL || "";
if (!connectionString) {
  console.error("❌ DATABASE_URL not found in .env file. Make sure you've set it up.");
  process.exit(1);
}

const adapter = new PrismaNeon({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...");

  // Create Subjects
  const subjects = await Promise.all([
    prisma.subject.create({
      data: {
        name: "Indian History",
        slug: "indian-history",
        description: "Ancient, Medieval, and Modern Indian History",
        icon: "history",
        displayOrder: 1,
      },
    }),
    prisma.subject.create({
      data: {
        name: "Geography",
        slug: "geography",
        description: "Physical, Human, and Economic Geography",
        icon: "globe",
        displayOrder: 2,
      },
    }),
    prisma.subject.create({
      data: {
        name: "Polity & Governance",
        slug: "polity",
        description: "Indian Constitution, Polity, and Governance",
        icon: "scale",
        displayOrder: 3,
      },
    }),
    prisma.subject.create({
      data: {
        name: "Economy",
        slug: "economy",
        description: "Indian Economy and Economic Concepts",
        icon: "trending-up",
        displayOrder: 4,
      },
    }),
    prisma.subject.create({
      data: {
        name: "Science & Technology",
        slug: "science-tech",
        description: "General Science and Modern Technology",
        icon: "cpu",
        displayOrder: 5,
      },
    }),
    prisma.subject.create({
      data: {
        name: "Environment & Ecology",
        slug: "environment",
        description: "Ecology, Biodiversity, and Environmental Issues",
        icon: "leaf",
        displayOrder: 6,
      },
    }),
    prisma.subject.create({
      data: {
        name: "Art & Culture",
        slug: "art-culture",
        description: "Indian Art, Architecture, and Culture",
        icon: "palette",
        displayOrder: 7,
      },
    }),
    prisma.subject.create({
      data: {
        name: "CSAT",
        slug: "csat",
        description: "Civil Services Aptitude Test - Paper 2",
        icon: "brain",
        displayOrder: 8,
      },
    }),
  ]);

  console.log(`✅ Created ${subjects.length} subjects`);

  // Create Topics for Polity
  const polityTopics = await Promise.all([
    prisma.topic.create({
      data: {
        name: "Constitution of India",
        slug: "constitution",
        subjectId: subjects[2].id,
        displayOrder: 1,
      },
    }),
    prisma.topic.create({
      data: {
        name: "Parliament & Legislatures",
        slug: "parliament",
        subjectId: subjects[2].id,
        displayOrder: 2,
      },
    }),
    prisma.topic.create({
      data: {
        name: "Judiciary",
        slug: "judiciary",
        subjectId: subjects[2].id,
        displayOrder: 3,
      },
    }),
    prisma.topic.create({
      data: {
        name: "Federal System",
        slug: "federal-system",
        subjectId: subjects[2].id,
        displayOrder: 4,
      },
    }),
    prisma.topic.create({
      data: {
        name: "Local Governance",
        slug: "local-governance",
        subjectId: subjects[2].id,
        displayOrder: 5,
      },
    }),
  ]);

  console.log(`✅ Created topics for Polity`);

  // Create sample questions for Polity
  const questions = [
    {
      text: "Which of the following Articles of the Constitution of India deals with the 'Right to Constitutional Remedies'?",
      explanation: "Article 32 is known as the 'Right to Constitutional Remedies'. It allows citizens to approach the Supreme Court for enforcement of their Fundamental Rights. Dr. B.R. Ambedkar called Article 32 the 'heart and soul of the Constitution'.",
      difficulty: "EASY" as const,
      subjectId: subjects[2].id,
      topicId: polityTopics[0].id,
      options: [
        { label: "A", text: "Article 32", isCorrect: true },
        { label: "B", text: "Article 226", isCorrect: false },
        { label: "C", text: "Article 21", isCorrect: false },
        { label: "D", text: "Article 14", isCorrect: false },
      ],
    },
    {
      text: "The concept of 'Basic Structure' of the Constitution was propounded by the Supreme Court in which of the following cases?",
      explanation: "The Basic Structure doctrine was propounded in the Kesavananda Bharati case (1973). The Supreme Court held that the Parliament cannot amend the basic structure of the Constitution. This landmark case had 13 judges - the largest bench ever.",
      difficulty: "MEDIUM" as const,
      subjectId: subjects[2].id,
      topicId: polityTopics[0].id,
      options: [
        { label: "A", text: "Golaknath v. State of Punjab", isCorrect: false },
        { label: "B", text: "Kesavananda Bharati v. State of Kerala", isCorrect: true },
        { label: "C", text: "Maneka Gandhi v. Union of India", isCorrect: false },
        { label: "D", text: "S.R. Bommai v. Union of India", isCorrect: false },
      ],
    },
    {
      text: "Consider the following statements regarding the Parliament of India:\n\n1. The President of India is an integral part of the Parliament.\n2. The Lok Sabha is a permanent house and not subject to dissolution.\n3. A bill pending in the Rajya Sabha which has not been passed by the Lok Sabha lapses on the dissolution of Lok Sabha.\n\nWhich of the statements given above is/are correct?",
      explanation: "Statement 1 is correct: Article 79 states that Parliament consists of the President, Lok Sabha, and Rajya Sabha. Statement 2 is incorrect: Lok Sabha is NOT a permanent house; it is subject to dissolution (usually 5 years). Rajya Sabha is the permanent house. Statement 3 is incorrect: A bill pending in Rajya Sabha that has not been passed by Lok Sabha does NOT lapse on dissolution of Lok Sabha.",
      difficulty: "HARD" as const,
      subjectId: subjects[2].id,
      topicId: polityTopics[1].id,
      options: [
        { label: "A", text: "1 only", isCorrect: true },
        { label: "B", text: "2 and 3 only", isCorrect: false },
        { label: "C", text: "1 and 3 only", isCorrect: false },
        { label: "D", text: "1, 2 and 3", isCorrect: false },
      ],
    },
    {
      text: "Which schedule of the Indian Constitution contains the provisions regarding the division of powers between the Union and the States?",
      explanation: "The Seventh Schedule contains the Union List (List I), State List (List II), and Concurrent List (List III) that divide legislative powers between the Union and States. The Union List has 100 subjects, State List has 61, and Concurrent List has 52 subjects.",
      difficulty: "EASY" as const,
      subjectId: subjects[2].id,
      topicId: polityTopics[3].id,
      options: [
        { label: "A", text: "Fourth Schedule", isCorrect: false },
        { label: "B", text: "Fifth Schedule", isCorrect: false },
        { label: "C", text: "Sixth Schedule", isCorrect: false },
        { label: "D", text: "Seventh Schedule", isCorrect: true },
      ],
    },
  ];

  for (const q of questions) {
    await prisma.question.create({
      data: {
        text: q.text,
        explanation: q.explanation,
        difficulty: q.difficulty,
        status: "PUBLISHED",
        subjectId: q.subjectId,
        topicId: q.topicId,
        options: {
          create: q.options,
        },
      },
    });
  }

  console.log(`✅ Created ${questions.length} sample questions`);

  // Create an admin user
  const bcrypt = await import("bcryptjs");
  const adminPassword = await bcrypt.hash("admin123", 12);

  const admin = await prisma.user.create({
    data: {
      name: "Admin",
      email: "admin@prelimspro.com",
      passwordHash: adminPassword,
      role: "ADMIN",
      isPremium: true,
    },
  });

  console.log(`✅ Created admin user: admin@prelimspro.com / admin123`);

  console.log("\n🎉 Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
