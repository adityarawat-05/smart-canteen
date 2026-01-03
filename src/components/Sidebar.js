import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';

const Sidebar = ({ isOpen, onClose }) => {
  const sidebarVariants = {
    open: { x: 0 },
    closed: { x: '-100%' },
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 bg-card border-r shadow-lg">
        <div className="p-4">
          <nav>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="block p-2 rounded hover:bg-accent">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="block p-2 rounded hover:bg-accent">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="block p-2 rounded hover:bg-accent">
                  Contact
                </Link>
              </li>
              <li className="pt-4 border-t">
                <h3 className="font-semibold mb-2">Menu Categories</h3>
                <ul className="space-y-1 pl-4">
                  <li><button className="block p-1 rounded hover:bg-accent w-full text-left">Food</button></li>
                  <li><button className="block p-1 rounded hover:bg-accent w-full text-left">Drinks</button></li>
                  <li><button className="block p-1 rounded hover:bg-accent w-full text-left">Snacks</button></li>
                </ul>
              </li>
            </ul>
          </nav>
        </div>
      </aside>

      {/* Mobile Sidebar */}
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
              className="fixed inset-y-0 left-0 z-50 w-64 bg-card border-r shadow-lg md:hidden"
              initial="closed"
              animate="open"
              exit="closed"
              variants={sidebarVariants}
              transition={{ duration: 0.3 }}
            >
              <div className="p-4">
                <Button variant="ghost" size="icon" onClick={onClose} className="mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </Button>
                <nav>
                  <ul className="space-y-2">
                    <li>
                      <Link to="/" className="block p-2 rounded hover:bg-accent" onClick={onClose}>
                        Home
                      </Link>
                    </li>
                    <li>
                      <Link to="/about" className="block p-2 rounded hover:bg-accent" onClick={onClose}>
                        About
                      </Link>
                    </li>
                    <li>
                      <Link to="/contact" className="block p-2 rounded hover:bg-accent" onClick={onClose}>
                        Contact
                      </Link>
                    </li>
                    <li className="pt-4 border-t">
                      <h3 className="font-semibold mb-2">Menu Categories</h3>
                      <ul className="space-y-1 pl-4">
                        <li><button className="block p-1 rounded hover:bg-accent w-full text-left">Food</button></li>
                        <li><button className="block p-1 rounded hover:bg-accent w-full text-left">Drinks</button></li>
                        <li><button className="block p-1 rounded hover:bg-accent w-full text-left">Snacks</button></li>
                      </ul>
                    </li>
                  </ul>
                </nav>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;