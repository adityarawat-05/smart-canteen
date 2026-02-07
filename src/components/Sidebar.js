import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { menuItems } from '../data/menuData';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

const Sidebar = ({ isOpen, onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const { addToCart } = useCart();

  const sidebarVariants = {
    open: { x: 0 },
    closed: { x: '-100%' },
  };
  
  const openCategoryModal = (category) => {
    setSelectedCategory(category);
  };

  const closeCategoryModal = () => {
    setSelectedCategory(null);
  };

  return (
    <>
      
      <aside className="hidden md:block w-72 bg-gradient-to-b from-card via-card to-card/95 border-r-2 border-primary/20 shadow-xl backdrop-blur-sm">
        <div className="p-6">
          
          <div className="mb-8 pb-4 border-b border-primary/10">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <span className="text-xl">🍽️</span>
              </div>
              <div>
                <h2 className="text-lg font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                  Smart Canteen
                </h2>
                <p className="text-xs text-muted-foreground">Hostel Dining</p>
              </div>
            </Link>
          </div>

          <nav>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/50 transition-all duration-300 group">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <svg className="w-4 h-4 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                  <span className="font-medium text-foreground group-hover:text-primary transition-colors duration-300">Home</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/50 transition-all duration-300 group">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <svg className="w-4 h-4 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="font-medium text-foreground group-hover:text-primary transition-colors duration-300">About</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/50 transition-all duration-300 group">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <svg className="w-4 h-4 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="font-medium text-foreground group-hover:text-primary transition-colors duration-300">Contact</span>
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/50 transition-all duration-300 group">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <svg className="w-4 h-4 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <span className="font-medium text-foreground group-hover:text-primary transition-colors duration-300">Privacy Policy</span>
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/50 transition-all duration-300 group">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <svg className="w-4 h-4 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <span className="font-medium text-foreground group-hover:text-primary transition-colors duration-300">Terms of Service</span>
                </Link>
              </li>

              
              <li className="pt-6 border-t border-primary/10">
                <div className="mb-4">
                  <h3 className="font-bold text-lg text-primary mb-1">🍽️ Menu Categories</h3>
                  <p className="text-xs text-muted-foreground">Explore our delicious options</p>
                </div>
                <ul className="space-y-2">
                  <li>
                    <button
                      className="flex items-center space-x-3 w-full p-3 rounded-xl hover:bg-gradient-to-r hover:from-orange-500/10 hover:to-orange-500/5 transition-all duration-300 group text-left"
                      onClick={() => openCategoryModal('food')}
                    >
                      <div className="w-8 h-8 bg-orange-500/10 rounded-lg flex items-center justify-center group-hover:bg-orange-500/20 transition-colors duration-300">
                        <span className="text-lg group-hover:scale-110 transition-transform duration-300">🍛</span>
                      </div>
                      <span className="font-medium text-foreground group-hover:text-orange-600 transition-colors duration-300">Food</span>
                    </button>
                  </li>
                  <li>
                    <button
                      className="flex items-center space-x-3 w-full p-3 rounded-xl hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-blue-500/5 transition-all duration-300 group text-left"
                      onClick={() => openCategoryModal('drink')}
                    >
                      <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center group-hover:bg-blue-500/20 transition-colors duration-300">
                        <span className="text-lg group-hover:scale-110 transition-transform duration-300">🥤</span>
                      </div>
                      <span className="font-medium text-foreground group-hover:text-blue-600 transition-colors duration-300">Drinks</span>
                    </button>
                  </li>
                  <li>
                    <button
                      className="flex items-center space-x-3 w-full p-3 rounded-xl hover:bg-gradient-to-r hover:from-green-500/10 hover:to-green-500/5 transition-all duration-300 group text-left"
                      onClick={() => openCategoryModal('snacks')}
                    >
                      <div className="w-8 h-8 bg-green-500/10 rounded-lg flex items-center justify-center group-hover:bg-green-500/20 transition-colors duration-300">
                        <span className="text-lg group-hover:scale-110 transition-transform duration-300">🍿</span>
                      </div>
                      <span className="font-medium text-foreground group-hover:text-green-600 transition-colors duration-300">Snacks</span>
                    </button>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>
        </div>
      </aside>

      
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
            />
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 w-72 bg-gradient-to-b from-card via-card to-card/95 border-r-2 border-primary/20 shadow-xl backdrop-blur-sm md:hidden"
              initial="closed"
              animate="open"
              exit="closed"
              variants={sidebarVariants}
              transition={{ duration: 0.3 }}
            >
              <div className="p-6">
                
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="mb-6 hover:bg-primary/10 transition-colors duration-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </Button>

                
                <div className="mb-8 pb-4 border-b border-primary/10">
                  <Link to="/" className="flex items-center space-x-3 group" onClick={onClose}>
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                      <span className="text-xl">🍽️</span>
                      <h2 className="text-lg font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                        Smart Canteen
                      </h2>
                      <p className="text-xs text-muted-foreground">Hostel Dining</p>
                    </div>
                  </Link>
                </div>

                <nav>
                  <ul className="space-y-3">
                    <li>
                      <Link to="/" className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/50 transition-all duration-300 group" onClick={onClose}>
                        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                          <svg className="w-4 h-4 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                          </svg>
                        </div>
                        <span className="font-medium text-foreground group-hover:text-primary transition-colors duration-300">Home</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="/about" className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/50 transition-all duration-300 group" onClick={onClose}>
                        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                          <svg className="w-4 h-4 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <span className="font-medium text-foreground group-hover:text-primary transition-colors duration-300">About</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="/contact" className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/50 transition-all duration-300 group" onClick={onClose}>
                        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                          <svg className="w-4 h-4 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <span className="font-medium text-foreground group-hover:text-primary transition-colors duration-300">Contact</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="/privacy-policy" className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/50 transition-all duration-300 group" onClick={onClose}>
                        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                          <svg className="w-4 h-4 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        </div>
                        <span className="font-medium text-foreground group-hover:text-primary transition-colors duration-300">Privacy Policy</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="/terms-of-service" className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/50 transition-all duration-300 group" onClick={onClose}>
                        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                          <svg className="w-4 h-4 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <span className="font-medium text-foreground group-hover:text-primary transition-colors duration-300">Terms of Service</span>
                      </Link>
                    </li>

                    
                    <li className="pt-6 border-t border-primary/10">
                      <div className="mb-4">
                        <h3 className="font-bold text-lg text-primary mb-1">🍽️ Menu Categories</h3>
                        <p className="text-xs text-muted-foreground">Explore our delicious options</p>
                      </div>
                      <ul className="space-y-2">
                        <li>
                          <button
                            className="flex items-center space-x-3 w-full p-3 rounded-xl hover:bg-gradient-to-r hover:from-orange-500/10 hover:to-orange-500/5 transition-all duration-300 group text-left"
                            onClick={() => { openCategoryModal('food'); onClose(); }}
                          >
                            <div className="w-8 h-8 bg-orange-500/10 rounded-lg flex items-center justify-center group-hover:bg-orange-500/20 transition-colors duration-300">
                              <span className="text-lg group-hover:scale-110 transition-transform duration-300">🍛</span>
                            </div>
                            <span className="font-medium text-foreground group-hover:text-orange-600 transition-colors duration-300">Food</span>
                          </button>
                        </li>
                        <li>
                          <button
                            className="flex items-center space-x-3 w-full p-3 rounded-xl hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-blue-500/5 transition-all duration-300 group text-left"
                            onClick={() => { openCategoryModal('drink'); onClose(); }}
                          >
                            <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center group-hover:bg-blue-500/20 transition-colors duration-300">
                              <span className="text-lg group-hover:scale-110 transition-transform duration-300">🥤</span>
                            </div>
                            <span className="font-medium text-foreground group-hover:text-blue-600 transition-colors duration-300">Drinks</span>
                          </button>
                        </li>
                        <li>
                          <button
                            className="flex items-center space-x-3 w-full p-3 rounded-xl hover:bg-gradient-to-r hover:from-green-500/10 hover:to-green-500/5 transition-all duration-300 group text-left"
                            onClick={() => { openCategoryModal('snacks'); onClose(); }}
                          >
                            <div className="w-8 h-8 bg-green-500/10 rounded-lg flex items-center justify-center group-hover:bg-green-500/20 transition-colors duration-300">
                              <span className="text-lg group-hover:scale-110 transition-transform duration-300">🍿</span>
                            </div>
                            <span className="font-medium text-foreground group-hover:text-green-600 transition-colors duration-300">Snacks</span>
                          </button>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </nav>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      
      <AnimatePresence>
        {selectedCategory && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCategoryModal}
          >
            <motion.div
              className="bg-card p-6 rounded-lg max-w-5xl w-full mx-4 max-h-[500px] overflow-y-auto"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold capitalize">{selectedCategory}</h3>
                <Button variant="ghost" size="sm" onClick={closeCategoryModal}>×</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {menuItems[selectedCategory].map((item) => (
                  <Card key={item.id}>
                    <CardHeader>
                      <CardTitle>{item.name}</CardTitle>
                      <CardDescription>{item.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold mb-2">{item.price}</p>
                      <Button onClick={() => addToCart(item)}>Add to Cart</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;