import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
 
 
  return (
    <div className="relative min-h-screen">
      
      <div
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: `url('/images/background.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          backgroundRepeat: 'no-repeat'
        }}
      />

      
      <div className="fixed inset-0 z-10 bg-white/85 dark:bg-gray-900/85"></div>

      
      <div className="relative z-20 min-h-screen bg-background/0 text-foreground flex flex-col">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <div className="flex flex-1">
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          <motion.main
            className="flex-1 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {children}
          </motion.main>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Layout;