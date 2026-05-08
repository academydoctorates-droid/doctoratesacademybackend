import { Injectable } from '@nestjs/common';
import * as puppeteer from 'puppeteer';

// @Injectable()
// export class PdfService {
//   async generatePdf(html: string): Promise<Buffer> {
//     try {
//       const browser = await puppeteer.launch();
//       const page = await browser.newPage();
//       await page.setContent(html, { waitUntil: 'networkidle0' });
//       const pdfBuffer = await page.pdf({ format: 'A4', printBackground: true });
//       await browser.close();
//       return pdfBuffer;
//     } catch (error) {
//       console.error('Error generating PDF:', error);
//       throw error;
//     }
//   }
// }

@Injectable()
export class PdfService {
  async generatePdf(html: string): Promise<Buffer> {
    try {
      const browser = await puppeteer.launch({ headless: false });
      const page = await browser.newPage();
      await page.setContent(html, { waitUntil: 'networkidle0' });
      const pdfBuffer = await page.pdf({ format: 'A4', printBackground: true });
      await browser.close();
      return Buffer.from(pdfBuffer);
    } catch (error) {
      console.error('Error generating PDF:', error);
      throw error;
    }
  }
}
