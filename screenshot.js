const puppeteer = require('puppeteer');
const fs = require('fs');

const URL_BASE = 'http://localhost:3000/preview/';
const OUTPUT_DIR = './public/templates';

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function run() {
  console.log('Starting puppeteer...');
  const browser = await puppeteer.launch({ 
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox'] 
  });
  const page = await browser.newPage();
  
  // A4 ratio viewport (approximate)
  await page.setViewport({ width: 800, height: 1131, deviceScaleFactor: 4 });

  for (let i = 1; i <= 50; i++) {
    console.log(`Processing template ${i}...`);
    try {
      await page.goto(`${URL_BASE}${i}`, { waitUntil: 'networkidle0', timeout: 30000 });
      
      // Wait extra time for Google Fonts and dynamic components to truly settle
      await new Promise(r => setTimeout(r, 2000));
      
      const element = await page.$('#preview-container');
      if (element) {
        await element.screenshot({ path: `${OUTPUT_DIR}/template-v2-${i}.png` });
        console.log(`Saved template-v2-${i}.png`);
      } else {
        console.error(`Element not found for template ${i}`);
      }
    } catch (err) {
      console.error(`Error processing template ${i}:`, err);
    }
  }

  await browser.close();
  console.log('Done!');
}

run();
