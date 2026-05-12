import {Link} from 'react-router-dom';
import {navLinks} from './nav-config';

export function DesktopNav() {
  return (
    <nav className="hidden md:flex items-center gap-1" aria-label="Основная навигация">
      {navLinks.map(({ label, href }) => {
        const baseClasses = `
          relative px-4 py-2 text-sm font-medium rounded-md
          text-foreground/80 hover:text-foreground
          transition-all duration-200
          hover:bg-gradient-to-b hover:from-muted/50 hover:to-muted/30
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50
        `;

        return href.startsWith('/') ? (
          <Link key={href} to={href} className={baseClasses}>
            {label}
          </Link>
        ) : (
          <a key={href} href={href} className={baseClasses}>
            {label}
          </a>
        );
      })}
    </nav>
  );
}