import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { menuItems } from '../data/menuData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { addToCart } = useCart();

  // Flatten all menu items into a single array for searching
  const allItems = useMemo(() => {
    return [
      ...menuItems.food,
      ...menuItems.drink,
      ...menuItems.snacks
    ];
  }, []);

  // Filter items based on search term
  const filteredItems = useMemo(() => {
    if (!searchTerm.trim()) return [];
    return allItems.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, allItems]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4">Welcome to Smart Canteen</h1>
        <p className="text-lg text-muted-foreground mb-6">Browse our menu categories in the sidebar and order your favorite meals quickly!</p>

        {/* Hero Image */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mx-auto max-w-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
              alt="Hostel Canteen - Fresh Meals and Student Dining"
              className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/1000x400/6366f1/ffffff?text=Smart+Hostel+Canteen';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h2 className="text-xl md:text-2xl font-bold mb-2">Hostel Dining Made Smart</h2>
              <p className="text-sm md:text-base opacity-90">Quick, convenient meals for students on the go</p>
            </div>
          </motion.div>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative group">
            <input
              type="text"
              placeholder="Search for food, drinks, or snacks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-12 pr-4 text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent shadow-sm hover:border-primary/50 hover:shadow-md transition-all duration-200 ease-in-out"
            />
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 group-hover:scale-110 transition-transform duration-200">
              <svg className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Search Results */}
      {searchTerm.trim() && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h2 className="text-2xl font-bold mb-6 text-center">
            Search Results for "{searchTerm}"
          </h2>

          {filteredItems.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-muted-foreground mb-2">No items found</h3>
              <p className="text-muted-foreground">
                We couldn't find any items matching "{searchTerm}". Try searching for something else!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <CardTitle className="text-lg">{item.name}</CardTitle>
                      <CardDescription>{item.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-primary">{item.price}</span>
                        <Button
                          onClick={() => addToCart(item)}
                          className="bg-primary hover:bg-primary/90"
                        >
                          Add to Cart
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
};

export default Home;