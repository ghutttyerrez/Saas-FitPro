import { Payment } from '../types/payment';

// Mock data for now
let payments: Payment[] = [];

export const paymentService = {
  async getPayments(studentId?: string): Promise<Payment[]> {
    console.log(`Fetching payments for student: ${studentId || 'all'}`);
    // In a real application, this would be an API call
    if (studentId) {
      return payments.filter(payment => payment.studentId === studentId);
    }
    return payments;
  },

  async getPaymentById(id: string): Promise<Payment | undefined> {
    console.log(`Fetching payment by ID: ${id}`);
    // In a real application, this would be an API call
    return payments.find(payment => payment.id === id);
  },

  async addPayment(payment: Omit<Payment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Payment> {
    console.log('Adding new payment:', payment);
    const newPayment: Payment = {
      ...payment,
      id: `pay-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    payments.push(newPayment);
    return newPayment;
  },

  async updatePayment(payment: Payment): Promise<Payment> {
    console.log('Updating payment:', payment);
    const index = payments.findIndex(p => p.id === payment.id);
    if (index > -1) {
      payments[index] = { ...payment, updatedAt: new Date().toISOString() };
      return payments[index];
    }
    throw new Error('Payment not found');
  },

  async deletePayment(id: string): Promise<void> {
    console.log(`Deleting payment with ID: ${id}`);
    payments = payments.filter(payment => payment.id !== id);
  },
};
