import {Link} from 'react-router-dom'
import {Badge} from '@/components/ui/badge'
import {ArrowRight, FileSpreadsheet, Monitor, Server, Workflow} from 'lucide-react'

const services = [
  {
    title: 'Frontend & Верстка',
    desc: 'Адаптивные интерфейсы, SPA, компоненты на React. Pixel-perfect, оптимизация, доступность.',
    icon: Monitor,
    accent: 'bg-blue-500/10 border-blue-500/20 text-blue-500 hover:bg-blue-500/20'
  },
  {
    title: 'Backend & API',
    desc: 'Серверная логика, REST/GraphQL, интеграции с БД, авторизация, деплой.',
    icon: Server,
    accent: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500 hover:bg-emerald-500/20'
  },
  {
    title: 'Интеграции & Парсинг',
    desc: 'Подключение сторонних сервисов, сбор данных, автоматизация рутинных задач.',
    icon: Workflow,
    accent: 'bg-purple-500/10 border-purple-500/20 text-purple-500 hover:bg-purple-500/20'
  },
  {
    title: 'Автоматизация данных',
    desc: 'CLI-утилиты для Excel/CSV, валидация, агрегация, генерация отчетов.',
    icon: FileSpreadsheet,
    accent: 'bg-orange-500/10 border-orange-500/20 text-orange-500 hover:bg-orange-500/20',
    isCase: true,
    link: '/case'
  }
]

export function Services() {
  return (
    <section id='services' className='w-full py-10 '>
      <div className='w-full px-4 sm:px-6 lg:px-8'>
        {/* Заголовок секции (без обёртки) */}
        <div className='mb-8 text-center'>
          <h2 className='text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>Услуги</h2>
          <p className='mx-auto mt-2 max-w-xl text-sm text-muted-foreground/90 sm:text-base'>
            Комплексные решения: от веб-интерфейсов до серверной автоматизации
          </p>
        </div>

        {/* Сетка полупрозрачных карточек */}
        <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'>
          {services.map((s) => (
            <ServiceCard key={s.title} service={s} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({service}: { service: typeof services[0] }) {
  const Icon = service.icon

  return (
    <div className='group relative flex h-full flex-col rounded-xl border border-border/30 bg-card/60 p-5 backdrop-blur-[5px] transition-all duration-200 hover:bg-card/85 hover:border-border/50 hover:shadow-md hover:-translate-y-0.5'>
      {service.isCase && (
        <Badge className='absolute right-3 top-3 bg-primary/15 text-primary border border-primary/20 text-[10px] font-semibold pointer-events-none'>
          Кейс
        </Badge>
      )}

      {/* Иконка с акцентным цветом */}
      <div className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${service.accent}`}>
        <Icon className='h-5 w-5' />
      </div>

      <h3 className='mb-1 text-base font-semibold tracking-tight text-foreground'>{service.title}</h3>
      <p className='flex-1 text-sm leading-relaxed text-muted-foreground/90'>{service.desc}</p>

      {service.link && (
        <Link
          to={service.link}
          className='mt-4 flex items-center text-sm font-medium text-primary/90 hover:text-primary transition-colors group/link'
        >
          Подробнее
          <ArrowRight className='ml-1.5 h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5' />
        </Link>
      )}
    </div>
  )
}