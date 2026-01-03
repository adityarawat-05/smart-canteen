import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      className="bg-muted text-muted-foreground p-4 mt-auto"
      initial={{ y: 50 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto text-center">
        <p>&copy; 2026 Smart Canteen. All rights reserved.</p>
        <div className="mt-2 space-x-4">
          <button className="hover:underline">Privacy Policy</button>
          <button className="hover:underline">Terms of Service</button>
          <button className="hover:underline">Contact</button>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;