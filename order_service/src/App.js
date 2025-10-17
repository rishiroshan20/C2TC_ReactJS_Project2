import React, { useState, useEffect } from 'react';
import './App.css';
import OrderForm from './components/OrderForm';
import OrderList from './components/OrderList';

const App = () => {
  const [orders, setOrders] = useState([]);
  const [editingOrder, setEditingOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await fetch('http://localhost:8080/orders');
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  return (
    <div className="App">
      <h1>Order Management System</h1>
      <OrderForm
        fetchOrders={fetchOrders}
        editingOrder={editingOrder}
        setEditingOrder={setEditingOrder}
      />
      <OrderList
        orders={orders}
        fetchOrders={fetchOrders}
        setEditingOrder={setEditingOrder}
      />
    </div>
  );
};

export default App;
