import Hero from './components/Hero'
import ValueProp from './components/ValueProp'
import Features from './components/Features'
import CTA from './components/CTA'

export default function App() {
  return (
    <div className="font-sans min-h-screen">
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight">Advertiq.</span>
          <button className="text-sm font-medium hover:text-gray-300">Contact</button>
        </div>
      </nav>
      
      <main>
        <Hero />
        <ValueProp />
        <Features />
        <CTA />
      </main>
      
      <footer className="bg-black text-center py-8 text-sm text-gray-600">
        &copy; 2026 Advertiq Labs. All rights reserved. Let's make you money.
      </footer>
    </div>
  )
}
