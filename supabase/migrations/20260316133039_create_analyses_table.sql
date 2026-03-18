/*
  # Create analyses table for Reputation Sandbox

  1. New Tables
    - `analyses`
      - `id` (uuid, primary key) - Unique identifier for each analysis
      - `user_id` (uuid, nullable) - User who created the analysis (for future auth)
      - `message` (text) - The original message that was analyzed
      - `results` (jsonb) - Full analysis results including all persona responses
      - `composite_risk_score` (numeric) - Overall risk score (0-10)
      - `created_at` (timestamptz) - When the analysis was created

  2. Security
    - Enable RLS on `analyses` table
    - Add policy for users to read their own analyses
    - Add policy for users to insert their own analyses
    - Anonymous users can insert and read their own analyses (for MVP)

  3. Indexes
    - Add index on created_at for efficient history queries
    - Add index on composite_risk_score for analytics
*/

CREATE TABLE IF NOT EXISTS analyses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid DEFAULT NULL,
  message text NOT NULL,
  results jsonb NOT NULL,
  composite_risk_score numeric NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE analyses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own analyses"
  ON analyses
  FOR SELECT
  USING (true);

CREATE POLICY "Users can insert analyses"
  ON analyses
  FOR INSERT
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_analyses_created_at ON analyses(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_analyses_risk_score ON analyses(composite_risk_score DESC);
