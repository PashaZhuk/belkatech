import './App.css';
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';
import { ContactForm } from './components/ContactForm';
import { Analytics } from "@vercel/analytics/react";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased selection:bg-blue-600 selection:text-white">
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-black tracking-tighter uppercase text-slate-900">
            Math<span className="text-blue-600">Coach</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-widest text-slate-600">
            <a href="#catalog" className="hover:text-blue-600 transition-colors">Направления</a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">Записаться</a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <Catalog />
        <ContactForm />
      </main>

      <Analytics />

      <footer className="bg-slate-900 py-12 text-center text-slate-500 text-sm">
        <p>&copy; 2026 Belkatech — Профессиональная подготовка по математике.</p>
      </footer>
    </div>
  );
}

export default App;