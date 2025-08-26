import React from 'react';
import { Payment } from '../types/payment';

interface PaymentListProps {
  payments: Payment[];
  onEdit: (payment: Payment) => void;
  onDelete: (id: string) => void;
}

const PaymentList: React.FC<PaymentListProps> = ({ payments, onEdit, onDelete }) => {
  return (
    <div>
      <h2>Payment List</h2>
      {payments.length === 0 ? (
        <p>No payments found.</p>
      ) : (
        <ul>
          {payments.map((payment) => (
            <li key={payment.id}>
              <p>Student ID: {payment.studentId}</p>
              <p>Amount: ${payment.amount.toFixed(2)}</p>
              <p>Date: {new Date(payment.date).toLocaleDateString()}</p>
              <p>Status: {payment.status}</p>
              {payment.description && <p>Description: {payment.description}</p>}
              <button onClick={() => onEdit(payment)}>Edit</button>
              <button onClick={() => onDelete(payment.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PaymentList;
