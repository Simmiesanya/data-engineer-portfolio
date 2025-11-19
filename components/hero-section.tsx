import { ArrowDown } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      {/* Gradient orbs background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-xl opacity-50" />
            <img 
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_4j0d9e4j0d9e4j0d-1WVONR2yfhulNjIEgeefeIMis38oMH.png"
              alt="Sanya Similoluwa"
              className="relative w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-primary/30 shadow-2xl"
            />
          </div>
        </div>
        

        <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-mono">
          Hello, I am
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-balance">
          <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
            Sanya Similoluwa
          </span>
        </h1>
        
        <div className="flex flex-wrap justify-center gap-3 text-xl md:text-2xl text-muted-foreground mb-12">
          <span className="px-4 py-2 rounded-lg bg-card border border-border">Data Engineer</span>
          <span className="text-muted-foreground/50">|</span>
          <span className="px-4 py-2 rounded-lg bg-card border border-border">Data Analyst</span>
          <span className="text-muted-foreground/50">|</span>
          <span className="px-4 py-2 rounded-lg bg-card border border-border">BI Analyst</span>
        </div>
        
        <a 
          href="#about" 
          className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors group"
        >
          <span className="text-sm font-mono">Scroll to explore</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
