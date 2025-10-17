import React, { useState, useEffect } from 'react';
import './OrderForm.css';

const OrderForm = ({ fetchOrders, editingOrder, setEditingOrder }) => {
  const [id, setId] = useState('');
  const [orderName, setOrderName] = useState('');
  const [orderAmount, setOrderAmount] = useState('');
  const [customerName, setCustomerName] = useState('');

  useEffect(() => {
    if (editingOrder) {
      setId(editingOrder.id);
      setOrderName(editingOrder.orderName);
      setOrderAmount(editingOrder.orderAmount);
      setCustomerName(editingOrder.customerName);
    } else {
      setId('');
      setOrderName('');
      setOrderAmount('');
      setCustomerName('');
    }
  }, [editingOrder]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const order = { id, orderName, orderAmount, customerName };

    try {
      if (editingOrder) {
        await fetch(`http://localhost:8080/orders/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(order),
        });
      } else {
        await fetch('http://localhost:8080/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(order),
        });
      }

      fetchOrders();
      setEditingOrder(null);
      setId('');
      setOrderName('');
      setOrderAmount('');
      setCustomerName('');
    } catch (error) {
      console.error('Error saving order:', error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingOrder ? 'Edit Order' : 'Add Order'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="Order ID"
          required
          disabled={!!editingOrder}
        />
        <input
          type="text"
          value={orderName}
          onChange={(e) => setOrderName(e.target.value)}
          placeholder="Order Name"
          required
        />
        <input
          type="number"
          value={orderAmount}
          onChange={(e) => setOrderAmount(e.target.value)}
          placeholder="Order Amount"
          required
        />
        <input
          type="text"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Customer Name"
          required
        />
        <button type="submit">{editingOrder ? 'Update Order' : 'Add Order'}</button>
      </form>
    </div>
  );
};

export default OrderForm;
