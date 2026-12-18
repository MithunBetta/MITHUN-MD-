import fs from 'node:fs';

// Tiny .env loader (no dependency). Real environment variables win.
try {
  for (const line of fs.readFileSync(new URL('./.env', import.meta.url), 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
} catch { /* no .env file, fine */ }

const digits = (s) => String(s || '').replace(/\D/g, '');

export const config = {
  botName: process.env.BOT_NAME || 'MITHUN MD',
  ownerName: process.env.OWNER_NAME || 'MITHUN DILHARA',
  ownerNumbers: (process.env.OWNER_NUMBERS || '94704690929 ').split(',').map(digits).filter(Boolean),
  phoneNumber: digits(process.env.PHONE_NUMBER)'94704690929'),
  prefix: process.env.PREFIX || '.',
  port: Number(process.env.PORT || 3000),
  adminToken: process.env.ADMIN_TOKEN || '2011',
  timezone: process.env.TIMEZONE || 'Asia/Colombo',
};
