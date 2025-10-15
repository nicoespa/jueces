# Supabase Setup Guide for JurisAI Waitlist

This guide will help you set up Supabase to store waitlist emails from your JurisAI landing page.

## Step 1: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/sign in
2. Click "New Project"
3. Choose your organization
4. Enter project details:
   - **Name**: `jurisai-waitlist` (or your preferred name)
   - **Database Password**: Choose a strong password
   - **Region**: Select the closest region to your users
5. Click "Create new project"
6. Wait for the project to be created (usually takes 1-2 minutes)

## Step 2: Get Your Project Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL** (looks like `https://your-project-id.supabase.co`)
   - **Project API Key** (anon/public key)

## Step 3: Update Configuration

1. Open `supabase-config.js` in your project
2. Replace the placeholder values:
   ```javascript
   const SUPABASE_CONFIG = {
       url: 'YOUR_SUPABASE_URL', // Replace with your Project URL
       anonKey: 'YOUR_SUPABASE_ANON_KEY' // Replace with your Project API Key
   };
   ```

## Step 4: Set Up the Database

1. In your Supabase dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy and paste the contents of `supabase-schema.sql`
4. Click "Run" to execute the SQL
5. You should see "Success. No rows returned" if everything worked

## Step 5: Test the Integration

1. Start your local server: `python3 -m http.server 8000`
2. Open `http://localhost:8000` in your browser
3. Open the browser's Developer Tools (F12)
4. Go to the Console tab
5. Try submitting a form with a test email
6. You should see "Supabase initialized successfully" and "Email saved to Supabase successfully"

## Step 6: Verify Data in Supabase

1. In your Supabase dashboard, go to **Table Editor**
2. Select the `waitlist` table
3. You should see the test email you submitted
4. The data should include:
   - `id`: Unique identifier
   - `email`: The email address
   - `source`: Where the email came from (hero, signup, landing_page)
   - `status`: pending (default)
   - `created_at`: Timestamp when submitted

## Database Schema

The waitlist table includes these columns:

- `id`: UUID primary key
- `email`: Email address (unique)
- `source`: Where the signup came from
- `status`: pending, verified, active, or inactive
- `created_at`: When the email was submitted
- `updated_at`: When the record was last updated
- `metadata`: JSON field for additional data

## Security Features

- **Row Level Security (RLS)**: Enabled for data protection
- **Public Insert Policy**: Allows anyone to add emails to the waitlist
- **Public Read Policy**: Allows reading waitlist data (you can restrict this later)
- **Unique Email Constraint**: Prevents duplicate emails

## Analytics and Monitoring

The setup includes several helpful features:

### Waitlist Analytics View
```sql
SELECT * FROM waitlist_analytics;
```
Shows signup counts by source, status, and date.

### Waitlist Stats Function
```sql
SELECT * FROM get_waitlist_stats();
```
Returns comprehensive statistics about your waitlist.

## Troubleshooting

### Common Issues

1. **"Supabase not initialized" error**
   - Check that your URL and API key are correct
   - Ensure the Supabase script is loading before your config

2. **"Error saving email to Supabase" error**
   - Check your internet connection
   - Verify the database table was created correctly
   - Check the browser console for detailed error messages

3. **Duplicate email errors**
   - This is expected behavior - the system prevents duplicate signups
   - The user will still see a success message

### Fallback Behavior

If Supabase is unavailable, the system automatically falls back to localStorage, so your forms will still work. Check the browser console for fallback messages.

## Next Steps

1. **Set up email notifications**: Use Supabase Edge Functions to send welcome emails
2. **Add email verification**: Implement a verification system
3. **Create admin dashboard**: Build a simple dashboard to view and manage signups
4. **Set up monitoring**: Add alerts for high signup volumes
5. **Export data**: Use Supabase's export features to download your waitlist

## Support

If you encounter issues:
1. Check the Supabase documentation
2. Review the browser console for error messages
3. Verify your database schema matches the provided SQL
4. Test with a simple email first before going live
