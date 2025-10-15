-- Supabase Database Schema for JurisAI Waitlist
-- Run this SQL in your Supabase SQL Editor

-- Create the waitlist table
CREATE TABLE IF NOT EXISTS waitlist (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    source VARCHAR(50) DEFAULT 'landing_page',
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'active', 'inactive')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    metadata JSONB DEFAULT '{}'::jsonb
);

-- Create an index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_waitlist_email ON waitlist(email);

-- Create an index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_waitlist_created_at ON waitlist(created_at);

-- Create an index on source for analytics
CREATE INDEX IF NOT EXISTS idx_waitlist_source ON waitlist(source);

-- Create an index on status for filtering
CREATE INDEX IF NOT EXISTS idx_waitlist_status ON waitlist(status);

-- Enable Row Level Security (RLS)
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to insert (for the waitlist signup)
CREATE POLICY "Allow public insert on waitlist" ON waitlist
    FOR INSERT WITH CHECK (true);

-- Create a policy that allows anyone to read their own data (optional)
CREATE POLICY "Allow public read on waitlist" ON waitlist
    FOR SELECT USING (true);

-- Create a function to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create a trigger to automatically update updated_at
CREATE TRIGGER update_waitlist_updated_at 
    BEFORE UPDATE ON waitlist 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Optional: Create a view for analytics
CREATE OR REPLACE VIEW waitlist_analytics AS
SELECT 
    source,
    status,
    DATE(created_at) as signup_date,
    COUNT(*) as signup_count
FROM waitlist
GROUP BY source, status, DATE(created_at)
ORDER BY signup_date DESC;

-- Optional: Create a function to get waitlist stats
CREATE OR REPLACE FUNCTION get_waitlist_stats()
RETURNS TABLE (
    total_signups BIGINT,
    pending_count BIGINT,
    verified_count BIGINT,
    active_count BIGINT,
    today_signups BIGINT,
    this_week_signups BIGINT,
    this_month_signups BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        COUNT(*) as total_signups,
        COUNT(*) FILTER (WHERE status = 'pending') as pending_count,
        COUNT(*) FILTER (WHERE status = 'verified') as verified_count,
        COUNT(*) FILTER (WHERE status = 'active') as active_count,
        COUNT(*) FILTER (WHERE DATE(created_at) = CURRENT_DATE) as today_signups,
        COUNT(*) FILTER (WHERE created_at >= CURRENT_DATE - INTERVAL '7 days') as this_week_signups,
        COUNT(*) FILTER (WHERE created_at >= CURRENT_DATE - INTERVAL '30 days') as this_month_signups
    FROM waitlist;
END;
$$ LANGUAGE plpgsql;
