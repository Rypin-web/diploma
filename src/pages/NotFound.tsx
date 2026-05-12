import {Link} from 'react-router-dom'
import {Button} from '@/components/ui/button'
import {ArrowLeft, Home} from 'lucide-react'

export function NotFoundPage() {
  return (
    <>
      <div className='flex min-h-[75vh] items-center justify-center px-4 py-12'>
        <div className='relative flex w-full max-w-lg flex-col items-center gap-6 rounded-2xl border border-border/30 bg-card/60 p-8 sm:p-10 text-center backdrop-blur-[5px] shadow-lg'>
          <div className='pointer-events-none absolute -top-12 -left-12 h-32 w-32 rounded-full bg-primary/10 blur-2xl animate-float-slow' />
          <div className='pointer-events-none absolute -bottom-10 -right-10 h-28 w-28 rounded-full bg-blue-500/10 blur-2xl animate-float-slow-reverse' />
          <span className='select-none text-[6rem] font-black leading-none tracking-tighter text-muted-foreground/40 sm:text-[8rem] animate-breathe'>
            404
          </span>
          <div className='space-y-3 relative z-10'>
            <h1 className='text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
              Страница не найдена
            </h1>
            <p className='mx-auto max-w-sm text-sm text-muted-foreground'>
              Возможно, ссылка устарела, была удалена или в адресе допущена ошибка.
            </p>
          </div>
          <div className='mt-2 flex w-full flex-col gap-3 sm:flex-row sm:justify-center relative z-10'>
            <Button asChild size='lg' className='w-full sm:w-auto bg-card/80 hover:bg-card/95 border border-border/30 backdrop-blur-[5px]'>
              <Link to='/'>
                <Home className='mr-2 h-4 w-4' />
                На главную
              </Link>
            </Button>
            <Button asChild variant='outline' size='lg' className='w-full sm:w-auto bg-card/40 hover:bg-card/70 border border-border/30 backdrop-blur-[5px]'>
              <Link to='/#contact'>
                <ArrowLeft className='mr-2 h-4 w-4' />
                Написать мне
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}