import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const TermsOfService = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto"
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Terms of Service</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-3">1. Acceptance of Terms</h3>
            <p className="text-muted-foreground leading-relaxed">
              By accessing and using Smart Canteen, you accept and agree to be bound by the terms and provision
              of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">2. Use License</h3>
            <p className="text-muted-foreground leading-relaxed">
              Permission is granted to temporarily access the materials (information or software) on Smart Canteen's
              website for personal, non-commercial transitory viewing only. This is the grant of a license, not a
              transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc list-inside text-muted-foreground mt-2 space-y-1">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or for any public display</li>
              <li>Attempt to decompile or reverse engineer any software contained on our website</li>
              <li>Remove any copyright or other proprietary notations from the materials</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">3. Service Description</h3>
            <p className="text-muted-foreground leading-relaxed">
              Smart Canteen provides an online ordering platform for food and beverages. We reserve the right to
              modify, suspend, or discontinue any service at any time without notice. We are not responsible for
              any delays or failures in service delivery due to circumstances beyond our control.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">4. User Accounts</h3>
            <p className="text-muted-foreground leading-relaxed">
              When you create an account with us, you must provide information that is accurate, complete, and
              current at all times. You are responsible for safeguarding the password and for all activities that
              occur under your account. You agree not to disclose your password to any third party.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">5. Orders and Payments</h3>
            <p className="text-muted-foreground leading-relaxed">
              All orders are subject to acceptance and availability. Prices are subject to change without notice.
              Payment must be made at the time of ordering. We reserve the right to refuse or cancel any order
              for any reason, including but not limited to product availability, errors in product information,
              or payment issues.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">6. Refund Policy</h3>
            <p className="text-muted-foreground leading-relaxed">
              Refunds will be processed within 3-5 business days after approval. Refunds are only applicable for
              orders that have not been prepared or picked up. Once food preparation has begun, refunds may not
              be available. Refund eligibility is determined at our discretion.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">7. Prohibited Uses</h3>
            <p className="text-muted-foreground leading-relaxed">
              You may not use our service:
            </p>
            <ul className="list-disc list-inside text-muted-foreground mt-2 space-y-1">
              <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
              <li>To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
              <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
              <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
              <li>To submit false or misleading information</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">8. Limitation of Liability</h3>
            <p className="text-muted-foreground leading-relaxed">
              In no event shall Smart Canteen or its suppliers be liable for any damages (including, without limitation,
              damages for loss of data or profit, or due to business interruption) arising out of the use or inability
              to use the materials on our website, even if Smart Canteen or a Smart Canteen authorized representative
              has been notified orally or in writing of the possibility of such damage.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">9. Termination</h3>
            <p className="text-muted-foreground leading-relaxed">
              We may terminate or suspend your account and bar access to the service immediately, without prior
              notice or liability, under our sole discretion, for any reason whatsoever and without limitation,
              including but not limited to a breach of the Terms.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">10. Governing Law</h3>
            <p className="text-muted-foreground leading-relaxed">
              These Terms shall be interpreted and governed by the laws of India, without regard to its conflict
              of law provisions. Our failure to enforce any right or provision of these Terms will not be considered
              a waiver of those rights.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">11. Changes to Terms</h3>
            <p className="text-muted-foreground leading-relaxed">
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a
              revision is material, we will provide at least 30 days notice prior to any new terms taking effect.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">12. Contact Information</h3>
            <p className="text-muted-foreground leading-relaxed">
              If you have any questions about these Terms of Service, please contact us through our Contact page
              or email us at legal@smartcanteen.com.
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default TermsOfService;