import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const DeliveryPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Delivery Policy
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Learn about our digital course delivery process and access
              policies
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
                  Digital Course Delivery
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Smart Edu Network provides instant digital delivery of all
                    course content. Upon successful payment processing, you will
                    immediately gain access to your enrolled courses through our
                    online learning platform.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">Access Timeline</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Course access is provided according to the following
                    timeline:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>
                      <strong>Immediate Access:</strong> Most courses are
                      available instantly after payment
                    </li>
                    <li>
                      <strong>Email Confirmation:</strong> Access credentials
                      sent within 5 minutes
                    </li>
                    <li>
                      <strong>Technical Issues:</strong> Manual access granted
                      within 2 hours during business hours
                    </li>
                    <li>
                      <strong>Business Hours:</strong> Monday to Friday, 9 AM to
                      6 PM EST
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  Course Materials Included
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>Your course enrollment includes access to:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>
                      High-definition video lectures (streaming and
                      downloadable)
                    </li>
                    <li>
                      Course slides and presentation materials (PDF format)
                    </li>
                    <li>
                      Code examples and project files (downloadable ZIP
                      archives)
                    </li>
                    <li>Quizzes and interactive exercises</li>
                    <li>Community discussion forums</li>
                    <li>Progress tracking and completion certificates</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  System Requirements
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>To access our courses, you need:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>
                      Stable internet connection (minimum 5 Mbps recommended for
                      video streaming)
                    </li>
                    <li>
                      Modern web browser (Chrome, Firefox, Safari, or Edge)
                    </li>
                    <li>JavaScript enabled in your browser</li>
                    <li>Email account for notifications and support</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">Mobile Access</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Our platform is fully responsive and optimized for mobile
                    devices. You can access your courses on:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>
                      iOS devices (iPhone, iPad) - Safari browser recommended
                    </li>
                    <li>Android devices - Chrome browser recommended</li>
                    <li>
                      Tablets and mobile phones with screen size 5" or larger
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  Lifetime Access Policy
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Most of our courses include lifetime access, which means:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>No expiration date on course content</li>
                    <li>Access to future course updates and additions</li>
                    <li>Continued community forum participation</li>
                    <li>Re-download privileges for course materials</li>
                  </ul>
                  <p>
                    <em>
                      Note: Some specialized courses may have time-limited
                      access as specified in the course description.
                    </em>
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  Download Policies
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Course material downloads are subject to the following
                    policies:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>
                      Videos can be downloaded for offline viewing (where
                      available)
                    </li>
                    <li>Course materials are for personal use only</li>
                    <li>
                      Redistribution or sharing of downloaded content is
                      prohibited
                    </li>
                    <li>Download limits may apply to prevent abuse</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  Technical Support
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    If you experience any issues accessing your courses, our
                    technical support team is available to help:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>24/7 automated troubleshooting guides</li>
                    <li>Email support with response within 24 hours</li>
                    <li>Live chat support during business hours</li>
                    <li>Video tutorials for common access issues</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  Access Issues Resolution
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>If you cannot access your course content after payment:</p>
                  <ol className="list-decimal list-inside space-y-2">
                    <li>
                      Check your email for access credentials and confirmation
                    </li>
                    <li>
                      Verify your internet connection and browser compatibility
                    </li>
                    <li>Clear your browser cache and cookies</li>
                    <li>Try accessing from a different device or browser</li>
                    <li>
                      Contact our support team with your order confirmation
                    </li>
                  </ol>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">Content Updates</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    We regularly update our courses to keep content current and
                    relevant. When updates are available:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>
                      Existing students receive automatic access to updates
                    </li>
                    <li>
                      Email notifications are sent for major content additions
                    </li>
                    <li>Course progress is preserved during updates</li>
                    <li>New materials appear in your course dashboard</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  Contact Information
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    For questions about course delivery or access issues,
                    contact us at:
                  </p>
                  <ul className="list-none space-y-2">
                    <li>Email: support@smartedunetwork.com</li>
                    <li>Phone: +1 (555) 123-4567</li>
                    <li>
                      Live Chat: Available on our website during business hours
                    </li>
                    <li>Help Center: help.smartedunetwork.com</li>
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

export default DeliveryPolicy;
