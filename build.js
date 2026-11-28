const fs = require('fs');
const path = require('path');

// Try reading environment variables from process.env (Vercel) or .env file (Local)
let envUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
let envKey = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const content = fs.readFileSync(envPath, 'utf8');
  content.split('\n').forEach(line => {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      const key = match[1];
      let value = match[2] || '';
      value = value.replace(/^['"]|['"]$/g, '').trim();
      if (key === 'SUPABASE_URL' && !envUrl) envUrl = value;
      if (key === 'SUPABASE_ANON_KEY' && !envKey) envKey = value;
    }
  });
}

envUrl = envUrl || "https://mtvmyilggzcgiimxsdti.supabase.co";
envKey = envKey || "Ysb_publishable_bbctDyumeo4kQBGlxPvhMA_va1fYWhm";

const configContent = `// LocalEats Supabase Configuration (Generated at build time)
window.__ENV__ = {
  SUPABASE_URL: ${JSON.stringify(envUrl)},
  SUPABASE_ANON_KEY: ${JSON.stringify(envKey)}
};
`;

fs.writeFileSync(path.join(__dirname, 'config.js'), configContent, 'utf8');
console.log('Successfully built config.js with Supabase environment variables!');
