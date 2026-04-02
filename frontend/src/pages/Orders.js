import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ordersAPI, menuAPI } from '../lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

const Orders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [menuItems, setMenuItems] = useState({});

  useEffect(() => {
    if (user) {
      fetchOrders();
      fetchMenuItems();
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await ordersAPI.getOrders();
      if (response.success) {
        setOrders(response.data);
      } else {
        setError(response.message || 'Failed to fetch orders');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchMenuItems = async () => {
    try {
      const response = await menuAPI.getAllItems();
      if (response.success) {
        const itemMap = {};
        response.data.forEach((item) => {
          itemMap[item.id] = item;
        });
        setMenuItems(itemMap);
      }
    } catch (err) {
      console.error('Failed to fetch menu items:', err);
    }
  };

  const handleCancelOrder = async (orderId) => {
    try {
      const response = await ordersAPI.cancelOrder(orderId);
      if (response.success) {
        setOrders(orders.map((o) => (o.id === orderId ? response.data : o)));
      } else {
        setError(response.message || 'Failed to cancel order');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      const response = await ordersAPI.updateOrderStatus(orderId, newStatus);
      if (response.success) {
        setOrders(orders.map((o) => (o.id === orderId ? response.data : o)));
      } else {
        setError(response.message || 'Failed to update order status');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  if (!user) {
    return <p className="text-center mt-6">Please login to view order history.</p>;
  }

  if (loading) {
    return <p className="text-center mt-6">Loading orders...</p>;
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-5xl mx-auto p-4">
        <h1 className="text-4xl font-bold mb-6">{user.role === 'admin' ? 'All Orders' : 'My Orders'}</h1>
        <p className="text-center text-muted-foreground">No orders found.</p>
      </div>
    );
  }

  const displayOrders =
    user.role === 'admin' ? orders : orders.filter((o) => o.userId === user.id);

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-4xl font-bold mb-6">
        {user.role === 'admin' ? 'All Orders' : 'My Orders'}
      </h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {displayOrders.length === 0 ? (
        <p className="text-center text-muted-foreground">No orders found.</p>
      ) : (
        <div className="space-y-4">
          {displayOrders
            .slice()
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .map((order) => (
              <Card key={order.id} className="border-l-4 border-l-blue-500">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>Order #{order.id}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        Placed: {new Date(order.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">₹{order.totalAmount.toFixed(2)}</p>
                      <span
                        className={`text-xs px-3 py-1 rounded-full inline-block mt-1 ${
                          order.status === 'completed'
                            ? 'bg-green-100 text-green-800'
                            : order.status === 'cancelled'
                            ? 'bg-red-100 text-red-800'
                            : order.status === 'ready'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Items:</h4>
                    {order.items.map((item, idx) => {
                      const menuItem = menuItems[item.itemId];
                      return (
                        <div key={idx} className="flex justify-between text-sm py-1">
                          <span>{menuItem?.name || `Item ${item.itemId}`} x {item.quantity}</span>
                          <span>
                            ₹
                            {menuItem
                              ? (menuItem.price * item.quantity).toFixed(2)
                              : 'N/A'}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="border-t pt-3 flex justify-between items-center">
                    <div className="text-right font-semibold">
                      Total: ₹{order.totalAmount.toFixed(2)}
                    </div>

                    {user.role === 'admin' && order.status !== 'cancelled' && (
                      <select
                        value={order.status}
                        onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                        className="text-xs border rounded px-2 py-1"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="preparing">Preparing</option>
                        <option value="ready">Ready</option>
                        <option value="completed">Completed</option>
                      </select>
                    )}

                    {user.role !== 'admin' &&
                      order.status !== 'completed' &&
                      order.status !== 'cancelled' && (
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleCancelOrder(order.id)}
                        >
                          Cancel Order
                        </Button>
                      )}
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
