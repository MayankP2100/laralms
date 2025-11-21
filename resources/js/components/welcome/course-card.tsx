import { Button } from '@/components/ui/button';
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Course } from '@/pages/welcome';
import { Link } from '@inertiajs/react';

function CourseCard(course: Course) {
    return (
        <Card key={course.id}>
            <CardHeader>
                <CardTitle className="text-xl font-semibold text-accent-foreground">
                    {course.title}
                </CardTitle>
                <CardDescription>{course.instructor}</CardDescription>
                <CardAction>
                    <Button asChild>
                        <Link href="#">Enroll</Link>
                    </Button>
                </CardAction>
            </CardHeader>
            <CardContent>{course.description}</CardContent>
            <CardFooter className="text-sm text-muted-foreground">
                Duration: {course.duration}
            </CardFooter>
        </Card>
    );
}

export default CourseCard;
