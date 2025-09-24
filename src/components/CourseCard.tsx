import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, Users, Play } from "lucide-react";
import { Link } from "react-router-dom";

interface CourseCardProps {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  students: number;
  rating: number;
  price: string;
  image: string;
  category: string;
  level: string;
  technologies: string[];
}

const CourseCard = ({ 
  id, 
  title, 
  description, 
  instructor, 
  duration, 
  students, 
  rating, 
  price, 
  image, 
  category, 
  level, 
  technologies 
}: CourseCardProps) => {
  const getTechBadgeClass = (tech: string) => {
    const techLower = tech.toLowerCase();
    if (techLower.includes('node') || techLower.includes('javascript')) return 'tech-badge-nodejs';
    if (techLower.includes('react')) return 'tech-badge-react';
    if (techLower.includes('bootstrap') || techLower.includes('css')) return 'tech-badge-bootstrap';
    return 'tech-badge-javascript';
  };

  return (
    <div className="course-card p-6 group">
      {/* Course Image */}
      <div className="relative mb-4 overflow-hidden rounded-lg">
        <img 
          src={image} 
          alt={title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Button size="sm" variant="secondary" className="opacity-90">
            <Play className="h-4 w-4 mr-2" />
            Preview
          </Button>
        </div>
        <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
          {category}
        </Badge>
      </div>

      {/* Course Info */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-xs">
            {level}
          </Badge>
          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
            <Star className="h-4 w-4 fill-primary text-primary" />
            <span className="font-medium">{rating}</span>
          </div>
        </div>

        <h3 className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors">
          {title}
        </h3>

        <p className="text-muted-foreground text-sm line-clamp-2">
          {description}
        </p>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>by {instructor}</span>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{duration}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{students}</span>
            </div>
          </div>
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <Badge 
              key={index} 
              className={`text-xs ${getTechBadgeClass(tech)}`}
            >
              {tech}
            </Badge>
          ))}
        </div>

        {/* Price and Action */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="space-y-1">
            <div className="text-2xl font-bold text-primary">{price}</div>
          </div>
          <Link to={`/course/${id}`}>
            <Button className="group-hover:bg-primary/90 transition-colors">
              Enroll Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;