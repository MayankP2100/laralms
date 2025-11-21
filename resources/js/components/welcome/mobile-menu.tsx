import AppearanceToggleTab from '@/components/appearance-tabs';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { logout } from '@/routes';
import { Auth } from '@/types';
import { Link } from '@inertiajs/react';
import { LogOut, Menu, Settings, User2 } from 'lucide-react';

function MobileMenu(auth: Auth) {
    return (
        <Sheet>
            <SheetTrigger>
                <Menu />
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>Hi, {auth.user.name}</SheetTitle>
                </SheetHeader>
                <div className="flex h-full flex-col justify-between">
                    {/* Nav Links */}
                    <div className="flex flex-col gap-4">
                        <Button size="lg" variant="ghost" asChild>
                            <Link>Home</Link>
                        </Button>
                        <Button size="lg" variant="ghost" asChild>
                            <Link>About</Link>
                        </Button>
                        <Button size="lg" variant="ghost" asChild>
                            <Link>Contact</Link>
                        </Button>
                        <Button size="lg" variant="ghost" asChild>
                            <Link>Courses</Link>
                        </Button>
                    </div>
                    {/* Extra Bottom Options */}
                    <div className="flex flex-col gap-4">
                        <AppearanceToggleTab className="self-center" />
                        <Separator />
                        <Button size="lg" variant="ghost">
                            <Link className="flex items-center gap-4" href={''}>
                                <User2 /> Profile
                            </Link>
                        </Button>
                        <Button size="lg" variant="ghost">
                            <Link className="flex items-center gap-4" href={''}>
                                <Settings /> Settings
                            </Link>
                        </Button>
                        <Button size="lg" variant="destructive" asChild>
                            <Link
                                href={logout()}
                                className="flex items-center gap-4 justify-self-auto"
                            >
                                <LogOut />
                                Log out
                            </Link>
                        </Button>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}

export default MobileMenu;
