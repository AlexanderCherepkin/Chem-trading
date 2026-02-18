import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env manually to avoid dependencies
try {
    const envPath = path.resolve(process.cwd(), '.env');
    if (fs.existsSync(envPath)) {
        const envConfig = fs.readFileSync(envPath, 'utf8');
        envConfig.split('\n').forEach(line => {
            const parts = line.split('=');
            if (parts.length >= 2) {
                const key = parts[0].trim();
                const value = parts.slice(1).join('=').trim();
                if (key && value && !key.startsWith('#')) {
                    process.env[key] = value.replace(/"/g, ''); // Remove quotes if present
                }
            }
        });
    } else {
        console.warn('.env file not found');
    }
} catch (e) {
    console.error('Error reading .env file:', e.message);
}

const url = process.env.VITE_SUPABASE_URL;
const key = process.env.VITE_SUPABASE_ANON_KEY;

if (!url || !key) {
    console.error('CRITICAL: VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY is missing in .env');
    process.exit(1);
}

console.log(`Checking connection to: ${url}`);

const options = {
    headers: {
        'apikey': key,
        'Authorization': `Bearer ${key}`
    },
    timeout: 5000 // 5 seconds timeout
};

const req = https.get(`${url}/rest/v1/`, options, (res) => {
    console.log(`Response Status: ${res.statusCode}`);

    if (res.statusCode >= 200 && res.statusCode < 300) {
        console.log('✅ Connection successful!');
    } else {
        console.log('❌ Connection returned unexpected status.');
        res.setEncoding('utf8');
        res.on('data', (chunk) => console.log('Response body:', chunk));
    }
});

req.on('error', (e) => {
    console.error(`❌ Connection Error: ${e.message}`);
    if (e.message.includes('deadline') || e.code === 'ETIMEDOUT') {
        console.error(`
      ⚠️  TIMEOUT DETECTED
      This error ("context deadline exceeded") typically means:
      1. Your Supabase project is PAUSED (common on Free Tier).
         -> Go to https://supabase.com/dashboard/projects and "Restore" it.
      2. The database is restarting or under heavy load.
      3. A firewall is blocking the connection.
        `);
    }
});

req.on('timeout', () => {
    req.destroy();
    console.error('❌ Connection Timed Out (Client Side)');
});
