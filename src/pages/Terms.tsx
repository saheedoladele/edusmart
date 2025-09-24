import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Terms & Conditions
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Please read these terms carefully before using our services
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  Acceptance of Terms
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    By accessing and using Smart Edu Network's platform, you
                    agree to be bound by these Terms and Conditions. If you do
                    not agree to these terms, please do not use our services.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  Account Registration
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>To access our courses, you must:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>
                      Provide accurate and complete registration information
                    </li>
                    <li>Maintain the security of your account credentials</li>
                    <li>Be at least 13 years old or have parental consent</li>
                    <li>
                      Use the platform for lawful educational purposes only
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  Course Enrollment and Access
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Upon successful enrollment and payment, you will receive
                    access to course materials. Course access includes:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Video lectures and educational content</li>
                    <li>Downloadable resources and materials</li>
                    <li>Community forums and peer interaction</li>
                    <li>Progress tracking and certificates</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  Payment and Refunds
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Course payments are processed securely through our payment
                    partners. Our refund policy includes:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>30-day money-back guarantee for most courses</li>
                    <li>Refunds processed within 7-10 business days</li>
                    <li>Certain courses may have different refund terms</li>
                    <li>
                      Refunds may be denied for excessive usage or policy
                      violations
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  Intellectual Property
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    All course content, including videos, text, images, and
                    software, is protected by copyright and other intellectual
                    property laws. You agree to:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Not reproduce or distribute course content</li>
                    <li>
                      Use materials solely for personal educational purposes
                    </li>
                    <li>Not share account credentials or course access</li>
                    <li>
                      Respect instructor and platform intellectual property
                      rights
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">User Conduct</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Users are expected to maintain respectful and professional
                    conduct. Prohibited activities include:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>
                      Harassment or inappropriate behavior toward other users
                    </li>
                    <li>Posting spam, offensive, or illegal content</li>
                    <li>Attempting to hack or disrupt platform services</li>
                    <li>Violating any applicable laws or regulations</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  Platform Availability
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    While we strive to maintain 24/7 platform availability, we
                    cannot guarantee uninterrupted service. We reserve the right
                    to:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Perform scheduled maintenance and updates</li>
                    <li>Temporarily suspend services for technical issues</li>
                    <li>Modify or discontinue features with notice</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  Limitation of Liability
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Smart Edu Network's liability is limited to the amount paid
                    for courses. We are not liable for indirect, incidental, or
                    consequential damages arising from platform use.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">Termination</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    We may terminate or suspend accounts for violations of these
                    terms. Users may also cancel their accounts at any time
                    through account settings.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  Changes to Terms
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    We reserve the right to update these Terms and Conditions.
                    Users will be notified of significant changes via email or
                    platform notifications.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  Contact Information
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    For questions about these Terms and Conditions, please
                    contact us at:
                  </p>
                  <ul className="list-none space-y-2">
                    <li>Email: legal@smartedunetwork.com</li>
                    <li>Phone: +1 (555) 123-4567</li>
                    <li>Address: 123 Education St, Learning City, LC 12345</li>
                  </ul>
                </div>
              </div>

              <div className="text-sm text-muted-foreground pt-8 border-t">
                <p>Last updated: {new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Terms;
