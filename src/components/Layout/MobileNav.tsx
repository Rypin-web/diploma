import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { navLinks } from './nav-config';

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden bg-card/60 hover:bg-card/80 border border-border/30"
          aria-label="Открыть меню"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>

      {/* Glass-стиль для панели: цвет + размытие + граница */}
      <SheetContent
        side="right"
        className="w-[85vw] sm:w-[360px] m-2 !h-[98.5vh] overflow-y-scroll border-l border-border/30 bg-card/85 backdrop-blur-md p-6"
      >
        <SheetHeader className="mb-6 border-b border-border/30 pb-4">
          <SheetTitle className="text-left text-foreground">Навигация</SheetTitle>
        </SheetHeader>

        <nav className="flex flex-col gap-2" aria-label="Мобильная навигация">
          {navLinks.map(({ label, href }) => {
            const isInternal = href.startsWith('/');

            // Единые классы с DesktopNav: читаемость + ховер-подложка
            const baseClasses = `
              block w-full rounded-md px-4 py-3 text-base font-medium
              text-foreground/80 hover:text-foreground
              transition-all duration-200
              hover:bg-muted/40
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50
            `;

            return (
              <SheetClose asChild key={href}>
                {isInternal ? (
                  <Link to={href} className={baseClasses}>
                    {label}
                  </Link>
                ) : (
                  <a href={href} className={baseClasses}>
                    {label}
                  </a>
                )}
              </SheetClose>
            );
          })}

          {/* Акцентная кнопка "Контакты" */}
          <SheetClose asChild>
            <a
              href="#contact"
              className="
                mt-4 block w-full rounded-md px-4 py-3 text-base font-medium
                bg-primary/15 hover:bg-primary/25 text-primary
                border border-primary/20
                transition-all duration-200
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50
              "
            >
              Контакты →
            </a>
          </SheetClose>
        </nav>
      </SheetContent>
    </Sheet>
  );
}