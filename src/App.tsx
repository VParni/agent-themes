import { About } from '@/components/sections/about'
import { Contact } from '@/components/sections/contact'
import { Hero } from '@/components/sections/hero'
import { Listings } from '@/components/sections/listings'
import { Services } from '@/components/sections/services'
import { SiteFooter } from '@/components/sections/site-footer'
import { SiteHeader } from '@/components/site-header'

function App() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <Listings />
        <About />
        <Services />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
