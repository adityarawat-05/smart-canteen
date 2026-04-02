import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

const Contact = () => {
  const [messageSent, setMessageSent] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [message, setMessage] = useState('');

  const characterCount = message.length;
  const maxChars = 100;

  const handleSendMessage = () => {
    if (characterCount > 0 && characterCount <= maxChars) {
      setMessageSent(true);
      setShowMessageModal(false);
      setMessage('');
      setTimeout(() => setMessageSent(false), 3000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto"
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Contact Us</CardTitle>
          <CardDescription>Get in touch with the Smart Canteen team</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold">Address</h3>
            <p className="text-muted-foreground">123 MG Road, Bangalore, Karnataka 560001, India</p>
          </div>
          <div>
            <h3 className="font-semibold">Phone</h3>
            <p className="text-muted-foreground">+91 98765 43210</p>
          </div>
          <div>
            <h3 className="font-semibold">Email</h3>
            <p className="text-muted-foreground">info@smartcanteen.com</p>
          </div>
          <div>
            <h3 className="font-semibold">Hours</h3>
            <p className="text-muted-foreground">Monday - Friday: 7:00 AM - 8:00 PM<br />Saturday: 8:00 AM - 6:00 PM<br />Sunday: Closed</p>
          </div>
          <div className="pt-4">
            <Button onClick={() => setShowMessageModal(true)}>Send us a Message</Button>
            {messageSent && (
              <motion.p
                className="text-green-600 mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Thank you! Your message has been sent successfully.
              </motion.p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Message Modal */}
      <AnimatePresence>
        {showMessageModal && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowMessageModal(false)}
          >
            <motion.div
              className="bg-card p-6 rounded-lg max-w-md w-full mx-4"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">Send us a Message</h3>
                <Button variant="ghost" size="sm" onClick={() => setShowMessageModal(false)}>×</Button>
              </div>
              <div className="space-y-4">
                <textarea
                  className="w-full p-3 border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={6}
                  placeholder="Type your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={maxChars}
                />
                <div className="flex justify-between items-center text-sm text-muted-foreground">
                  <span>Character count: {characterCount}/{maxChars}</span>
                  {characterCount > maxChars && <span className="text-red-500">Too many characters!</span>}
                </div>
                <Button
                  onClick={handleSendMessage}
                  disabled={characterCount === 0 || characterCount > maxChars}
                  className="w-full"
                >
                  Send Message
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Contact;