import { useState } from "react";
import Navigation from "@/components/Navigation";
import CourseCard from "@/components/CourseCard";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Grid, List } from "lucide-react";

const Courses = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const courses = [
    {
      id: "1",
      title: "Complete Web Development Bootcamp",
      description: "Master HTML, CSS, JavaScript, React, Node.js, and more in this comprehensive web development course designed for beginners.",
      instructor: "John Smith",
      duration: "12 weeks",
      students: 2850,
      rating: 4.9,
      price: "$199",
      image: "/placeholder.svg",
      category: "Web Development",
      level: "Beginner",
      technologies: ["HTML", "CSS", "JavaScript", "React"]
    },
    {
      id: "2",
      title: "Advanced React Development",
      description: "Deep dive into React ecosystem with Redux, Context API, Hooks, and modern development patterns for experienced developers.",
      instructor: "Sarah Johnson",
      duration: "8 weeks",
      students: 1920,
      rating: 4.8,
      price: "$149",
      image: "/placeholder.svg",
      category: "Frontend",
      level: "Advanced",
      technologies: ["React", "Redux", "TypeScript"]
    },
    {
      id: "3",
      title: "Node.js Backend Development",
      description: "Build scalable backend applications with Node.js, Express, MongoDB, and modern deployment practices.",
      instructor: "Mike Davis",
      duration: "10 weeks",
      students: 1680,
      rating: 4.7,
      price: "$179",
      image: "/placeholder.svg",
      category: "Backend",
      level: "Intermediate",
      technologies: ["Node.js", "Express", "MongoDB"]
    },
    {
      id: "4",
      title: "JavaScript Fundamentals",
      description: "Learn the core concepts of JavaScript programming from variables to advanced functions and object-oriented programming.",
      instructor: "Emily Chen",
      duration: "6 weeks",
      students: 3200,
      rating: 4.9,
      price: "$99",
      image: "/placeholder.svg",
      category: "JavaScript",
      level: "Beginner",
      technologies: ["JavaScript", "ES6+", "DOM"]
    },
    {
      id: "5",
      title: "Full Stack MERN Development",
      description: "Build complete web applications using MongoDB, Express.js, React, and Node.js with deployment strategies.",
      instructor: "David Wilson",
      duration: "16 weeks",
      students: 1240,
      rating: 4.8,
      price: "$299",
      image: "/placeholder.svg",
      category: "Full Stack",
      level: "Advanced",
      technologies: ["MongoDB", "Express", "React", "Node.js"]
    },
    {
      id: "6",
      title: "CSS & Bootstrap Mastery",
      description: "Master modern CSS techniques, Flexbox, Grid, and Bootstrap framework for responsive web design.",
      instructor: "Lisa Anderson",
      duration: "8 weeks",
      students: 2100,
      rating: 4.6,
      price: "$129",
      image: "/placeholder.svg",
      category: "CSS",
      level: "Intermediate",
      technologies: ["CSS", "Bootstrap", "Sass", "Flexbox"]
    }
  ];

  const categories = ["all", "Web Development", "Frontend", "Backend", "JavaScript", "Full Stack", "CSS"];
  const levels = ["all", "Beginner", "Intermediate", "Advanced"];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || course.category === selectedCategory;
    const matchesLevel = selectedLevel === "all" || course.level === selectedLevel;
    
    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">All Courses</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our comprehensive collection of web development courses designed to take your skills to the next level
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b bg-background sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-4 flex-1">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Category Filter */}
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category === "all" ? "All Categories" : category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Level Filter */}
              <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  {levels.map(level => (
                    <SelectItem key={level} value={level}>
                      {level === "all" ? "All Levels" : level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* View Mode & Results */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                {filteredCourses.length} courses found
              </span>
              <div className="flex items-center bg-muted rounded-lg p-1">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="p-2"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="p-2"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {(selectedCategory !== "all" || selectedLevel !== "all" || searchQuery) && (
            <div className="flex items-center gap-2 mt-4 flex-wrap">
              <span className="text-sm text-muted-foreground">Active filters:</span>
              {searchQuery && (
                <Badge variant="secondary" className="gap-2">
                  Search: "{searchQuery}"
                  <button onClick={() => setSearchQuery("")} className="hover:text-destructive">
                    ×
                  </button>
                </Badge>
              )}
              {selectedCategory !== "all" && (
                <Badge variant="secondary" className="gap-2">
                  Category: {selectedCategory}
                  <button onClick={() => setSelectedCategory("all")} className="hover:text-destructive">
                    ×
                  </button>
                </Badge>
              )}
              {selectedLevel !== "all" && (
                <Badge variant="secondary" className="gap-2">
                  Level: {selectedLevel}
                  <button onClick={() => setSelectedLevel("all")} className="hover:text-destructive">
                    ×
                  </button>
                </Badge>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                  setSelectedLevel("all");
                }}
                className="text-xs"
              >
                Clear all
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {filteredCourses.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-semibold mb-2">No courses found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search criteria or browse all courses
              </p>
              <Button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                  setSelectedLevel("all");
                }}
              >
                View All Courses
              </Button>
            </div>
          ) : (
            <div className={`grid gap-8 ${
              viewMode === "grid" 
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
                : "grid-cols-1 max-w-4xl mx-auto"
            }`}>
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} {...course} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Courses;