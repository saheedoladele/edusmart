import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PaymentModal from "@/components/PaymentModal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Star,
  Clock,
  Users,
  Play,
  CheckCircle,
  Globe,
  Award,
  ArrowLeft,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const CourseDetail = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);

  // Check if user is already enrolled
  useEffect(() => {
    const enrollments = JSON.parse(
      localStorage.getItem("courseEnrollments") || "[]"
    );
    const isAlreadyEnrolled = enrollments.some(
      (enrollment: any) => enrollment.courseId === id
    );
    setIsEnrolled(isAlreadyEnrolled);
  }, [id]);

  // Mock course data - in real app, fetch by ID
  const course = {
    id: id || "1",
    title: "Complete Web Development Bootcamp",
    description:
      "Master HTML, CSS, JavaScript, React, Node.js, and more in this comprehensive web development course designed for beginners and intermediate developers.",
    longDescription:
      "This comprehensive bootcamp will take you from a complete beginner to a job-ready web developer. You'll learn modern web technologies including HTML5, CSS3, JavaScript ES6+, React, Node.js, Express, MongoDB, and more. The course includes hands-on projects, coding challenges, and real-world applications that you can add to your portfolio.",
    instructor: "John Smith",
    instructorBio:
      "Senior Full Stack Developer with 8+ years of experience at top tech companies. Has taught over 50,000 students worldwide.",
    instructorImage: "/placeholder.svg",
    duration: "12 weeks",
    students: 2850,
    rating: 4.9,
    reviewCount: 1245,
    price: "$199",
    originalPrice: "$299",
    image: "/placeholder.svg",
    category: "Web Development",
    level: "Beginner",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
    features: [
      "24/7 support and mentorship",
      "Lifetime access to course materials",
      "Certificate of completion",
      "30-day money-back guarantee",
      "Access to exclusive community",
      "Real-world projects",
    ],
    curriculum: [
      {
        title: "HTML & CSS Fundamentals",
        duration: "2 weeks",
        lessons: [
          "HTML5 Structure and Semantics",
          "CSS3 Styling and Layout",
          "Responsive Design with Flexbox",
          "CSS Grid and Modern Layouts",
        ],
      },
      {
        title: "JavaScript Essentials",
        duration: "3 weeks",
        lessons: [
          "JavaScript Fundamentals",
          "DOM Manipulation",
          "Asynchronous JavaScript",
          "ES6+ Features",
        ],
      },
      {
        title: "React Development",
        duration: "4 weeks",
        lessons: [
          "React Components and JSX",
          "State Management and Hooks",
          "React Router and Navigation",
          "Building Real-world Applications",
        ],
      },
      {
        title: "Backend Development",
        duration: "3 weeks",
        lessons: [
          "Node.js and Express Setup",
          "Database Design with MongoDB",
          "RESTful APIs",
          "Authentication and Security",
        ],
      },
    ],
  };

  const handleEnrollNow = () => {
    if (isEnrolled) {
      toast({
        title: "Already Enrolled",
        description: "You already have access to this course!",
      });
      return;
    }
    setIsPaymentModalOpen(true);
  };

  const handlePaymentSuccess = () => {
    setIsEnrolled(true);
    toast({
      title: "Welcome to the course!",
      description: "You can now access all course materials.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Back Button */}
      <div className="container mx-auto px-4 pt-6">
        <Link to="/courses">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Courses
          </Button>
        </Link>
      </div>

      {/* Hero Section */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Content */}
            <div className="lg:col-span-2">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <Badge className="bg-primary text-primary-foreground">
                      {course.category}
                    </Badge>
                    <Badge variant="outline">{course.level}</Badge>
                  </div>
                  <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
                  <p className="text-xl text-muted-foreground mb-6">
                    {course.longDescription}
                  </p>
                </div>

                {/* Course Stats */}
                <div className="flex flex-wrap items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 fill-primary text-primary" />
                    <span className="font-semibold">{course.rating}</span>
                    <span className="text-muted-foreground">
                      ({course.reviewCount} reviews)
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-muted-foreground" />
                    <span>{course.students} students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-5 w-5 text-muted-foreground" />
                    <span>English</span>
                  </div>
                </div>

                {/* Instructor */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <img
                        src={course.instructorImage}
                        alt={course.instructor}
                        className="w-12 h-12 rounded-full"
                      />
                      <div>
                        <div className="font-semibold">{course.instructor}</div>
                        <div className="text-sm text-muted-foreground">
                          Instructor
                        </div>
                      </div>
                    </CardTitle>
                    <CardDescription>{course.instructorBio}</CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>

            {/* Right Sidebar - Course Preview */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardContent className="p-0">
                  <div className="relative">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-t-lg">
                      <Button size="lg" variant="secondary">
                        <Play className="h-5 w-5 mr-2" />
                        Preview Course
                      </Button>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl font-bold text-primary">
                        {course.price}
                      </span>
                      <span className="text-lg text-muted-foreground line-through">
                        {course.originalPrice}
                      </span>
                      <Badge variant="destructive">33% OFF</Badge>
                    </div>

                    {isEnrolled && (
                      <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-center gap-2 text-green-700">
                          <CheckCircle className="h-5 w-5" />
                          <span className="font-medium">
                            You're enrolled in this course!
                          </span>
                        </div>
                        <p className="text-sm text-green-600 mt-1">
                          You have lifetime access to all course materials.
                        </p>
                      </div>
                    )}

                    <Button
                      onClick={handleEnrollNow}
                      className="w-full text-lg py-6"
                      size="lg"
                    >
                      {isEnrolled ? "Access Course" : "Enroll Now"}
                    </Button>

                    <div className="text-center text-sm text-muted-foreground">
                      30-day money-back guarantee
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-semibold">This course includes:</h4>
                      <ul className="space-y-2">
                        {course.features.map((feature, index) => (
                          <li
                            key={index}
                            className="flex items-center gap-2 text-sm"
                          >
                            <CheckCircle className="h-4 w-4 text-primary" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content Tabs */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <Tabs defaultValue="curriculum" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                <TabsTrigger value="instructor">Instructor</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="curriculum" className="mt-6">
                <div className="space-y-4">
                  {course.curriculum.map((section, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          <span>
                            Section {index + 1}: {section.title}
                          </span>
                          <Badge variant="outline">{section.duration}</Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {section.lessons.map((lesson, lessonIndex) => (
                            <li
                              key={lessonIndex}
                              className="flex items-center gap-2"
                            >
                              <Play className="h-4 w-4 text-muted-foreground" />
                              <span>{lesson}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="instructor" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-4">
                      <img
                        src={course.instructorImage}
                        alt={course.instructor}
                        className="w-16 h-16 rounded-full"
                      />
                      <div>
                        <div className="text-xl font-semibold">
                          {course.instructor}
                        </div>
                        <div className="text-muted-foreground">
                          Senior Full Stack Developer
                        </div>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p>{course.instructorBio}</p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary">
                            50K+
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Students
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary">
                            4.9
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Rating
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary">
                            25+
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Courses
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary">
                            8+
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Years Exp
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="mt-6">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl font-bold">{course.rating}</div>
                    <div>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className="h-5 w-5 fill-primary text-primary"
                          />
                        ))}
                      </div>
                      <div className="text-muted-foreground">
                        {course.reviewCount} reviews
                      </div>
                    </div>
                  </div>

                  {/* Mock reviews */}
                  <div className="space-y-4">
                    {[1, 2, 3].map((review) => (
                      <Card key={review}>
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-4">
                            <img
                              src="/placeholder.svg"
                              alt="Reviewer"
                              className="w-10 h-10 rounded-full"
                            />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="font-semibold">
                                  Student {review}
                                </span>
                                <div className="flex items-center gap-1">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                      key={star}
                                      className="h-4 w-4 fill-primary text-primary"
                                    />
                                  ))}
                                </div>
                              </div>
                              <p className="text-muted-foreground">
                                Excellent course! The instructor explains
                                everything clearly and the projects are very
                                practical.
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        courseTitle={course.title}
        coursePrice={course.price}
        originalPrice={course.originalPrice}
        onPaymentSuccess={handlePaymentSuccess}
      />

      <Footer />
    </div>
  );
};

export default CourseDetail;
