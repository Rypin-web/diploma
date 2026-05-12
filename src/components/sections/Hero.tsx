import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Code2, Terminal, ArrowRight, CheckCircle2, BookOpen, BarChart3 } from 'lucide-react'

export function Hero() {
  return (
    <section id="hero" className="relative w-full py-2 sm:py-4 overflow-hidden">
      {/* Контейнер: занимает всю ширину экрана, контент выровнен по центру */}
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="mx-auto">
          {/* Стеклянная панель контента */}
          <div className="relative border border-border/30 bg-card/60 !py-25 p-8 sm:p-10 backdrop-blur-[5px]  transition-colors hover:border-primary/20">

            {/* Теги стека */}
            <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
              <Badge variant="secondary" className="bg-muted/40 border border-border/20 gap-1.5 px-3 py-1.5 text-sm font-medium backdrop-blur-[5px]">
                <Code2 className="h-3.5 w-3.5" /> Веб-разработка
              </Badge>
              <Badge variant="secondary" className="bg-muted/40 border border-border/20 gap-1.5 px-3 py-1.5 text-sm font-medium backdrop-blur-[5px]">
                <Terminal className="h-3.5 w-3.5" /> Автоматизация данных
              </Badge>
              <Badge variant="outline" className="bg-card/40 border border-border/30 gap-1.5 px-3 py-1.5 text-sm text-muted-foreground backdrop-blur-[5px]">
                React • Python • TypeScript
              </Badge>
            </div>

            {/* Заголовок */}
            <h1 className="mb-7 text-3xl font-extrabold tracking-tight text-center text-foreground sm:text-4xl md:text-5xl">
              Создаю <span className="bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">веб-решения</span> и автоматизирую рутину
            </h1>

            {/* Описание */}
            <p className="mx-auto mb-15 text-center max-w-2xl text-base sm:text-lg text-muted-foreground/90">
              От адаптивных интерфейсов до консольных утилит для обработки Excel.
              Чистый код, измеримый результат и фокус на задачах вашего бизнеса.
            </p>

            {/* CTA-кнопки */}
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="gap-2 px-6 bg-primary/85 hover:bg-primary text-primary-foreground shadow-md shadow-primary/20 backdrop-blur-[5px] border border-primary/20 transition-all">
                <Link to="/#contact">
                  Обсудить проект <ArrowRight className="h-4 w-4 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2 px-6 bg-card/40 hover:bg-card/70 border border-border/30 text-foreground backdrop-blur-[5px] transition-all">
                <Link to="/case">
                  Смотреть кейс
                </Link>
              </Button>
            </div>

            {/* Микро-доверие */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-sm text-muted-foreground/80">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500/90" /> Готовый код
              </span>
              <span className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-blue-500/90" /> Инструкции по запуску
              </span>
              <span className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-purple-500/90" /> Метрики эффективности
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}