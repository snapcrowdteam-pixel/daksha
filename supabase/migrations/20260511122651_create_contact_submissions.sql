/*
  # Create contact_submissions table

  1. New Tables
    - `contact_submissions`
      - `id` (uuid, primary key)
      - `name` (text, required)
      - `email` (text, required)
      - `message` (text, optional)
      - `created_at` (timestamptz, auto-set)

  2. Security
    - Enable RLS on `contact_submissions` table
    - INSERT policy: any visitor (anonymous) can submit the contact form
    - SELECT policy: only authenticated users (admins) can view submissions

  Notes
    - The public INSERT policy is intentionally permissive for the contact form use-case.
    - We restrict SELECT to authenticated users so submissions stay private to the team.
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name       text NOT NULL DEFAULT '',
  email      text NOT NULL DEFAULT '',
  message    text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit the contact form"
  ON contact_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view submissions"
  ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);
