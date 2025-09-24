import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";

const Hero = () => {
  return (
    <section className="hero-bg min-h-[90vh] flex items-center relative overflow-hidden">
      {/* Floating Tech Icons */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="floating-icon absolute top-20 left-10 w-16 h-16 bg-[hsl(var(--nodejs-bg))] rounded-xl flex items-center justify-center opacity-20">
          <span className="text-white font-bold text-sm">JS</span>
        </div>
        <div className="floating-icon absolute top-32 right-20 w-12 h-12 bg-[hsl(var(--react-bg))] rounded-lg flex items-center justify-center opacity-20">
          <span className="text-white font-bold text-xs">React</span>
        </div>
        <div className="floating-icon absolute bottom-40 left-20 w-14 h-14 bg-[hsl(var(--bootstrap-bg))] rounded-xl flex items-center justify-center opacity-20">
          <span className="text-white font-bold text-xs">CSS</span>
        </div>
        <div className="floating-icon absolute bottom-20 right-16 w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center opacity-30">
          <span className="text-primary font-bold text-sm">HTML</span>
        </div>
        <div className="floating-icon absolute top-1/2 left-1/4 w-10 h-10 bg-[hsl(var(--javascript-bg))] rounded-lg flex items-center justify-center opacity-15">
          <span className="text-white font-bold text-xs">+</span>
        </div>
        <div className="floating-icon absolute top-1/3 right-1/3 w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center opacity-25">
          <span className="text-primary font-bold text-xs">Code</span>
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
            Master Web Development
            <span className="block text-primary">With Expert Guidance</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Join thousands of students learning cutting-edge web technologies through hands-on projects and industry-focused curriculum
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link to="/courses">
              <Button size="lg" className="text-lg px-8 py-6 group">
                Explore Courses
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 group">
              <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">1000+</div>
              <div className="text-sm text-muted-foreground">Students</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-sm text-muted-foreground">Courses</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">20+</div>
              <div className="text-sm text-muted-foreground">Instructors</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;