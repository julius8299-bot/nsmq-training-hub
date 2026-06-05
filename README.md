# NSMQ Training Hub

A local-first full-stack training app for Ghanaian SHS students preparing for National Science and Maths Quiz-style competition. The MVP is built with Next.js App Router, TypeScript, Tailwind CSS, Prisma ORM, and SQLite.

The seed data is original NSMQ-style practice content only. The schema supports copied or sourced questions through explicit source tracking and permission fields, but copyrighted questions should only be imported when their permission status is known and recorded.

## Features

- Landing page with practice, contest, and admin entry points
- Student dashboard with progress summary cards and Problem of the Day
- Self Practice filters by subject, topic, round type, difficulty, question count, and time mode
- Full Contest simulation with five round types, solo/team mode, timer, reveal flow, and manual scoreboard adjustment
- Speed Race mode with fast-answer scoring
- Problem of the Day written-answer practice
- True or False mode with trap-focused feedback
- Riddles mode with four clues and clue-based points
- Question Bank search and filters
- Admin manual question entry, CSV/JSON import, edit, and delete
- Answer checking that trims spaces, ignores case, accepts aliases, handles T/F, and allows numeric tolerance

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma ORM
- SQLite for local development
- Prisma models designed so the datasource can later move to PostgreSQL or Supabase

## Setup

```bash
cd work/nsmq-training-hub
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run db:seed
npm run dev
```

Open `http://localhost:3000`.

## Seed Database

```bash
npm run db:seed
```

The seed creates:

- 40 original sample questions
- 10 Mathematics
- 10 Physics
- 10 Chemistry
- 10 Biology
- Round 1, Speed Race, True/False, Riddles, and 4 Problem of the Day questions
- Source fields set to `ORIGINAL`

## Add Questions

Use `/admin` to add questions manually. Required learning fields include:

- Answer
- Accepted answers
- Shortcut solution
- Full solution
- Common trap
- Encouragement
- Repeated pattern
- Pattern family
- Source type and permission status

For any copied or sourced question, fill in source tracking fields:

- `sourceType`
- `sourceName`
- `sourceUrl`
- `sourceYear`
- `contestStage`
- `videoTimestamp`
- `permissionStatus`

Use `PRIVATE_REVIEW` only for private review material that should not be published.

## CSV Import Format

Accepted list fields use `|` as a separator.

```csv
subject,topic,subtopic,roundType,difficulty,timeLimitSeconds,questionText,answer,acceptedAnswers,shortcutSolution,fullSolution,commonTrap,encouragement,repeatedPattern,patternFamily,sourceType,sourceName,sourceUrl,sourceYear,contestStage,videoTimestamp,permissionStatus,tags
MATHEMATICS,Algebra,Indices,ROUND_ONE,MEDIUM,30,"Simplify 2^3 x 2^4.","128","128|one hundred and twenty eight","Add indices with the same base.","2^3 x 2^4 = 2^7 = 128.","Multiplying 3 and 4 gives the wrong index.","Good pattern recognition.","same-base index multiplication","indices",ORIGINAL,"Teacher original",,2026,"MVP practice",,ORIGINAL,"algebra|indices"
```

JSON import expects an array of objects with the same field names.

## Scoring Rules

- Round 1: correct main question earns 3 points
- Speed Race: correct earns 3 points plus speed bonus; wrong earns -1
- Problem of the Day: coach/manual marking for MVP, total 10 points
- True or False: correct earns 2 points; wrong earns -1
- Riddles: clue 1 earns 5, clue 2 earns 4, clue 3 earns 3, clue 4 earns 2

## Deployment Next Steps

1. Add authentication for students and coaches.
2. Switch `DATABASE_URL` to PostgreSQL or Supabase.
3. Change `datasource db.provider` in `prisma/schema.prisma` from `sqlite` to `postgresql`.
4. Run `npx prisma migrate dev` locally, then `npx prisma migrate deploy` in production.
5. Add role-protected admin routes.
6. Add richer analytics for strongest/weakest topic from attempts.
7. Add review queues for sourced questions that need permission checks.
