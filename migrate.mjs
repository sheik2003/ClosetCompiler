import { createClient } from '@supabase/supabase-js';
import fs from 'fs';

const SUPABASE_URL = 'https://hxlzsbxqqjttnioceqax.supabase.co';
const SERVICE_ROLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh4bHpzYnhxcWp0dG5pdWNlcWF4Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MTgyNTA1OCwiZXhwIjoyMDc3NDAxMDU4fQ.w88ckDCKBFlxyQdoL38ezomSSX3nhXJiPCumBhwxBKI';

console.log('🚀 Running Supabase database migration...\n');

// Create Supabase client with service role
const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);

// Read SQL schema
const sqlSchema = fs.readFileSync('supabase-schema.sql', 'utf8');

// Split SQL into individual statements (roughly)
const statements = sqlSchema
  .split(';')
  .map(s => s.trim())
  .filter(s => s.length > 0 && !s.startsWith('--'));

console.log(`Found ${statements.length} SQL statements to execute...\n`);

// Execute each statement
let successCount = 0;
let errorCount = 0;

for (let i = 0; i < statements.length; i++) {
  const statement = statements[i] + ';';
  
  // Skip comments
  if (statement.trim().startsWith('--')) continue;
  
  try {
    // Use the SQL query method
    const { data, error } = await supabase.rpc('exec_sql', {
      sql: statement
    });
    
    if (error) {
      console.log(`❌ Statement ${i + 1} failed:`, error.message.substring(0, 100));
      errorCount++;
    } else {
      console.log(`✅ Statement ${i + 1} executed`);
      successCount++;
    }
  } catch (err) {
    console.log(`❌ Statement ${i + 1} error:`, err.message.substring(0, 100));
    errorCount++;
  }
}

console.log(`\n📊 Results:`);
console.log(`   Success: ${successCount}`);
console.log(`   Errors: ${errorCount}`);

if (errorCount > 0) {
  console.log('\n⚠️  Some statements failed. This is normal if:');
  console.log('   - Tables already exist');
  console.log('   - exec_sql function not available');
  console.log('\n📝 Alternative: Run the SQL manually in Supabase Dashboard:');
  console.log('   https://supabase.com/dashboard/project/hxlzsbxqqjttnioceqax/sql/new');
} else {
  console.log('\n🎉 Migration complete! Your database is ready.');
}

console.log('\n✨ Next steps:');
console.log('   1. npm run dev');
console.log('   2. Visit http://localhost:5173');
console.log('   3. Create an account!\n');

process.exit(0);

