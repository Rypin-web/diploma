import {Hero} from "@/components/sections/Hero.tsx";
import {Services} from "@/components/sections/Services.tsx";
import {Portfolio} from "@/components/sections/Portfolio.tsx";

export default function LandingPage() {
  return (
    <div>
      <Hero />
      <Services />
      <Portfolio />
      <section id='case'>
        <div className='h-48 bg-muted/20 rounded-lg flex items-center justify-center'>Case Teaser</div>
      </section>
      <section id='process'>
        <div className='h-48 bg-muted/20 rounded-lg flex items-center justify-center'>Process</div>
      </section>
      <section id='about'>
        <div className='h-48 bg-muted/20 rounded-lg flex items-center justify-center'>About</div>
      </section>
      <section id='contact'>
        <div className='h-48 bg-muted/20 rounded-lg flex items-center justify-center'>Contact</div>
      </section>
    </div>
  )
}