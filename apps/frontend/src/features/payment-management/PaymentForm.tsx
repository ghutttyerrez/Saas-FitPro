import React, { useState, useEffect } from 'react';
import { Payment } from '../types/payment';

interface PaymentFormProps {
  payment?: Payment;
  onSubmit: (payment: Omit<Payment, 'id' | 'createdAt' | 'updatedAt'> | Payment) => void;
  onCancel: () => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ payment, onSubmit, onCancel }) => {
  const [studentId, setStudentId] = useState(payment?.studentId || '');
  const [amount, setAmount] = useState<number | ''> (payment?.amount || '');
  const [date, setDate] = useState(payment?.date.split('T')[0] || new Date().toISOString().split('T')[0]);
  const [status, setStatus] = useState<'pending' | 'completed' | 'failed'>(payment?.status || 'pending');
  const [description, setDescription] = useState(payment?.description || '');

  useEffect(() => {
    if (payment) {
      setStudentId(payment.studentId);
      setAmount(payment.amount);
      setDate(payment.date.split('T')[0]);
      setStatus(payment.status);
      setDescription(payment.description || '');
    } else {
      setStudentId('');
      setAmount('');
      setDate(new Date().toISOString().split('T')[0]);
      setStatus('pending');
      setDescription('');
    }
  }, [payment]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId.trim() || amount === '' || isNaN(Number(amount))) {
      alert('Student ID and Amount are required and Amount must be a number.');
      return;
    }

    const submittedPayment: Omit<Payment, 'id' | 'createdAt' | 'updatedAt'> | Payment = {
      studentId,
      amount: Number(amount),
      date: new Date(date).toISOString(),
      status,
      description,
    };

    if (payment) {
      (submittedPayment as Payment).id = payment.id;
      (submittedPayment as Payment).createdAt = payment.createdAt;
      (submittedPayment as Payment).updatedAt = new Date().toISOString();
    }

    onSubmit(submittedPayment);
  };

  return (
    <div>
      <h2>{payment ? 'Edit Payment' : 'Record New Payment'}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Student ID:</label>
          <input type="text" value={studentId} onChange={(e) => setStudentId(e.target.value)} required />
        </div>
        <div>
          <label>Amount:</label>
          <input type="number" value={amount} onChange={(e) => setAmount(parseFloat(e.target.value))} required />
        </div>
        <div>
          <label>Date:</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </div>
        <div>
          <label>Status:</label>
          <select value={status} onChange={(e) => setStatus(e.target.value as 'pending' | 'completed' | 'failed')}>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
          </select>
        </div>
        <div>
          <label>Description:</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div>
          <button type="submit">{payment ? 'Update Payment' : 'Record Payment'}</button>
          <button type="button" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default PaymentForm;
