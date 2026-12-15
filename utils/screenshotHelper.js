import fs from 'fs';
import path from 'path';

export async function captureFailureScreenshot(page, testInfo) {
  if (testInfo.status !== testInfo.expectedStatus) {
    const screenshotDir = 'screenshots';
    if (!fs.existsSync(screenshotDir)) {
      fs.mkdirSync(screenshotDir, { recursive: true });
    }
    const sanitizedTitle = testInfo.title.replace(/[^a-zA-Z0-9_-]/g, '_');
    const filePath = path.join(screenshotDir, `${sanitizedTitle}_${Date.now()}.png`);
    const buffer = await page.screenshot({ path: filePath, fullPage: true });

    await testInfo.attach('Failure Screenshot', {
      body: buffer,
      contentType: 'image/png',
    });
  }
}