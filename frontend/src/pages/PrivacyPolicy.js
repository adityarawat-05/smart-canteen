import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const PrivacyPolicy = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto"
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Privacy Policy</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-3">1. Information We Collect</h3>
            <p className="text-muted-foreground leading-relaxed">
              We collect information you provide directly to us, such as when you create an account, place an order,
              or contact us for support. This may include your name, email address, phone number, payment information,
              and order history.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">2. How We Use Your Information</h3>
            <p className="text-muted-foreground leading-relaxed">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside text-muted-foreground mt-2 space-y-1">
              <li>Process and fulfill your orders</li>
              <li>Provide customer support</li>
              <li>Send you important updates about your orders</li>
              <li>Improve our services and develop new features</li>
              <li>Comply with legal obligations</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">3. Information Sharing</h3>
            <p className="text-muted-foreground leading-relaxed">
              We do not sell, trade, or otherwise transfer your personal information to third parties without your
              consent, except as described in this policy. We may share your information with trusted service
              providers who assist us in operating our website and conducting our business.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">4. Data Security</h3>
            <p className="text-muted-foreground leading-relaxed">
              We implement appropriate security measures to protect your personal information against unauthorized
              access, alteration, disclosure, or destruction. However, no method of transmission over the internet
              is 100% secure.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">5. Cookies and Tracking</h3>
            <p className="text-muted-foreground leading-relaxed">
              We use cookies and similar technologies to enhance your experience on our website, analyze usage
              patterns, and provide personalized content. You can control cookie settings through your browser.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">6. Your Rights</h3>
            <p className="text-muted-foreground leading-relaxed">
              You have the right to access, update, or delete your personal information. You may also opt out
              of marketing communications at any time. To exercise these rights, please contact us using the
              information provided on our Contact page.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">7. Changes to This Policy</h3>
            <p className="text-muted-foreground leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting
              the new policy on this page and updating the "Last updated" date.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">8. Contact Us</h3>
            <p className="text-muted-foreground leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us through our Contact page
              or email us at privacy@smartcanteen.com.
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default PrivacyPolicy;