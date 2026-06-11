import { Esports } from './components/sections/Esports'
import { FeaturedGames } from './components/sections/FeaturedGames'
import { FinalCTA } from './components/sections/FinalCTA'
import { Footer } from './components/sections/Footer'
import { Hero } from './components/sections/Hero'
import { Navbar } from './components/sections/Navbar'
import { Store } from './components/sections/Store'
import { TrailerShowcase } from './components/sections/TrailerShowcase'

export default function App() {
  return (
    <div className="noise min-h-screen bg-void">
      <Navbar />
      <main>
        <Hero />
        <FeaturedGames />
        <TrailerShowcase />
        <Esports />
        <Store />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
