import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col items-center justify-center p-4"
    >
      <div className="text-center max-w-2xl">
        <motion.h1
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-6xl font-bold mb-4"
        >
          🍽️ Smart Canteen
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl text-muted-foreground mb-6"
        >
          Quick, convenient food ordering for students
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-8"
        >
          <p className="text-gray-600 mb-4">
            {user
              ? `Welcome back, ${user.name}! Order your favorite meals from our canteen.`
              : 'Sign in to start ordering delicious meals from our canteen.'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          {user ? (
            <>
              <Button
                size="lg"
                onClick={() => navigate('/marketplace')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Browse Menu
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('/orders')}
              >
                My Orders
              </Button>
            </>
          ) : (
            <>
              <Button
                size="lg"
                onClick={() => navigate('/login')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Sign In
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('/register')}
              >
                Create Account
              </Button>
            </>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="p-6 rounded-lg bg-blue-50 border border-blue-200">
            <div className="text-4xl mb-2">⚡</div>
            <h3 className="font-semibold mb-2">Fast Ordering</h3>
            <p className="text-sm text-gray-600">
              Browse menu and place orders in seconds
            </p>
          </div>
          <div className="p-6 rounded-lg bg-green-50 border border-green-200">
            <div className="text-4xl mb-2">💳</div>
            <h3 className="font-semibold mb-2">Easy Payment</h3>
            <p className="text-sm text-gray-600">
              Secure checkout with instant confirmation
            </p>
          </div>
          <div className="p-6 rounded-lg bg-purple-50 border border-purple-200">
            <div className="text-4xl mb-2">📍</div>
            <h3 className="font-semibold mb-2">Ready for Pickup</h3>
            <p className="text-sm text-gray-600">
              Get your food ready in 10-15 minutes
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Home;