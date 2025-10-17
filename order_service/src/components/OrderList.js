import React from 'react';
import './OrderList.css';

const OrderList = ({ orders, fetchOrders, setEditingOrder }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/orders/${id}`, { method: 'DELETE' });
      fetchOrders();
    } catch (error) {
      console.error('Error deleting order:', error);
    }
  };

  return (
    <div className="order-list-container">
      <h2>Order Records</h2>
      {orders.length === 0 ? (
        <p className="no-data">No orders available.</p>
      ) : (
        <div className="order-grid">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-details">
                <h3>{order.orderName}</h3>
                <p><strong>ID:</strong> {order.id}</p>
                <p><strong>Amount:</strong> {order.orderAmount}</p>
                <p><strong>Customer:</strong> {order.customerName}</p>
              </div>
              <div className="card-buttons">
                <button className="edit-btn" onClick={() => setEditingOrder(order)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => handleDelete(order.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderList;
