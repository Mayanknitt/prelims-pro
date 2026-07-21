# 📚 PrelimsPro — Content Creation Guide
### No coding required. Just your UPSC expertise.

---

## 🎯 Your 3-Step Content Plan

### Step 1: Add MCQs via CSV (Easiest Way)

**What you need**: Excel, Google Sheets, or Apple Numbers

1. Download the template:
   - Open your browser to `http://localhost:3000/admin/import`
   - Click **"Download CSV Template"**
   - Or open: `public/templates/question-template.csv`

2. Open the CSV in Excel/Google Sheets:

   | subject | topic | difficulty | question_text | option_a | option_b | option_c | option_d | correct_answer | explanation |
   |---------|-------|------------|---------------|----------|----------|----------|----------|----------------|------------|
   | Polity | Constitution | EASY | Which article...? | Article 32 | Article 226 | Article 21 | Article 14 | A | Article 32... |

3. **Fill in your questions** — one row per MCQ

4. **Save as CSV** (File → Save As → CSV UTF-8)

5. **Upload** at `http://localhost:3000/admin/import`
   - Drag and drop your CSV file
   - Or click to browse

✅ Your questions will appear instantly!

---

### Step 2: Add Questions One-by-One (Via Web Form)

1. Go to `http://localhost:3000/admin/questions/new`
2. Fill in:
   - **Subject** — Select from dropdown (e.g., "Polity & Governance")
   - **Topic** — Select a topic (e.g., "Constitution")
   - **Difficulty** — Easy / Medium / Hard
   - **Question text** — Type your question
   - **Options A, B, C, D** — Fill in each option
   - **Correct answer** — Click the "Correct?" button next to the right answer
   - **Explanation** — Explain why this answer is correct
3. Click **"Save Question"**

✅ Instant preview and publishing!

---

### Step 3: Create Video Courses

1. **Record your videos** (use OBS Studio — free)
   - Keep videos 10-15 minutes each
   - Save as MP4

2. **Upload to a hosting service**:
   - **Cloudflare Stream** (easiest, ₹800/mo): Upload in dashboard, copy video URL
   - **YouTube (free)**: Upload as "Unlisted", copy the URL
   - **Mux** (pro-grade): Upload via dashboard, get playback URL

3. **Add to the platform**:
   - Go to `http://localhost:3000/admin/courses`
   - Click "New Course" → Enter title, description
   - Add Module → Add Lesson → Paste video URL

---

## 📋 Sample Question Writing Tips (From Your Experience)

### What Makes a Great UPSC MCQ?

```markdown
✅ **Good question**:
"Consider the following statements:
1. The President can promulgate ordinances when Parliament is not in session.
2. An ordinance has the same force as an Act of Parliament.
Which is/are correct?"

(A) 1 only
(B) 2 only
(C) Both 1 and 2  ← This is the trap
(D) Neither

→ Tests nuanced understanding of Article 123
```

```markdown
❌ **Weak question**:
"Who is the current President of India?"

→ Too factual, doesn't test conceptual clarity
```

### Difficulty Levels

| Level | What it tests | Example |
|-------|---------------|---------|
| 🟢 **Easy** | Direct facts | "Article 32 deals with?" |
| 🟡 **Medium** | Application | "Which article is the 'heart and soul'?" |
| 🔴 **Hard** | Analysis | Statement-based, match the following |

### Suggested Question Distribution (Per 100 Qs)

| Subject | Questions | Focus Areas |
|---------|-----------|-------------|
| Indian History | 18 | Modern India (60%), Ancient (20%), Medieval (20%) |
| Geography | 18 | Physical (40%), Indian (40%), Environment (20%) |
| Polity | 18 | Constitution (40%), Governance (30%), Judiciary (15%) |
| Economy | 15 | Budget/Banking (35%), Schemes (30%), Basics (35%) |
| Science & Tech | 12 | Biotech (30%), Space (25%), Daily life science (45%) |
| Environment | 10 | Ecology (40%), Climate (30%), Acts/Policy (30%) |
| Art & Culture | 5 | Architecture (40%), Dance/Music (30%), Literature (30%) |
| CSAT | 4 | Reasoning, Comprehension |

---

## 🚀 Getting Your First 100 Users

1. **Post on r/UPSC** — Share your journey (5 Prelims, 5 Mains, Interview)
2. **Telegram groups** — Join UPSC prep groups, offer free access
3. **WhatsApp** — Share with your own prep network
4. **Offer free tier** — 500 free questions to start

---

## ❓ Need Help?

If anything breaks or you need new features, just ask me! I can:
- Add new question types
- Fix any bugs
- Add new admin features
- Help with deployment
- Build custom tools

**You focus on content. I'll handle the code.**
