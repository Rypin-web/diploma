import { Sun, Moon, Laptop } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {useTheme} from "@/lib/ThemeProvider.tsx";

export function ThemeToggle() {
  const { setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 rounded-md  hover:bg-card   transition-all"
          aria-label="Выбрать тему оформления"
        >
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-amber-500" />
          <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-blue-400" />
          <span className="sr-only">Переключить тему</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="bg-card/80 backdrop-blur-[5px] border border-border/30 shadow-lg p-1 min-w-[180px]"
      >
        <DropdownMenuItem
          onClick={() => setTheme('light')}
          className="cursor-pointer rounded-sm px-3 py-2 text-foreground/80 hover:bg-muted/40 hover:text-foreground focus:bg-muted/40 focus:text-foreground transition-colors"
        >
          <Sun className="mr-2 h-4 w-4" />
          <span>Светлая</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setTheme('dark')}
          className="cursor-pointer rounded-sm px-3 py-2 text-foreground/80 hover:bg-muted/40 hover:text-foreground focus:bg-muted/40 focus:text-foreground transition-colors"
        >
          <Moon className="mr-2 h-4 w-4" />
          <span>Тёмная</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setTheme('system')}
          className="cursor-pointer rounded-sm px-3 py-2 text-foreground/80 hover:bg-muted/40 hover:text-foreground focus:bg-muted/40 focus:text-foreground transition-colors"
        >
          <Laptop className="mr-2 h-4 w-4" />
          <span>Системная</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}