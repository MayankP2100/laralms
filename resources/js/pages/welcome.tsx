import AppLogo from '@/components/app-logo';
import AppearanceToggleDropdown from '@/components/appearance-dropdown';
import { Button } from '@/components/ui/button';
import CourseCard from '@/components/welcome/course-card';
import DesktopNavbar from '@/components/welcome/desktop-navbar';
import Footer from '@/components/welcome/footer';
import MobileMenu from '@/components/welcome/mobile-menu';
import { useIsMobile } from '@/hooks/use-mobile';
import { login, register } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export interface Course {
    id: number;
    title: string;
    description: string;
    instructor: string;
    duration: string;
}
export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage<SharedData>().props;
    const courses: Course[] = [
        {
            id: 1,
            title: 'Introduction to Programming',
            description: 'Learn the basics of programming using Python.',
            instructor: 'John Doe',
            duration: '6 weeks',
        },
        {
            id: 2,
            title: 'Web Development Bootcamp',
            description:
                'Become a full-stack web developer with HTML, CSS, and JavaScript.',
            instructor: 'Jane Smith',
            duration: '8 weeks',
        },
        {
            id: 3,
            title: 'Data Science Fundamentals',
            description:
                'Explore data analysis, visualization, and machine learning techniques.',
            instructor: 'Alice Johnson',
            duration: '10 weeks',
        },
        {
            id: 4,
            title: 'Mobile App Development',
            description:
                'Build mobile applications for Android and iOS using React Native.',
            instructor: 'Bob Brown',
            duration: '12 weeks',
        },
        {
            id: 5,
            title: 'Cybersecurity Essentials',
            description:
                'Understand the principles of cybersecurity and how to protect systems.',
            instructor: 'Charlie Davis',
            duration: '8 weeks',
        },
        {
            id: 6,
            title: 'Cloud Computing with AWS',
            description:
                'Learn how to deploy and manage applications on Amazon Web Services.',
            instructor: 'Diana Evans',
            duration: '10 weeks',
        },
        {
            id: 7,
            title: 'Machine Learning Basics',
            description:
                'Get started with machine learning algorithms and their applications.',
            instructor: 'Frank Green',
            duration: '6 weeks',
        },
        {
            id: 8,
            title: 'DevOps Practices',
            description:
                'Discover DevOps methodologies and tools for efficient software delivery.',
            instructor: 'Grace Harris',
            duration: '8 weeks',
        },
        {
            id: 9,
            title: 'UI/UX Design Principles',
            description:
                'Learn the fundamentals of user interface and user experience design.',
            instructor: 'Henry Lee',
            duration: '6 weeks',
        },
        {
            id: 10,
            title: 'Blockchain Technology',
            description:
                'Understand the concepts of blockchain and its applications in various industries.',
            instructor: 'Ivy Martinez',
            duration: '10 weeks',
        },
        {
            id: 11,
            title: 'Artificial Intelligence Overview',
            description:
                'Explore the field of artificial intelligence and its real-world applications.',
            instructor: 'Jack Nelson',
            duration: '8 weeks',
        },
    ];
    const isMobile = useIsMobile();

    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>
            <div className="flex min-h-screen flex-col items-center">
                <header className="mb-6 w-full p-4 text-sm not-has-[nav]:hidden lg:max-w-6xl">
                    <nav className="flex items-center justify-between gap-4">
                        {/* Brand and Theme */}
                        <div className="flex items-center gap-4">
                            <AppLogo />
                            <AppearanceToggleDropdown />
                        </div>
                        {auth.user ? (
                            // Desktop Navbar
                            <>
                                {isMobile ? (
                                    <MobileMenu user={auth.user} />
                                ) : (
                                    <DesktopNavbar user={auth.user} />
                                )}
                            </>
                        ) : (
                            // Login/Register Links
                            <div className="space-x-4">
                                <Button variant="secondary" asChild>
                                    <Link href={login()}>Log in</Link>
                                </Button>
                                {canRegister && (
                                    <Button asChild>
                                        <Link href={register()}>Register</Link>
                                    </Button>
                                )}
                            </div>
                        )}
                    </nav>
                </header>
                <main className="my-6 flex-1">
                    <div className="mx-auto w-full px-4 lg:max-w-6xl">
                        {/* Heading */}
                        <h2 className="mb-6 text-3xl font-bold">
                            Available Courses
                        </h2>
                        {/* Courses card grid */}
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {courses.map((course) => (
                                <CourseCard key={course.id} {...course} />
                            ))}
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        </>
    );
}
