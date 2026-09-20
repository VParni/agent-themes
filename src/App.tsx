import { About } from '@/components/sections/about'
import { Contact } from '@/components/sections/contact'
import { Hero } from '@/components/sections/hero'
import { Listings } from '@/components/sections/listings'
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
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
