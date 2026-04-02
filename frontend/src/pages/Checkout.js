import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { cart, getTotalPrice, checkout: submitOrder, loading } = useCart();
  const [orderReceipt, setOrderReceipt] = useState(null);
  const [error, setError] = useState(null);

  const placeOrder = async () => {
    if (!user) {
      navigate('/login', { state: { from: location } });
      return;
    }

    if (cart.length === 0) {
      setError('Your cart is empty. Add items before checking out.');
      return;
    }

    setError(null);
    const result = await submitOrder();

    if (result.success) {
      setOrderReceipt({
        ...result.data,
        userName: user.name,
      });
      setTimeout(() => {
        navigate('/orders');
      }, 2000);
    } else {
      setError(result.message || 'Failed to place order');
    }
  };

  if (cart.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-2xl mx-auto"
      >
        <h1 className="text-3xl font-bold mb-4">Checkout</h1>
        <p>Your cart is empty. Please add some items before checking out.</p>
        <Button onClick={() => navigate('/')} className="mt-4">
          Back to Menu
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto p-4"
    >
      <div className="mb-4 text-sm text-muted-foreground">
        {user ? `Logged in as ${user.name}` : 'Not logged in'}
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Checkout</CardTitle>
          <CardDescription>Review your order and complete your purchase</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div>
            <h3 className="text-lg font-semibold mb-2">Order Summary</h3>
            <div className="space-y-2 border rounded-lg p-3 bg-gray-50">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>
                    {item.name} x {item.quantity}
                  </span>
                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-3 mt-3 font-bold text-lg">
              Total: ₹{getTotalPrice().toFixed(2)}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Delivery Details</h3>
            <p className="text-sm text-muted-foreground">
              Orders will be prepared and ready for pickup at the canteen counter.
              Estimated preparation time: 10-15 minutes.
            </p>
          </div>

          <div className="pt-4 space-y-2">
            <Button onClick={placeOrder} className="w-full" disabled={loading}>
              {loading ? 'Placing Order...' : 'Place Order'}
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/')}
              className="w-full"
              disabled={loading}
            >
              Back to Menu
            </Button>
          </div>
        </CardContent>
      </Card>

      {orderReceipt && (
        <Card className="mt-6 border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="text-2xl text-green-700">✓ Order Placed Successfully!</CardTitle>
            <CardDescription>Customer: {orderReceipt.userName}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-2 font-semibold">Order ID: {orderReceipt.id}</p>
            <p className="mb-4 text-sm text-muted-foreground">
              Placed at: {new Date(orderReceipt.createdAt).toLocaleString()}
            </p>
            <div className="border-t pt-3 space-y-1 text-sm">
              {orderReceipt.items.map((item, idx) => (
                <div key={idx} className="flex justify-between">
                  <span>Item {item.itemId} x {item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-3 mt-3 font-bold text-lg">
              Total: ₹{orderReceipt.totalAmount.toFixed(2)}
            </div>
            <p className="mt-4 text-sm text-gray-600">
              Redirecting to orders page in 2 seconds...
            </p>
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
};

export default Checkout;