import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { logout } from '@/routes';
import { Auth } from '@/types';
import { Link } from '@inertiajs/react';
import { LogOut, Settings, User2 } from 'lucide-react';

function DesktopNavbar(auth: Auth) {
    return (
        <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
                <Link>Home</Link>
            </Button>
            <Button variant="ghost" asChild>
                <Link>About</Link>
            </Button>
            <Button variant="ghost" asChild>
                <Link>Contact</Link>
            </Button>
            <Button variant="ghost" asChild>
                <Link>Courses</Link>
            </Button>
            {/* User Profile Menu */}
            <DropdownMenu>
                <DropdownMenuTrigger>
                    <Avatar>
                        <AvatarImage>{auth.user.avatar}</AvatarImage>
                        <AvatarFallback>
                            {auth.user.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="flex flex-col items-center justify-center">
                    <DropdownMenuLabel>Hi, {auth.user.name}</DropdownMenuLabel>
                    <DropdownMenuItem asChild>
                        <Button variant="ghost" asChild>
                            <Link
                                href={''}
                                className="flex w-full justify-start"
                            >
                                <User2 /> Profile
                            </Link>
                        </Button>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Button variant="ghost" asChild>
                            <Link
                                href={''}
                                className="flex w-full justify-start"
                            >
                                <Settings />
                                Settings
                            </Link>
                        </Button>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                        <Button variant="destructive" asChild>
                            <Link
                                href={logout()}
                                className="flex w-full justify-start"
                            >
                                <LogOut />
                                Log out
                            </Link>
                        </Button>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}

export default DesktopNavbar;
