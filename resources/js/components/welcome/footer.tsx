import { Button } from '../ui/button';
import { Link } from '@inertiajs/react';
import { Separator } from '@/components/ui/separator';

function Footer() {
    return (
        <footer className="w-full">
            <Separator />
            <div className="mx-auto w-full p-4 text-sm lg:max-w-6xl">
                <p className="text-center">
                    &copy; {new Date().getFullYear()} ByteLearn. All rights
                    reserved.
                </p>
                <div className="mt-2 text-center">
                    <Button variant="link" asChild>
                        <Link href="#">Privacy Policy</Link>
                    </Button>
                    <Button variant="link" asChild>
                        <Link href="#">Terms of Service</Link>
                    </Button>
                    <Button variant="link" asChild>
                        <Link href="#">Contact Us</Link>
                    </Button>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
