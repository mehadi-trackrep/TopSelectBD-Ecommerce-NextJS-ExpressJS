#!/usr/bin/env node

import { existsSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';

const projectRoot = process.cwd();
const nextDir = join(projectRoot, '.next');
const cacheDir = join(nextDir, 'cache');
const webpackCacheDir = join(cacheDir, 'webpack');

console.log('Clearing Next.js webpack cache...');

// Only clear the webpack cache directory which is causing the issue
if (existsSync(webpackCacheDir)) {
  try {
    // Try normal rm first
    execSync(`rm -rf "${webpackCacheDir}"`, { stdio: 'inherit' });
    console.log('✅ Next.js webpack cache cleared successfully!');
  } catch (error) {
    console.log('⚠️  Unable to clear webpack cache automatically due to permissions');
    console.log('💡 Please try one of the following:');
    console.log('   1. Run "sudo npm run clear-webpack-cache" to run with elevated privileges');
    console.log('   2. Manually delete the .next/cache/webpack directory');
    console.log('   3. Run "npm run clear-cache" to clear the entire cache');
  }
} else {
  console.log('ℹ️  No webpack cache directory found, nothing to clear');
}

console.log('✨ Done!');