// Web Proxy Test Application using Axios
// Run: npm install axios before executing


const axios = require('axios');
const fs = require('fs');
const path = require('path');

function loadSitesFromCsv(filePath, expected) {
  const absPath = path.join(__dirname, filePath);

  if (!fs.existsSync(absPath)) return [];

  return fs.readFileSync(absPath, 'utf-8')
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(url => ({ url, expected }));
}

const allowedSites = loadSitesFromCsv('sites_allowed.csv', 'allowed');
const blockedSites = loadSitesFromCsv('sites_blocked.csv', 'blocked');
const sites = [...allowedSites, ...blockedSites];

async function testSite(site, stats) {
  try {
    const response = await axios.get(site.url, { timeout: 10000 });
    if (site.expected === 'allowed') {
      console.log(`✅ ALLOWED: ${site.url}`);
      stats.allowedSuccess++;
    } else {
      console.log(`❌ BLOCKED (should be): ${site.url} (but got response)`);
      stats.blockedFail++;
    }
  } catch (err) {
    if (site.expected === 'blocked') {
      console.log(`✅ BLOCKED: ${site.url}`);
      stats.blockedSuccess++;
    } else {
      console.log(`❌ ALLOWED (should be): ${site.url} (error: ${err.message})`);
      stats.allowedFail++;
    }
  }
}

// Configurable concurrency (number of parallel requests)
// Defult value is 5, the data type is an integer of base 10 
// The value can be set via the CONCURRENCY environment variable.
//   e.g. CONCURRENCY=8 node webproxy_test.js
const CONCURRENCY = parseInt(process.env.CONCURRENCY || '5', 10);

async function runTests() {
  const stats = {
    allowedSuccess: 0,
    allowedFail: 0,
    blockedSuccess: 0,
    blockedFail: 0
  };
  const startTime = Date.now();
  let index = 0;
  while (index < sites.length) {
    const batch = sites.slice(index, index + CONCURRENCY);
    await Promise.all(batch.map(site => testSite(site, stats)));
    index += CONCURRENCY;
  }
  const endTime = Date.now();
  const totalTime = ((endTime - startTime) / 1000).toFixed(2);

  const totalTests = sites.length;
  const totalPassed = stats.allowedSuccess + stats.blockedSuccess;
  const totalFailed = stats.allowedFail + stats.blockedFail;
  const percentPassed = ((totalPassed / totalTests) * 100).toFixed(1);
  const percentFailed = ((totalFailed / totalTests) * 100).toFixed(1);
  const overallResult = totalFailed === 0 ? 'PASS' : 'FAIL';

  console.log('\n=== TEST SUMMARY ===');
  console.log(`Overall Result: ${overallResult}`);
  console.log(`Total Tests: ${totalTests}`);
  console.log(`Total Time: ${totalTime} seconds`);
  console.log(`Allowed Success: ${stats.allowedSuccess}`);
  console.log(`Allowed Fail: ${stats.allowedFail}`);
  console.log(`Blocked Success: ${stats.blockedSuccess}`);
  console.log(`Blocked Fail: ${stats.blockedFail}`);
  console.log(`Passed: ${totalPassed} (${percentPassed}%)`);
  console.log(`Failed: ${totalFailed} (${percentFailed}%)`);
}

runTests();
