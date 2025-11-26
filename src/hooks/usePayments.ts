import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { PaymentService } from '../services/paymentService';
import { Payment, PaginationParams } from '../types';

// Payment Query Keys
export const paymentKeys = {
  all: ['payments'] as const,
  lists: () => [...paymentKeys.all, 'list'] as const,
  list: (params: PaginationParams) => [...paymentKeys.lists(), params] as const,
  details: () => [...paymentKeys.all, 'detail'] as const,
  detail: (id: string) => [...paymentKeys.details(), id] as const,
  myPayments: () => [...paymentKeys.all, 'my-payments'] as const,
  history: () => [...paymentKeys.all, 'history'] as const,
  methods: () => [...paymentKeys.all, 'methods'] as const,
  stats: () => [...paymentKeys.all, 'stats'] as const,
};

// Get payment by ID hook
export const usePayment = (id: string) => {
  return useQuery({
    queryKey: paymentKeys.detail(id),
    queryFn: () => PaymentService.getPaymentById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Get user's payments hook
export const useMyPayments = (params?: PaginationParams) => {
  return useQuery({
    queryKey: paymentKeys.list(params || {}),
    queryFn: () => PaymentService.getUserPayments(params),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

// Get payment history hook
export const usePaymentHistory = (params?: PaginationParams) => {
  return useQuery({
    queryKey: [...paymentKeys.history(), params || {}],
    queryFn: () => PaymentService.getPaymentHistory(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Get payment methods hook
export const usePaymentMethods = () => {
  return useQuery({
    queryKey: paymentKeys.methods(),
    queryFn: PaymentService.getPaymentMethods,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

// Get payment statistics hook
export const usePaymentStats = () => {
  return useQuery({
    queryKey: paymentKeys.stats(),
    queryFn: PaymentService.getPaymentStats,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Create payment mutation hook
export const useCreatePayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PaymentService.createPayment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.myPayments() });
      queryClient.invalidateQueries({ queryKey: paymentKeys.history() });
      queryClient.invalidateQueries({ queryKey: paymentKeys.stats() });
    },
  });
};

// Process payment mutation hook
export const useProcessPayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ paymentId, paymentData }: { paymentId: string; paymentData: any }) =>
      PaymentService.processPayment(paymentId, paymentData),
    onSuccess: (_, { paymentId }) => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.detail(paymentId) });
      queryClient.invalidateQueries({ queryKey: paymentKeys.myPayments() });
      queryClient.invalidateQueries({ queryKey: paymentKeys.history() });
      queryClient.invalidateQueries({ queryKey: paymentKeys.stats() });
    },
  });
};

// Verify payment mutation hook
export const useVerifyPayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ paymentId, verificationData }: { paymentId: string; verificationData: any }) =>
      PaymentService.verifyPayment(paymentId, verificationData),
    onSuccess: (_, { paymentId }) => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.detail(paymentId) });
      queryClient.invalidateQueries({ queryKey: paymentKeys.myPayments() });
      queryClient.invalidateQueries({ queryKey: paymentKeys.history() });
      queryClient.invalidateQueries({ queryKey: paymentKeys.stats() });
    },
  });
};

// Refund payment mutation hook
export const useRefundPayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ paymentId, reason }: { paymentId: string; reason?: string }) =>
      PaymentService.refundPayment(paymentId, reason),
    onSuccess: (_, { paymentId }) => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.detail(paymentId) });
      queryClient.invalidateQueries({ queryKey: paymentKeys.myPayments() });
      queryClient.invalidateQueries({ queryKey: paymentKeys.history() });
      queryClient.invalidateQueries({ queryKey: paymentKeys.stats() });
    },
  });
};

// Cancel payment mutation hook
export const useCancelPayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PaymentService.cancelPayment,
    onSuccess: (_, paymentId) => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.detail(paymentId) });
      queryClient.invalidateQueries({ queryKey: paymentKeys.myPayments() });
      queryClient.invalidateQueries({ queryKey: paymentKeys.history() });
      queryClient.invalidateQueries({ queryKey: paymentKeys.stats() });
    },
  });
};
