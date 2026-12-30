#!/usr/bin/env node
const key = process.env.SMS_API_KEY;
if (!key) { console.error('Set SMS_API_KEY from https://socialmediascraper.org/pricing/'); process.exit(1); }
const q = process.argv[2] || 'ai video';
const r = await fetch(`https://api.socialmediascraper.org/v1/facebook/adlibrary_search_ads?query=${encodeURIComponent(q)}&country=US`, { headers: { Authorization: `Bearer ${key}` } });
console.log(JSON.stringify(await r.json(), null, 2));
