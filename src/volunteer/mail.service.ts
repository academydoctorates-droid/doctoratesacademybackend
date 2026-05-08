// mail.service.ts

import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { CreateVolunteerDto } from './dto/create-volunteer.dto';

@Injectable()
export class MailService {
  private transporter;

  constructor() {
    // Create reusable transporter object using the default SMTP transport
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

  generateAdminNotificationHTML = (
    title,
    firstName,
    middleName,
    lastName,
    Personal_email,
    designation,
    address,
    Contact_phone,
  ): string => {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Volunteer Registration</title>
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
          .content ul {
            list-style-type: none;
            padding: 0;
          }
          .content ul li {
            background-color: #eaeaea;
            margin: 5px 0;
            padding: 10px;
            border-radius: 4px;
          }
          .content ul li strong {
            color: #0056b3;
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
            <h2>New Volunteer Registration Notification</h2>
          </div>
          <div class="content">
            <p>Hello Admin,</p>
            <p>We are pleased to inform you that a new Volunteer has registered to be a part of the Global Academy of Doctorates. Here are the details of the new Volunteer:</p>
            <ul>
              <li><strong>Name:</strong> ${title + ' ' + firstName + ' ' + middleName + ' ' + lastName}</li>
              <li><strong>Email:</strong> ${Personal_email}</li>
              <li><strong>Designation:</strong> ${designation}</li>
              <li><strong>Address:</strong> ${address}</li>
              <li><strong>Phone:</strong> ${Contact_phone}</li>
            
            </ul>
            <p>Please ensure that their Volunteer is processed and all necessary arrangements are made for their participation.</p>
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

  generateUserConfirmationHTML = (name: string): string => {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Volunteer Registration Confirmation</title>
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
            <h2>Volunteer Registration Confirmation</h2>
          </div>
          <div class="content">
            <p>Dear ${name},</p>
            <p>Thank you for registering as a Volunteer of the Global Academy of Doctorates!</p>
            <p>We are delighted to welcome you to our esteemed community. As a Volunteer, you will have access to a wealth of resources, networking opportunities, and events that will support your professional growth and development.</p>
            <p>We look forward to your active participation and contribution to the academy. If you have any questions or need assistance, please feel free to contact us.</p>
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

  generateTalkToAnExpertHTML = (
    CreateVolunteerDto: CreateVolunteerDto,
  ): string => {
    return `
      <html>
      <head>
        <style>
          /* Add your CSS styles here */
        </style>
      </head>
      <body>
      <h2>Global Academy Of Doctrates</h2>
        <h2>New Ask an Expert Notification</h2>
        <p>A new user has subscribed to your newsletter:</p>
        <ul>
          <li><strong>Name:</strong> ${CreateVolunteerDto.firstName}</li>
          <li><strong>Designation:</strong> ${CreateVolunteerDto.designation}</li>
          <li><strong>Email:</strong> ${CreateVolunteerDto.Personal_email}</li>
          <li><strong>Address:</strong> ${CreateVolunteerDto.address}</li>
          <li><strong>Phone:</strong> ${CreateVolunteerDto.Contact_phone}</li>
        </ul>
      </body>
      </html>
    `;
  };

  async sendMail(
    to: string,
    subject: string,
    htmlContent: string,
    cc?: string,
  ): Promise<boolean> {
    try {
      const info = await this.transporter.sendMail({
        from: '"Global Academy Of Doctrates" <ritiikkumar764585@gmail.com>', // Sender address
        to: to, // List of recipients
        subject: subject, // Subject line
        html: htmlContent, // HTML content
        cc: cc,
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
