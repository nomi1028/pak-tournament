import { ApiMethods, handleApiError } from '../config/api';
import { Payment, PaginationParams } from '../types';

export class PaymentService {
  // Create payment
  static async createPayment(data: {
    tournamentId?: string;
    amount: number;
    currency?: string;
    paymentMethod: string;
  }): Promise<Payment> {
    try {
      return await ApiMethods.post<Payment>('/payments', data);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Get payment by ID
  static async getPaymentById(id: string): Promise<Payment> {
    try {
      return await ApiMethods.get<Payment>(`/payments/${id}`);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Get user's payments
  static async getUserPayments(params?: PaginationParams): Promise<{
    payments: Payment[];
    pagination: any;
  }> {
    try {
      return await ApiMethods.get<{
        payments: Payment[];
        pagination: any;
      }>('/payments/my-payments', { params });
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Process payment
  static async processPayment(
    paymentId: string,
    paymentData: any
  ): Promise<Payment> {
    try {
      return await ApiMethods.post<Payment>(
        `/payments/${paymentId}/process`,
        paymentData
      );
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Verify payment
  static async verifyPayment(
    paymentId: string,
    verificationData: any
  ): Promise<Payment> {
    try {
      return await ApiMethods.post<Payment>(
        `/payments/${paymentId}/verify`,
        verificationData
      );
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Refund payment
  static async refundPayment(
    paymentId: string,
    reason?: string
  ): Promise<Payment> {
    try {
      return await ApiMethods.post<Payment>(
        `/payments/${paymentId}/refund`,
        { reason }
      );
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Get payment methods
  static async getPaymentMethods(): Promise<{
    methods: Array<{
      id: string;
      name: string;
      type: string;
      isActive: boolean;
    }>;
  }> {
    try {
      return await ApiMethods.get<{
        methods: Array<{
          id: string;
          name: string;
          type: string;
          isActive: boolean;
        }>;
      }>('/payments/methods');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Get payment history
  static async getPaymentHistory(params?: PaginationParams): Promise<{
    payments: Payment[];
    pagination: any;
  }> {
    try {
      return await ApiMethods.get<{
        payments: Payment[];
        pagination: any;
      }>('/payments/history', { params });
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Cancel payment
  static async cancelPayment(paymentId: string): Promise<{ message: string }> {
    try {
      return await ApiMethods.post<{ message: string }>(
        `/payments/${paymentId}/cancel`
      );
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Get payment statistics
  static async getPaymentStats(): Promise<{
    totalSpent: number;
    totalPayments: number;
    successfulPayments: number;
    failedPayments: number;
  }> {
    try {
      return await ApiMethods.get<{
        totalSpent: number;
        totalPayments: number;
        successfulPayments: number;
        failedPayments: number;
      }>('/payments/stats');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }
}
