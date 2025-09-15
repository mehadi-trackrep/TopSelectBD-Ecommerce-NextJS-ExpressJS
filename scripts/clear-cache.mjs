#!/usr/bin/env node

import { existsSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';

const projectRoot = process.cwd();
const nextCacheDir = join(projectRoot, '.next');

console.log('Clearing Next.js cache...');

if (existsSync(nextCacheDir)) {
  try {
    // Try normal rm first
    execSync(`rm -rf "${nextCacheDir}"`, { stdio: 'inherit' });
    console.log('✅ Next.js cache cleared successfully!');
  } catch (error) {
    console.log('⚠️  Standard clear failed, trying with sudo...');
    try {
      // If normal rm fails, try with sudo
      execSync(`sudo rm -rf "${nextCacheDir}"`, { stdio: 'inherit' });
      console.log('✅ Next.js cache cleared successfully with sudo!');
    } catch (sudoError) {
      console.error('❌ Error clearing cache with sudo:', sudoError.message);
      console.log('Please manually delete the .next directory with appropriate permissions');
      process.exit(1);
    }
  }
} else {
  console.log('ℹ️  No .next directory found, nothing to clear');
}

console.log('✨ Done!');