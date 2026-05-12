import {Outlet} from 'react-router-dom'
import {ThemeProvider} from "@/lib/ThemeProvider.tsx";
import {Header} from "@/components/Layout/Header.tsx";
import {Footer} from "@/components/Layout/Footer.tsx";

export default function Layout() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <div className="relative min-h-screen flex flex-col bg-background text-foreground">

        {/* Адаптивный паттерн: лежит под всем контентом */}
        <div
          className="fixed inset-0 z-0"
          style={{
            background: `repeating-linear-gradient(
              45deg,
              var(--pat-1) 0px,
              var(--pat-2) 2px,
              var(--pat-3) 4px,
              var(--pat-4) 6px
            )`
          }}
        />

        {/* Слой контента */}
        <div className="relative z-10 flex flex-col min-h-screen">
          <Header />
          <main className="flex-1 w-full max-w-screen mx-auto px-4 sm:px-6 lg:px-8">
            <Outlet />
          </main>
          <Footer />
        </div>
      </div>
    </ThemeProvider>
  )
}