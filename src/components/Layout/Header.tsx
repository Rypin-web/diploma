import {Link} from 'react-router-dom';
import {Button} from '@/components/ui/button';
import {DesktopNav} from "@/components/Layout/DescktopNav.tsx";
import {MobileNav} from "@/components/Layout/MobileNav.tsx";
import {ThemeToggle} from "@/components/Layout/ToggleTheme.tsx";

export function Header() {
  return (
    <header className='sticky top-0 z-50 w-[98vw] mx-auto mt-2 border-b border-border/30 bg-card/60 backdrop-blur-[5px] supports-[backdrop-filter]:bg-card/50'>
      {/* Тонкий цветной градиент для глубины (опционально) */}
      <div className='absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent' />

      <div className='mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8'>
        {/* Логотип */}
        <Link to='/' className='group flex items-center gap-2 text-lg font-bold tracking-tight'>
          <span className='flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15 text-primary transition-colors group-hover:bg-primary/25'>
            &lt;
          </span>
          <span className='text-foreground/90 group-hover:text-foreground transition-colors'>
            Alexander.dev
          </span>
        </Link>

        {/* Десктопная навигация */}
        <DesktopNav />

        {/* Действия справа */}
        <div className='flex items-center gap-2'>
          <ThemeToggle />
          <Button
            asChild
            variant='default'
            size='sm'
            className='hidden md:inline-flex bg-primary/90 hover:bg-primary text-primary-foreground shadow-sm shadow-primary/20'
          >
            <a href='https://t.me/your_username' target='_blank' rel='noopener noreferrer'>
              Telegram
            </a>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}