# Intelligent PHR

A private home for your health information. Store structured records and medical documents in one place, then ask questions and get clear answers drawn only from your own data.

## What you can do

- Add, edit and organise medications, allergies, history and lab results
- Upload PDFs, images and text files — each gets an automatic summary and category
- Ask questions in plain language and get answers grounded in your stored data
- See short wellbeing tips generated from your records
- Keep everything private with per-user access control and private file storage

## Requirements

- Node.js 20.9 or newer
- A Supabase project
- An Anthropic API key

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.local.example` to `.env.local` and fill in your Supabase URL, Supabase anon key and Anthropic API key.

3. Open `supabase/schema.sql`, copy its contents into your Supabase project's SQL Editor and run it. This creates the tables, access policies and private document bucket.

4. Start the app:

   ```bash
   npm run dev
   ```

5. Open http://localhost:3000 and create an account.

## Deploy

Push the project to GitHub, import it into Vercel, add the same three environment variables, and deploy. In Supabase, add your deployed URL to the allowed redirect URLs under Authentication settings.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Check the code with ESLint |
