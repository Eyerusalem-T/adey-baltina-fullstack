import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  private async send(to: string, subject: string, html: string) {
    try {
      await this.transporter.sendMail({
        from: process.env.MAIL_FROM,
        to,
        subject,
        html,
      });
    } catch (err) {
      this.logger.error(`Failed to send email to ${to}: ${err.message}`);
    }
  }

  async sendWelcomeEmail(to: string, fullName: string) {
    await this.send(
      to,
      "Welcome to Adey Baltina 🛒",
      `<h2>Welcome, ${fullName}!</h2><p>Thanks for creating an account with Adey Baltina. Start shopping now for honey, rice, spices and more.</p>`,
    );
  }

  async sendOrderConfirmation(to: string, orderId: string, total: string) {
    await this.send(
      to,
      `Order Confirmed - #${orderId.slice(0, 8)}`,
      `<h2>Thank you for your order!</h2><p>Your order <b>#${orderId.slice(0, 8)}</b> totaling <b>${total} ETB</b> has been received and is being processed.</p>`,
    );
  }

  async sendOrderStatusUpdate(to: string, orderId: string, status: string) {
    await this.send(
      to,
      `Order Update - #${orderId.slice(0, 8)}`,
      `<p>Your order <b>#${orderId.slice(0, 8)}</b> status has changed to <b>${status}</b>.</p>`,
    );
  }

  async sendPaymentReceipt(
    to: string,
    orderId: string,
    amount: string,
    method: string,
  ) {
    await this.send(
      to,
      `Payment Received - #${orderId.slice(0, 8)}`,
      `<p>We received your payment of <b>${amount} ETB</b> via <b>${method}</b> for order #${orderId.slice(0, 8)}.</p>`,
    );
  }
  async sendContactNotification(
    name: string,
    fromEmail: string,
    message: string,
  ) {
    const storeEmail =
      process.env.MAIL_FROM?.match(/<(.+)>/)?.[1] || process.env.SMTP_USER;
    if (!storeEmail) return;
    await this.send(
      storeEmail,
      `New contact message from ${name}`,
      `<p><b>From:</b> ${name} (${fromEmail})</p><p>${message}</p>`,
    );
  }
}
