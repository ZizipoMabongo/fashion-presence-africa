export interface PaymentProvider {
  createPayment(params: PaymentParams): Promise<PaymentResult>;
  verifyPayment(paymentId: string): Promise<boolean>;
  refundPayment(paymentId: string): Promise<boolean>;
}

export interface PaymentParams {
  amount: number;
  currency: string;
  description: string;
  metadata: Record<string, string>;
  returnUrl?: string;
  cancelUrl?: string;
}

export interface PaymentResult {
  success: boolean;
  paymentId?: string;
  redirectUrl?: string;
  error?: string;
}

export class PaymentService {
  private provider: 'stripe' | 'payfast' | 'mock';

  constructor(provider: 'stripe' | 'payfast' | 'mock' = 'mock') {
    this.provider = provider;
  }

  async processPurchase(
    amount: number,
    designId: string,
    companyId: string,
    rightsType: string
  ): Promise<PaymentResult> {
    const _params: PaymentParams = {
      amount,
      currency: 'ZAR',
      description: `Design purchase - ${designId} - ${rightsType}`,
      metadata: {
        design_id: designId,
        company_id: companyId,
        rights_type: rightsType,
        platform: 'fashion-presence-africa',
      },
    };

    void _params;

    if (this.provider === 'mock') {
      return {
        success: true,
        paymentId: `mock_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      };
    }

    return { success: false, error: 'Payment provider not configured' };
  }

  async verifyPayment(_paymentId: string): Promise<boolean> {
    if (this.provider === 'mock') {
      return true;
    }
    return false;
  }

  async refundPayment(_paymentId: string): Promise<boolean> {
    if (this.provider === 'mock') {
      return true;
    }
    return false;
  }
}

export const paymentService = new PaymentService('mock');
