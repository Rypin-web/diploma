import {Link} from 'react-router-dom'
import {Badge} from '@/components/ui/badge'
import {Button} from '@/components/ui/button'
import {ArrowUpRight, BarChart3, CheckCircle2, Clock, ExternalLink, GitBranch, Terminal} from 'lucide-react'

type Project = {
  id: string
  title: string
  desc: string
  tags: string[]
  category: string
  isFeatured?: boolean
  link: string
  github: string
  icon: React.ElementType
  metrics?: { label: string; value: string; icon: React.ElementType }[]
}

const projects: Project[] = [
  {
    id: 'excel-cli',
    title: 'Автоматизация обработки Excel-данных',
    desc: 'CLI-утилита для парсинга, валидации и агрегации данных из множества файлов. Полностью исключила ручной труд и человеческий фактор.',
    tags: ['Python', 'pandas', 'CLI', 'openpyxl', 'pytest'],
    category: 'Автоматизация',
    isFeatured: true,
    link: '/case',
    github: '#',
    icon: Terminal,
    metrics: [
      {label: 'Время', value: '-90%', icon: Clock},
      {label: 'Ошибки', value: '<0.5%', icon: CheckCircle2},
      {label: 'Объём', value: '140+ файлов/день', icon: BarChart3}
    ]
  },
  {
    id: 'crm-dashboard',
    title: 'Dashboard для CRM-системы',
    desc: 'Интерактивная панель аналитики с графиками, фильтрами и экспортом отчётов. Адаптивна под мобильные устройства.',
    tags: ['React', 'TypeScript', 'Recharts', 'Tailwind'],
    category: 'Web',
    link: '#',
    github: '#',
    icon: Terminal
  },
  {
    id: 'api-gateway',
    title: 'Микросервисный API Gateway',
    desc: 'Маршрутизация, rate-limiting, JWT-аутентификация и логирование запросов. Деплой через Docker Compose.',
    tags: ['Node.js', 'Express', 'Docker', 'PostgreSQL'],
    category: 'Backend',
    link: '#',
    github: '#',
    icon: Terminal
  },
  {
    id: 'landing-generator',
    title: 'Генератор лендингов',
    desc: 'Конструктор страниц с drag-and-drop блоками, темной/светлой темой и экспортом в чистый HTML/CSS.',
    tags: ['Next.js', 'Framer Motion', 'Shadcn', 'Vercel'],
    category: 'Web',
    link: '#',
    github: '#',
    icon: Terminal
  }
]

export function Portfolio() {
  const featured = projects.find(p => p.isFeatured)
  const others = projects.filter(p => !p.isFeatured)

  return (
    <section id='portfolio' className='w-full py-10 sm:py-14'>
      <div className='w-full px-4 sm:px-6 lg:px-8'>
        {/* Заголовок секции */}
        <div className='mb-8 text-center'>
          <h2 className='text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>Портфолио</h2>
          <p className='mx-auto mt-2 max-w-2xl text-sm text-muted-foreground/90 sm:text-base'>
            Реальные проекты: от веб-интерфейсов до консольных утилит и серверных интеграций
          </p>
        </div>

        {/* Featured-карточка (дипломный проект) */}
        {featured && (
          <Link to={featured.link} className='group block mb-6'>
            <div className='relative w-full border border-primary/30 bg-card/60 p-6 backdrop-blur-[5px] transition-all duration-200 hover:bg-card/85 hover:border-primary/40 hover:shadow-md md:p-8'>
              <div className='grid gap-6 md:grid-cols-[1fr_auto] md:items-center md:gap-8'>
                <div>
                  <div className='mb-3 flex items-center gap-3 flex-wrap'>
                    <Badge className='bg-muted/40 border border-border/20 backdrop-blur-[5px] gap-1.5'>
                      <featured.icon className='h-3.5 w-3.5' />
                      {featured.category}
                    </Badge>
                    <span className='text-xs font-semibold uppercase tracking-wider text-primary/90'>Дипломный проект</span>
                  </div>
                  <h3 className='mb-2 text-xl font-bold tracking-tight text-foreground sm:text-2xl group-hover:text-primary transition-colors'>
                    {featured.title}
                  </h3>
                  <p className='mb-4 text-sm leading-relaxed text-muted-foreground/90 sm:text-base'>
                    {featured.desc}
                  </p>
                  <div className='flex flex-wrap gap-2'>
                    {featured.tags.map(tag => (
                      <span key={tag} className='rounded-md border border-border/20 bg-muted/30 px-2 py-1 text-xs font-medium text-muted-foreground backdrop-blur-[5px]'>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Метрики справа */}
                {featured.metrics && (
                  <div className='grid grid-cols-3 gap-3 md:flex md:flex-col'>
                    {featured.metrics.map(({label, value, icon: MetricIcon}) => (
                      <div key={label} className='flex flex-col items-center md:items-start md:flex-row md:gap-3 rounded-lg border border-border/20 bg-muted/30 p-3 backdrop-blur-[5px]'>
                        <MetricIcon className='h-5 w-5 text-primary mb-2 md:mb-0' />
                        <div className='text-center md:text-left'>
                          <div className='text-lg font-bold text-foreground'>{value}</div>
                          <div className='text-[10px] uppercase tracking-wide text-muted-foreground'>{label}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Link>
        )}

        {/* Сетка остальных проектов */}
        <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
          {others.map(project => {
            const Icon = project.icon
            return (
              <Link key={project.id} to={project.link} className='group block'>
                <div className='relative h-full border border-border/30 bg-card/60 p-5 backdrop-blur-[5px] transition-all duration-200 hover:bg-card/85 hover:border-border/50 hover:shadow-md hover:-translate-y-0.5'>
                  {/* Hover оверлей с кнопками */}
                  <div className='absolute inset-0 flex items-center justify-center gap-3 rounded-xl bg-card/70 backdrop-blur-[5px] opacity-0 transition-opacity group-hover:opacity-100 z-10'>
                    <Button size='sm' variant='default' className='gap-2'>
                      <ExternalLink className='h-4 w-4' /> Демо
                    </Button>
                    <Button size='sm' variant='outline' className='gap-2'>
                      <GitBranch className='h-4 w-4' /> Код
                    </Button>
                  </div>

                  <div className='mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border/20 bg-muted/30 text-muted-foreground transition-colors group-hover:text-foreground group-hover:bg-muted/50'>
                    <Icon className='h-5 w-5' />
                  </div>
                  <div className='mb-2 flex items-center justify-between'>
                    <Badge variant='secondary' className='bg-muted/40 border border-border/20 backdrop-blur-[5px] text-xs'>
                      {project.category}
                    </Badge>
                    <ArrowUpRight className='h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:-translate-y-1' />
                  </div>
                  <h3 className='mb-1 text-base font-semibold tracking-tight text-foreground'>{project.title}</h3>
                  <p className='mb-3 text-sm leading-relaxed text-muted-foreground/90'>{project.desc}</p>
                  <div className='flex flex-wrap gap-2'>
                    {project.tags.map(tag => (
                      <span key={tag} className='rounded border border-border/20 bg-muted/30 px-2 py-0.5 text-[10px] font-medium text-muted-foreground backdrop-blur-[5px]'>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}