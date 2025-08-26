import React, { useState, useEffect } from 'react';
import { Payment } from '../types/payment';
import { paymentService } from './api/paymentService';
import PaymentList from './PaymentList';
import PaymentForm from './PaymentForm';

const PaymentManagement: React.FC = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [editingPayment, setEditingPayment] = useState<Payment | undefined>(undefined);
  const [showForm, setShowForm] = useState(false);
  const [filterStudentId, setFilterStudentId] = useState(''); // State to filter payments by studentId

  useEffect(() => {
    fetchPayments();
  }, [filterStudentId]); // Refetch payments when filterStudentId changes

  const fetchPayments = async () => {
    try {
      const fetchedPayments = await paymentService.getPayments(filterStudentId || undefined);
      setPayments(fetchedPayments);
    } catch (error) {
      console.error('Error fetching payments:', error);
    }
  };

  const handleAddPayment = async (payment: Omit<Payment, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await paymentService.addPayment(payment);
      fetchPayments();
      setShowForm(false);
    } catch (error) {
      console.error('Error adding payment:', error);
    }
  };

  const handleUpdatePayment = async (payment: Payment) => {
    try {
      await paymentService.updatePayment(payment);
      fetchPayments();
      setEditingPayment(undefined);
      setShowForm(false);
    } catch (error) {
      console.error('Error updating payment:', error);
    }
  };

  const handleDeletePayment = async (id: string) => {
    try {
      await paymentService.deletePayment(id);
      fetchPayments();
    } catch (error) {
      console.error('Error deleting payment:', error);
    }
  };

  const handleEditClick = (payment: Payment) => {
    setEditingPayment(payment);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setEditingPayment(undefined);
    setShowForm(false);
  };

  return (
    <div>
      <h1>Payment Management</h1>
      <div>
        <label>Filter by Student ID:</label>
        <input
          type="text"
          value={filterStudentId}
          onChange={(e) => setFilterStudentId(e.target.value)}
          placeholder="Enter Student ID"
        />
        <button onClick={() => setFilterStudentId('')}>Show All Payments</button>
      </div>
      {!showForm && <button onClick={() => setShowForm(true)}>Record New Payment</button>}

      {showForm ? (
        <PaymentForm
          payment={editingPayment}
          onSubmit={editingPayment ? handleUpdatePayment : handleAddPayment}
          onCancel={handleCancelForm}
        />
      ) : (
        <PaymentList
          payments={payments}
          onEdit={handleEditClick}
          onDelete={handleDeletePayment}
        />
      )}
    </div>
  );
};

export default PaymentManagement;
