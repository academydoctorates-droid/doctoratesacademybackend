// mail.service.ts

import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com', // Your SMTP server hostname
      port: 587, // Your SMTP server port
      secure: false, // true for 465, false for other ports
      auth: {
        user: 'skk4326@gmail.com', // Your email address
        pass: 'didn zhht airq nzct', // Your email password
      },
    });
  }

  generatePasswordResetHTML = (email: string, newPassword: string): string => {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Password Reset</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            color: #333;
            margin: 0;
            padding: 20px;
          }
          .container {
            max-width: 600px;
            background-color: #fff;
            margin: 0 auto;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
          }
          .header {
            text-align: center;
            padding-bottom: 20px;
            border-bottom: 1px solid #eaeaea;
          }
          .header h2 {
            margin: 0;
            color: #0056b3;
          }
          .content {
            padding: 20px 0;
          }
          .content p {
            font-size: 16px;
            line-height: 1.6;
          }
          .footer {
            text-align: center;
            padding-top: 20px;
            border-top: 1px solid #eaeaea;
          }
          .footer p {
            font-size: 14px;
            color: #777;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>Global Academy of Doctorates</h2>
            <h2>Password Reset</h2>
          </div>
          <div class="content">
            <p>Hello,</p>
            <p>Your password has been successfully reset. Here are your new credentials:</p>
            <ul>
              <li><strong>Email:</strong> ${email}</li>
              <li><strong>New Password:</strong> ${newPassword}</li>
            </ul>
            <p>We recommend changing your password as soon as possible for security reasons.</p>
            <p>If you did not request this change, please contact our support team immediately.</p>
            <p>Best regards,</p>
            <p><strong>Global Academy of Doctorates Team</strong></p>
          </div>
          <div class="footer">
            <p>&copy; 2024 Global Academy of Doctorates. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `;
  };

  async sendMail(
    to: string,
    subject: string,
    htmlContent: string,
    cc?: string,
    attachments: any[] = [],
  ): Promise<boolean> {
    try {
      const info = await this.transporter.sendMail({
        from: '"Global Academy Of Doctrates" <ritiikkumar764585@gmail.com>', // Sender address
        to: to,
        subject: subject,
        html: htmlContent,
        cc: cc,
        attachments,
      });
      console.log('Message sent: %s', info.messageId);
      return true;
    } catch (error) {
      console.error('Error sending email:', error);
      return false;
    }
  }

  async sendMailUser(
    to: string,
    subject: string,
    htmlContent: string,
  ): Promise<boolean> {
    try {
      const info = await this.transporter.sendMail({
        from: '"Global Academy Of Doctrates" <ritiikkumar764585@gmail.com>', // Sender address
        to: to, // List of recipients
        subject: subject, // Subject line
        html: htmlContent, // HTML content
      });
      console.log('Message sent: %s', info.messageId);
      return true;
    } catch (error) {
      console.error('Error sending email:', error);
      return false;
    }
  }
}
