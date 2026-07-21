import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && i + 1 < line.length && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const text = await file.text();
    const lines = text.split("\n").filter((l) => l.trim());

    if (lines.length < 2) {
      return NextResponse.json(
        { error: "CSV must have a header row and at least one data row" },
        { status: 400 }
      );
    }

    // Parse header
    const headers = parseCSVLine(lines[0]).map((h) =>
      h.toLowerCase().replace(/[\s-]+/g, "_")
    );

    const requiredColumns = [
      "subject",
      "question_text",
      "option_a",
      "option_b",
      "correct_answer",
    ];

    for (const col of requiredColumns) {
      if (!headers.includes(col)) {
        return NextResponse.json(
          { error: `Missing required column: "${col}". Download the template to see the correct format.` },
          { status: 400 }
        );
      }
    }

    const results = { success: 0, failed: 0, errors: [] as string[] };

    // Process each row
    for (let i = 1; i < lines.length; i++) {
      try {
        const values = parseCSVLine(lines[i]);
        const row: Record<string, string> = {};
        headers.forEach((h, idx) => {
          row[h] = values[idx] || "";
        });

        if (!row.subject || !row.question_text) {
          results.failed++;
          results.errors.push(`Row ${i}: Missing subject or question text`);
          continue;
        }

        // Find/create subject
        let subjectRecord = await prisma.subject.findFirst({
          where: { name: { equals: row.subject, mode: "insensitive" } },
        });

        if (!subjectRecord) {
          subjectRecord = await prisma.subject.create({
            data: {
              name: row.subject,
              slug: row.subject.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
              displayOrder: 99,
            },
          });
        }

        // Find/create topic
        let topicRecord = null;
        if (row.topic) {
          topicRecord = await prisma.topic.findFirst({
            where: {
              name: { equals: row.topic, mode: "insensitive" },
              subjectId: subjectRecord.id,
            },
          });

          if (!topicRecord) {
            topicRecord = await prisma.topic.create({
              data: {
                name: row.topic,
                slug: row.topic.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
                subjectId: subjectRecord.id,
                displayOrder: 99,
              },
            });
          }
        }

        // Build options
        const correctAnswer = (row.correct_answer || "A").toUpperCase();
        const options = [
          { label: "A", text: row.option_a || "", isCorrect: correctAnswer === "A" },
          { label: "B", text: row.option_b || "", isCorrect: correctAnswer === "B" },
          { label: "C", text: row.option_c || "", isCorrect: correctAnswer === "C" },
          { label: "D", text: row.option_d || "", isCorrect: correctAnswer === "D" },
        ].filter((o) => o.text);

        if (options.length < 2) {
          results.failed++;
          results.errors.push(`Row ${i}: Need at least 2 options`);
          continue;
        }

        // Create question
        await prisma.question.create({
          data: {
            text: row.question_text,
            explanation: row.explanation || null,
            difficulty: (row.difficulty || "MEDIUM").toUpperCase() as any,
            status: "PUBLISHED",
            subjectId: subjectRecord.id,
            topicId: topicRecord?.id || null,
            options: { create: options },
          },
        });

        results.success++;
      } catch (err: any) {
        results.failed++;
        results.errors.push(`Row ${i}: ${err.message}`);
      }
    }

    return NextResponse.json(results);
  } catch (error) {
    console.error("Import error:", error);
    return NextResponse.json(
      { error: "Failed to process CSV file. Make sure it's a valid CSV." },
      { status: 500 }
    );
  }
}
