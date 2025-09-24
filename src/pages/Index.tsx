import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import CourseCard from "@/components/CourseCard";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Users, Award, TrendingUp } from "lucide-react";

const Index = () => {
  const featuredCourses = [
    {
      id: "1",
      title: "Complete Web Development Bootcamp",
      description:
        "Master HTML, CSS, JavaScript, React, Node.js, and more in this comprehensive web development course.",
      instructor: "John Smith",
      duration: "12 weeks",
      students: 2850,
      rating: 4.9,
      price: "$199",
      image: "/placeholder.svg",
      category: "Web Development",
      level: "Beginner",
      technologies: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      id: "2",
      title: "Advanced React Development",
      description:
        "Deep dive into React ecosystem with Redux, Context API, Hooks, and modern development patterns.",
      instructor: "Sarah Johnson",
      duration: "8 weeks",
      students: 1920,
      rating: 4.8,
      price: "$149",
      image: "/placeholder.svg",
      category: "Frontend",
      level: "Advanced",
      technologies: ["React", "Redux", "TypeScript"],
    },
    {
      id: "3",
      title: "Node.js Backend Development",
      description:
        "Build scalable backend applications with Node.js, Express, MongoDB, and modern deployment practices.",
      instructor: "Mike Davis",
      duration: "10 weeks",
      students: 1680,
      rating: 4.7,
      price: "$179",
      image: "/placeholder.svg",
      category: "Backend",
      level: "Intermediate",
      technologies: ["Node.js", "Express", "MongoDB"],
    },
  ];

  const categories = [
    { name: "Web Development", courses: 25, icon: "💻" },
    { name: "JavaScript", courses: 18, icon: "⚡" },
    { name: "React", courses: 12, icon: "⚛️" },
    { name: "Node.js", courses: 15, icon: "🟢" },
    { name: "CSS/Bootstrap", courses: 20, icon: "🎨" },
    { name: "Full Stack", courses: 8, icon: "🚀" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />

      {/* Course Categories */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Explore Course Categories
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose from our wide range of programming courses designed for all
              skill levels
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={`/courses?category=${category.name
                  .toLowerCase()
                  .replace(/[^a-z0-9]/g, "-")}`}
                className="group"
              >
                <div className="course-card p-6 text-center hover:border-primary/50">
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {category.courses} courses
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Featured Courses
              </h2>
              <p className="text-xl text-muted-foreground">
                Our most popular and highly-rated courses
              </p>
            </div>
            <Link to="/courses">
              <Button variant="outline" className="group">
                View All Courses
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} {...course} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Smart Edu Network?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're committed to providing the best learning experience with
              industry-relevant curriculum and expert guidance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Expert-Led Courses</h3>
              <p className="text-muted-foreground">
                Learn from industry professionals with years of real-world
                experience
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Community Support</h3>
              <p className="text-muted-foreground">
                Join a vibrant community of learners and get help when you need
                it
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Certificates</h3>
              <p className="text-muted-foreground">
                Earn industry-recognized certificates upon course completion
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Career Growth</h3>
              <p className="text-muted-foreground">
                95% of our graduates land jobs or advance their careers within 6
                months
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-primary/5 rounded-2xl p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Learning Journey?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of students who have transformed their careers
              through our comprehensive web development courses
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/courses">
                <Button size="lg" className="text-lg px-8 py-6">
                  Browse Courses
                </Button>
              </Link>
              <Link to="/signup">
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 py-6"
                >
                  Create Free Account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
