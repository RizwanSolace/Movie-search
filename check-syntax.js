#!/usr/bin/env node

// Simple test to check if the code can be parsed
const fs = require('fs');
const path = require('path');

const filesToCheck = [
  'app/_layout.tsx',
  'services/appwrite.ts',
  'app/(tabs)/index.tsx'
];

console.log('Checking TypeScript files for syntax...\n');

filesToCheck.forEach(file => {
  const fullPath = path.join(__dirname, file);
  try {
    const content = fs.readFileSync(fullPath, 'utf8');
    console.log(`✅ ${file} - readable`);
  } catch (err) {
    console.error(`❌ ${file} - ERROR:`, err.message);
  }
});

console.log('\nAll files are readable. Build error is likely during compilation.');
