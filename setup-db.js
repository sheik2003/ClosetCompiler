#!/usr/bin/env node

const fs = require('fs');
const https = require('https');

const SUPABASE_URL = 'https://hxlzsbxqqjttnioceqax.supabase.co';
const SERVICE_ROLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh4bHpzYnhxcWp0dG5pdWNlcWF4Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MTgyNTA1OCwiZXhwIjoyMDc3NDAxMDU4fQ.w88ckDCKBFlxyQdoL38ezomSSX3nhXJiPCumBhwxBKI';

// Read the SQL schema
const sqlSchema = fs.readFileSync('supabase-schema.sql', 'utf8');

console.log('🚀 Setting up Supabase database...\n');

// Execute SQL via Supabase REST API
const data = JSON.stringify({ query: sqlSchema });

const options = {
  hostname: 'hxlzsbxqqjttnioceqax.supabase.co',
  port: 443,
  path: '/rest/v1/rpc/exec_sql',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'apikey': SERVICE_ROLE_KEY,
    'Authorization': `Bearer ${SERVICE_ROLE_KEY}`,
    'Content-Length': data.length
  }
};

const req = https.request(options, (res) => {
  let responseData = '';

  res.on('data', (chunk) => {
    responseData += chunk;
  });

  res.on('end', () => {
    if (res.statusCode === 200 || res.statusCode === 201) {
      console.log('✅ Database setup complete!');
      console.log('\nTables created:');
      console.log('  - profiles');
      console.log('  - items');
      console.log('  - looks');
      console.log('  - look_items');
      console.log('  - calendar_entries');
      console.log('  - packing_lists');
      console.log('  - packing_list_items');
      console.log('\n🎉 Your Supabase backend is ready!');
      console.log('\nNext steps:');
      console.log('  1. Run: npm run dev');
      console.log('  2. Visit: http://localhost:5173');
      console.log('  3. Create an account and start using the app!\n');
    } else {
      console.log('Response status:', res.statusCode);
      console.log('Response:', responseData);
      console.log('\n⚠️  API endpoint may not exist. Running SQL directly via psql...\n');
      
      // Alternative: Try using node-postgres
      tryDirectConnection();
    }
  });
});

req.on('error', (error) => {
  console.error('Error:', error.message);
  console.log('\n⚠️  API call failed. Trying alternative method...\n');
  tryDirectConnection();
});

req.write(data);
req.end();

function tryDirectConnection() {
  console.log('📝 Please run this SQL in Supabase Dashboard manually:');
  console.log('   https://supabase.com/dashboard/project/hxlzsbxqqjttnioceqax/sql/new\n');
  console.log('Or install PostgreSQL client and run:');
  console.log('   psql "postgresql://postgres.[YOUR-PASSWORD]@db.hxlzsbxqqjttnioceqax.supabase.co:5432/postgres" < supabase-schema.sql\n');
}

