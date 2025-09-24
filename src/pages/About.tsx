import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { 
  Users, 
  Target, 
  Award, 
  Heart, 
  BookOpen, 
  Code, 
  Lightbulb, 
  Globe,
  Linkedin,
  Twitter,
  Github
} from "lucide-react";

const About = () => {
  const team = [
    {
      name: "John Smith",
      role: "Founder & Lead Instructor",
      image: "/placeholder.svg",
      bio: "10+ years in web development, former Google engineer",
      specialties: ["JavaScript", "React", "Node.js"],
      social: {
        linkedin: "#",
        twitter: "#",
        github: "#"
      }
    },
    {
      name: "Sarah Johnson",
      role: "Frontend Specialist",
      image: "/placeholder.svg",
      bio: "React expert and UI/UX enthusiast with 8 years experience",
      specialties: ["React", "TypeScript", "UI/UX"],
      social: {
        linkedin: "#",
        twitter: "#",
        github: "#"
      }
    },
    {
      name: "Mike Davis",
      role: "Backend Developer",
      image: "/placeholder.svg",
      bio: "Backend architecture specialist and database expert",
      specialties: ["Node.js", "MongoDB", "AWS"],
      social: {
        linkedin: "#",
        twitter: "#",
        github: "#"
      }
    },
    {
      name: "Emily Chen",
      role: "JavaScript Instructor",
      image: "/placeholder.svg",
      bio: "Passionate about teaching JavaScript fundamentals",
      specialties: ["JavaScript", "ES6+", "Webpack"],
      social: {
        linkedin: "#",
        twitter: "#",
        github: "#"
      }
    }
  ];

  const values = [
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Quality Education",
      description: "We believe in providing the highest quality educational content that's both comprehensive and practical."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Community First",
      description: "Building a supportive community where students can learn, grow, and help each other succeed."
    },
    {
      icon: <Code className="h-8 w-8" />,
      title: "Hands-on Learning",
      description: "Learning by doing - every concept is backed by practical projects and real-world applications."
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Accessible to All",
      description: "Making quality web development education accessible to learners around the world."
    }
  ];

  const stats = [
    { number: "5000+", label: "Students Taught" },
    { number: "95%", label: "Job Placement Rate" },
    { number: "4.8/5", label: "Average Rating" },
    { number: "50+", label: "Courses Created" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About Smart Edu Network
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              We're passionate about empowering the next generation of web developers through 
              comprehensive, hands-on education and a supportive learning community.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                To bridge the gap between traditional education and industry demands by providing 
                practical, up-to-date web development skills that students can immediately apply 
                in their careers.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We believe that everyone deserves access to quality education that can transform 
                their career prospects, regardless of their background or current skill level.
              </p>
              <div className="flex items-center gap-4">
                <Target className="h-12 w-12 text-primary" />
                <div>
                  <h3 className="font-semibold text-lg">Goal-Oriented Learning</h3>
                  <p className="text-muted-foreground">Every course is designed with clear career outcomes in mind</p>
                </div>
              </div>
            </div>
            <div className="bg-primary/5 rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at Smart Edu Network
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="text-primary">{value.icon}</div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Industry experts and passionate educators dedicated to your success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center overflow-hidden group hover:shadow-lg transition-shadow">
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground mb-4">{member.bio}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-4 justify-center">
                    {member.specialties.map((specialty, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex justify-center space-x-3">
                    <Button variant="ghost" size="sm" className="p-2">
                      <Linkedin className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="p-2">
                      <Twitter className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="p-2">
                      <Github className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join our community of learners and take the first step towards mastering web development
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/courses">
                <Button size="lg" className="text-lg px-8 py-6">
                  Explore Courses
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                  Get in Touch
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

export default About;