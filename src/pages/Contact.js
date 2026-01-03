import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

const Contact = () => {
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
            <p className="text-muted-foreground">123 Campus Drive, University City, ST 12345</p>
          </div>
          <div>
            <h3 className="font-semibold">Phone</h3>
            <p className="text-muted-foreground">(555) 123-4567</p>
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
            <Button>Send us a Message</Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default Contact;