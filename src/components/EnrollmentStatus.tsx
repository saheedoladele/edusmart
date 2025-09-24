import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Award, Download } from "lucide-react";
import { Link } from "react-router-dom";

const EnrollmentStatus = () => {
  const [enrollments, setEnrollments] = useState<unknown[]>([]);

  useEffect(() => {
    const storedEnrollments = JSON.parse(localStorage.getItem('courseEnrollments') || '[]');
    setEnrollments(storedEnrollments);
  }, []);

  if (enrollments.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-8">
          <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No Courses Yet</h3>
          <p className="text-muted-foreground mb-4">
            You haven't enrolled in any courses yet. Browse our collection to get started!
          </p>
          <Link to="/courses">
            <Button>Browse Courses</Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">My Enrollments</h2>
      <div className="grid gap-4">
        {enrollments.map((enrollment, index) => (
          <Card key={index}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  {enrollment?.courseTitle}
                </CardTitle>
                <Badge className="bg-green-100 text-green-700">
                  {enrollment.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">
                    Enrolled on: {new Date(enrollment.enrollmentDate).toLocaleDateString()}
                  </p>
                  <p className="text-sm">
                    Payment: {enrollment.paymentAmount}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link to={`/course/${enrollment.courseId}`}>
                    <Button variant="outline" size="sm">
                      Continue Learning
                    </Button>
                  </Link>
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default EnrollmentStatus;