import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

const Home = () => {
  const menuItems = [
    { id: 1, name: 'Burger', description: 'Delicious beef burger', price: '$5.99' },
    { id: 2, name: 'Pizza', description: 'Cheesy pizza slice', price: '$4.99' },
    { id: 3, name: 'Salad', description: 'Fresh green salad', price: '$3.99' },
    { id: 4, name: 'Coffee', description: 'Hot brewed coffee', price: '$2.99' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4">Welcome to Smart Canteen</h1>
        <p className="text-lg text-muted-foreground">Order your favorite meals quickly and easily!</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {menuItems.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>{item.name}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold mb-2">{item.price}</p>
                <Button>Add to Cart</Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Home;