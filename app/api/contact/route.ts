import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const SMTP_CONFIG = {
  user: 'ah770643@gmail.com',
  pass: 'tzhixkiirkcpahrq',
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  toEmail: 'ah770643@gmail.com'
};

// Create transporter
const transporter = nodemailer.createTransport({
  host: SMTP_CONFIG.host,
  port: SMTP_CONFIG.port,
  secure: SMTP_CONFIG.secure,
  auth: {
    user: SMTP_CONFIG.user,
    pass: SMTP_CONFIG.pass,
  },
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message, service } = body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Email to admin (you)
    const adminMailOptions = {
      from: SMTP_CONFIG.user,
      to: SMTP_CONFIG.toEmail,
      subject: `New Contact Form Submission: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
          <h2 style="color: #2563eb; margin-bottom: 20px;">New Contact Form Submission</h2>
          
          <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
            <p style="margin: 5px 0;"><strong style="color: #374151;">Name:</strong> ${name}</p>
            <p style="margin: 5px 0;"><strong style="color: #374151;">Email:</strong> ${email}</p>
            <p style="margin: 5px 0;"><strong style="color: #374151;">Phone:</strong> ${phone || 'Not provided'}</p>
            <p style="margin: 5px 0;"><strong style="color: #374151;">Service:</strong> ${service}</p>
            <p style="margin: 5px 0;"><strong style="color: #374151;">Subject:</strong> ${subject}</p>
          </div>
          
          <div style="margin-bottom: 20px;">
            <h3 style="color: #374151; margin-bottom: 10px;">Message:</h3>
            <p style="color: #4b5563; line-height: 1.6; white-space: pre-wrap;">${message}</p>
          </div>
          
          <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;" />
          
          <p style="color: #6b7280; font-size: 14px;">
            This message was sent from the FinWise contact form.
          </p>
        </div>
      `,
    };

    // Auto-reply to customer
    const customerMailOptions = {
      from: SMTP_CONFIG.user,
      to: email,
      subject: 'Thank you for contacting FinWise',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <div style="width: 50px; height: 50px; background: linear-gradient(135deg, #2563eb, #1e40af); border-radius: 10px; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 15px;">
              <span style="color: white; font-size: 24px; font-weight: bold;">F</span>
            </div>
            <h1 style="color: #2563eb; margin: 0;">FinWise</h1>
          </div>
          
          <h2 style="color: #1f2937; margin-bottom: 20px;">Thank You for Contacting Us!</h2>
          
          <p style="color: #4b5563; line-height: 1.6; margin-bottom: 20px;">
            Dear ${name},
          </p>
          
          <p style="color: #4b5563; line-height: 1.6; margin-bottom: 20px;">
            Thank you for reaching out to FinWise. We have received your message and will get back to you within 24 hours during business days.
          </p>
          
          <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="color: #374151; margin-top: 0; margin-bottom: 10px;">Your Message Summary:</h3>
            <p style="margin: 5px 0;"><strong>Subject:</strong> ${subject}</p>
            <p style="margin: 5px 0;"><strong>Service:</strong> ${service}</p>
            <p style="margin: 5px 0;"><strong>Message:</strong> ${message.substring(0, 100)}${message.length > 100 ? '...' : ''}</p>
          </div>
          
          <div style="margin-bottom: 20px;">
            <h3 style="color: #374151; margin-bottom: 10px;">What happens next?</h3>
            <ul style="color: #4b5563; line-height: 1.6; padding-left: 20px;">
              <li>Our team will review your inquiry</li>
              <li>A specialist will contact you via email or phone</li>
              <li>We'll provide you with the information you need</li>
            </ul>
          </div>
          
          <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;" />
          
          <div style="text-align: center; color: #6b7280; font-size: 14px;">
            <p style="margin: 5px 0;">Need immediate assistance? Call us at <a href="tel:+13105550123" style="color: #2563eb; text-decoration: none;">+1 (310) 555-0123</a></p>
            <p style="margin: 5px 0;">Visit our office: 23825 Stuart Ranch Rd, Malibu, CA 90265</p>
            <p style="margin: 20px 0 0 0;">&copy; 2026 FinWise. All rights reserved.</p>
          </div>
        </div>
      `,
    };

    // Send both emails
    await transporter.sendMail(adminMailOptions);
    await transporter.sendMail(customerMailOptions);

    return NextResponse.json(
      { success: true, message: 'Emails sent successfully' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}