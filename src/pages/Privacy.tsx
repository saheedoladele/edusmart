import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Learn how we collect, use, and protect your personal information
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    We collect information you provide directly to us, such as when you create an account, 
                    enroll in courses, make purchases, or contact us for support.
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Personal information (name, email address, phone number)</li>
                    <li>Payment information (processed securely through third-party providers)</li>
                    <li>Educational progress and course completion data</li>
                    <li>Communications and feedback you provide</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">How We Use Your Information</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>We use the information we collect to:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Provide and improve our educational services</li>
                    <li>Process payments and deliver course content</li>
                    <li>Send important updates about your courses and account</li>
                    <li>Respond to your inquiries and provide customer support</li>
                    <li>Analyze usage patterns to enhance user experience</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">Information Sharing</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    We do not sell, trade, or otherwise transfer your personal information to third parties 
                    without your consent, except as described in this policy:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Service providers who assist us in operating our platform</li>
                    <li>Legal requirements or to protect our rights and users</li>
                    <li>Business transfers (mergers, acquisitions, etc.)</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">Data Security</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    We implement appropriate technical and organizational measures to protect your 
                    personal information against unauthorized access, alteration, disclosure, or destruction.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">Your Rights</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>You have the right to:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Access and update your personal information</li>
                    <li>Request deletion of your data</li>
                    <li>Opt out of marketing communications</li>
                    <li>Export your data in a portable format</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">Cookies and Tracking</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    We use cookies and similar technologies to enhance your browsing experience, 
                    analyze site usage, and assist in our marketing efforts. You can control 
                    cookie settings through your browser preferences.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">Updates to This Policy</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    We may update this Privacy Policy from time to time. We will notify you of 
                    any significant changes by posting the new policy on our website and updating 
                    the effective date.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    If you have any questions about this Privacy Policy or our data practices, 
                    please contact us at:
                  </p>
                  <ul className="list-none space-y-2">
                    <li>Email: privacy@smartedunetwork.com</li>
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

export default Privacy;