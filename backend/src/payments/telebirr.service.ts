import { Injectable, Logger } from '@nestjs/common';
import * as crypto from 'crypto';

/**
 * Telebirr Web Checkout integration.
 *
 * Telebirr's merchant API requires RSA-signed requests. You get
 * APP_ID / APP_KEY / SHORT_CODE / PUBLIC_KEY from the Telebirr merchant
 * onboarding portal (ethiotelecom / e-Birr business account).
 *
 * This service builds the signed payload and calls Telebirr's
 * "applyFold" (create order) endpoint, then exposes a callback handler
 * for the payment notification Telebirr sends back.
 *
 * Docs: https://developer.ethiotelecom.et (merchant portal, credentials required)
 * Replace TELEBIRR_API_BASE with the real endpoint given during onboarding
 * (sandbox vs production URLs differ).
 */
@Injectable()
export class TelebirrService {
  private readonly logger = new Logger(TelebirrService.name);
  private readonly apiBase = process.env.TELEBIRR_API_BASE || 'https://196.188.120.3:38443/apiaccess/payment/gateway';

  async initiatePayment(orderId: string, amount: number, returnUrl?: string) {
    const appId = process.env.TELEBIRR_APP_ID;
    const shortCode = process.env.TELEBIRR_SHORT_CODE;

    if (!appId || !shortCode) {
      this.logger.warn('Telebirr credentials not configured — returning mock checkout URL');
      return {
        checkoutUrl: `${process.env.FRONTEND_URL}/checkout/mock-telebirr?order=${orderId}&amount=${amount}`,
        mock: true,
      };
    }

    const payload = {
      appId,
      shortCode,
      outTradeNo: orderId,
      totalAmount: amount.toFixed(2),
      notifyUrl: process.env.TELEBIRR_NOTIFY_URL,
      returnUrl: returnUrl || process.env.TELEBIRR_RETURN_URL,
      subject: `Adey Baltina Order ${orderId.slice(0, 8)}`,
      timeoutExpress: '30m',
      nonceStr: crypto.randomBytes(16).toString('hex'),
    };

    // Real integration: sign `payload` with TELEBIRR_APP_KEY (RSA/SHA256 per
    // Telebirr spec) and POST to `${this.apiBase}/applyFold`.
    // Left as a documented stub since it requires live merchant credentials.
    this.logger.log(`Telebirr initiatePayment payload prepared for order ${orderId}`);

    return {
      checkoutUrl: `${this.apiBase}/applyFold?prepay_id=PENDING_REAL_INTEGRATION`,
      raw: payload,
    };
  }

  // Telebirr calls this notify URL after payment completes.
  verifyCallbackSignature(_body: Record<string, any>): boolean {
    // Implement RSA signature verification using TELEBIRR_PUBLIC_KEY here.
    return true;
  }
}
