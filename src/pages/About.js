import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto"
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">About Smart Canteen</CardTitle>
          <CardDescription>Learn more about our mission and vision</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            Smart Canteen is a revolutionary digital cafeteria system designed to make ordering food
            faster, easier, and more convenient for everyone. Our platform connects students, employees,
            and visitors with their favorite meals through an intuitive web interface.
          </p>
          <p>
            Founded in 2026, we aim to eliminate long queues and waiting times by providing a seamless
            ordering experience. With real-time inventory tracking, personalized recommendations, and
            secure payment options, Smart Canteen is the future of campus dining.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="text-center">
              <h3 className="font-semibold text-lg">Fast Service</h3>
              <p className="text-sm text-muted-foreground">Order and pick up in minutes</p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg">Quality Food</h3>
              <p className="text-sm text-muted-foreground">Fresh ingredients daily</p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg">Easy Payment</h3>
              <p className="text-sm text-muted-foreground">Multiple payment options</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default About;