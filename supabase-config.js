// Supabase Configuration
// Replace these with your actual Supabase project credentials

const SUPABASE_CONFIG = {
    url: 'https://ipedxlcodqendhnzsevu.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlwZWR4bGNvZHFlbmRobnpzZXZ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA1NDA3OTYsImV4cCI6MjA3NjExNjc5Nn0.mcPZhHej7A_Wp2Q8_SdvosMhvra_899zb-KH3IK_cHU' // Your public anon key
};

// Initialize Supabase client
let supabaseClient = null;

// Initialize Supabase when the script loads
function initializeSupabase() {
    if (typeof supabase === 'undefined') {
        console.error('Supabase library not loaded. Make sure to include the Supabase script in your HTML.');
        return false;
    }
    
    try {
        supabaseClient = supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
        // Update the global reference
        window.SupabaseConfig.supabaseClient = supabaseClient;
        console.log('Supabase initialized successfully');
        return true;
    } catch (error) {
        console.error('Error initializing Supabase:', error);
        return false;
    }
}

// Expose supabaseClient globally
window.SupabaseConfig = {
    ...SUPABASE_CONFIG,
    supabaseClient: supabaseClient,
    initializeSupabase: initializeSupabase,
    saveEmailToSupabase: saveEmailToSupabase,
    checkEmailExists: checkEmailExists
};

// Function to save email to Supabase
async function saveEmailToSupabase(email, source = 'landing_page') {
    if (!supabaseClient) {
        console.error('Supabase not initialized');
        return { success: false, error: 'Supabase not initialized' };
    }

    try {
        const { data, error } = await supabaseClient
            .from('waitlist')
            .insert([
                {
                    email: email,
                    source: source,
                    created_at: new Date().toISOString(),
                    status: 'pending'
                }
            ]);

        if (error) {
            console.error('Error saving email to Supabase:', error);
            return { success: false, error: error.message };
        }

        console.log('Email saved successfully:', data);
        return { success: true, data: data };
    } catch (error) {
        console.error('Unexpected error saving email:', error);
        return { success: false, error: error.message };
    }
}

// Function to check if email already exists
async function checkEmailExists(email) {
    if (!supabaseClient) {
        console.error('Supabase not initialized');
        return { success: false, error: 'Supabase not initialized' };
    }

    try {
        const { data, error } = await supabaseClient
            .from('waitlist')
            .select('email')
            .eq('email', email)
            .single();

        if (error && error.code !== 'PGRST116') { // PGRST116 is "not found" error
            console.error('Error checking email:', error);
            return { success: false, error: error.message };
        }

        return { success: true, exists: !!data };
    } catch (error) {
        console.error('Unexpected error checking email:', error);
        return { success: false, error: error.message };
    }
}

// Export functions for use in other scripts
window.SupabaseConfig = {
    initializeSupabase,
    saveEmailToSupabase,
    checkEmailExists
};
