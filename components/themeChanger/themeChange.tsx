'use client';
import { useTheme } from 'next-themes';
import { Button } from '../ui/button';
import { SunIcon, MoonIcon } from 'lucide-react';

export default function ThemeChange() {
    const { theme, setTheme } = useTheme();

    return (
        <Button variant="outline" size="icon" className='rounded-full' onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
            <SunIcon className="absolute h-10 w-10 rotate-0 scale-100 dark:-rotate-90 dark:scale-0" />
            <MoonIcon className="absolute h-10 w-10 rotate-90 scale-0 dark:rotate-0 dark:scale-100" />
        </Button>
    )
}