import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export default function CaseDetailPage() {
  return (
    <article className="max-w-3xl mx-auto py-12">
      <Link to="/">
        <Button variant="ghost" className="mb-8 -ml-4">
          <ArrowLeft className="mr-2 h-4 w-4" /> Назад на главную
        </Button>
      </Link>

      <h1 className="text-3xl font-bold mb-4">Кейс: Автоматизация обработки Excel</h1>
      <p className="text-muted-foreground mb-8">
        Полное техническое описание задачи, архитектуры решения, стека и метрик эффективности.
      </p>

      {/* Здесь позже будут: схема, графики, сниппеты кода, ограничения */}
      <div className="p-6 border rounded-lg bg-muted/10">
        <p>🔧 Контент страницы кейса будет добавлен после утверждения текста.</p>
      </div>
    </article>
  )
}