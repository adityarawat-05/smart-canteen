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
        <CardContent className="space-y-8 p-8">
          <div className="text-center bg-gradient-to-r from-primary/10 to-secondary/10 p-6 rounded-lg">
            <p className="text-xl text-muted-foreground mb-4 font-medium">
              Tired of long queues? Waiting for food is a thing of the past!
            </p>
            <p className="text-lg leading-relaxed">
              Smart Canteen makes it fast, easy, and fun to get your favorite meals. Order in seconds, pay securely, and enjoy food exactly the way you like it.
            </p>
          </div>

          <div className="bg-muted/50 p-6 rounded-lg border-l-4 border-primary">
            <p className="text-base leading-relaxed indent-4">
              Fresh, tasty, and always available – from hearty meals to quick snacks and refreshing drinks, we bring flavor, variety, and convenience to every bite.
            </p>
          </div>

          <div className="text-center py-4">
            <p className="text-2xl font-bold text-primary bg-primary/5 py-3 px-6 rounded-full inline-block shadow-sm">
              Smart Canteen – Fast. Simple. Delicious. 🚀
            </p>
          </div>

          <div className="mt-12">
            <h3 className="text-3xl font-bold mb-8 text-center text-primary">Why Choose Us?</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center p-6 border-2 border-primary/20 rounded-xl hover:border-primary/40 transition-colors duration-300 bg-card shadow-sm hover:shadow-md">
                <div className="text-4xl mb-3">⚡</div>
                <h4 className="font-bold text-xl mb-3 text-primary">Fast & Convenient</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Skip the lines! Place your order in seconds and grab it hassle-free.</p>
              </div>
              <div className="text-center p-6 border-2 border-primary/20 rounded-xl hover:border-primary/40 transition-colors duration-300 bg-card shadow-sm hover:shadow-md">
                <div className="text-4xl mb-3">🍲</div>
                <h4 className="font-bold text-xl mb-3 text-primary">Delicious Variety</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Hearty meals, tasty snacks, and refreshing drinks – something for every craving.</p>
              </div>
              <div className="text-center p-6 border-2 border-primary/20 rounded-xl hover:border-primary/40 transition-colors duration-300 bg-card shadow-sm hover:shadow-md">
                <div className="text-4xl mb-3">🤖</div>
                <h4 className="font-bold text-xl mb-3 text-primary">Smart & Efficient</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Check what's available and order instantly for a smooth experience.</p>
              </div>
              <div className="text-center p-6 border-2 border-primary/20 rounded-xl hover:border-primary/40 transition-colors duration-300 bg-card shadow-sm hover:shadow-md">
                <div className="text-4xl mb-3">🔒</div>
                <h4 className="font-bold text-xl mb-3 text-primary">Secure Payments</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Pay online or on pickup – safe, simple, and stress-free.</p>
              </div>
              <div className="text-center p-6 border-2 border-primary/20 rounded-xl hover:border-primary/40 transition-colors duration-300 bg-card shadow-sm hover:shadow-md">
                <div className="text-4xl mb-3">🌱</div>
                <h4 className="font-bold text-xl mb-3 text-primary">Fresh & Reliable</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">We serve fresh, high-quality food every single time.</p>
              </div>
              <div className="text-center p-6 border-2 border-primary/20 rounded-xl hover:border-primary/40 transition-colors duration-300 bg-card shadow-sm hover:shadow-md">
                <div className="text-4xl mb-3">🌍</div>
                <h4 className="font-bold text-xl mb-3 text-primary">Eco-Friendly & Responsible</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">We care about the environment and use sustainable practices and packaging wherever possible.</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default About;