import { Mail, Phone, MapPin, MessageCircle, Linkedin, Twitter, Github } from 'lucide-react'

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
            <span className="text-primary">About</span> Me
          </h2>
          
          <div className="flex gap-4">
            <a 
              href="mailto:simmiesanya76@gmail.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary/50 hover:bg-primary/10 transition-all group"
            >
              <Mail className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a 
              href="http://www.linkedin.com/in/similoluwa-sanya-5295521a7" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary/50 hover:bg-primary/10 transition-all group"
            >
              <Linkedin className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a 
              href="https://twitter.com/SanyaSimiloluwa" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary/50 hover:bg-primary/10 transition-all group"
            >
              <Twitter className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a 
              href="https://github.com/Simmiesanya" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary/50 hover:bg-primary/10 transition-all group"
            >
              <Github className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          </div>
        </div>
        
        <div className="grid md:grid-cols-5 gap-8">
          {/* Main content - takes up more space */}
          <div className="md:col-span-3 space-y-6">
            <div className="bg-card border border-border rounded-2xl p-8">
              <p className="text-lg leading-relaxed text-card-foreground/90">
                Results-driven Data Engineer with over 5 years of hands-on experience designing scalable ETL/ELT pipelines, building cloud data warehouses, and delivering real-time analytics on Google Cloud Platform. Currently at Tanda Tech Solutions, I process 1TB+ of data daily, optimize sql queries for database performance, enforce data governance, and enable predictive modeling for finance and sports science use cases. Proficient in GCP, Azure, SQL, Python, Apache Airflow, Kafka, Snowflake, Power BI, I turn complex raw data into actionable business insights. Certified Google Cloud Professional Data Engineer and Microsoft Azure Data Engineer Associate, I combine technical excellence with strong leadership, problem-solving, and a passion for data-driven decision making.
              </p>
            </div>
          </div>
          
          {/* Personal info sidebar */}
          <div className="md:col-span-2 space-y-4">
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-6 text-primary">Personal Information</h3>
              
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">Full Name</p>
                  <p className="font-mono text-card-foreground">Sanya Similoluwa Opemipo</p>
                </div>
                
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-muted-foreground mb-1">Email</p>
                    <a href="mailto:simmiesanya76@gmail.com" className="font-mono text-primary hover:text-accent transition-colors">
                      simmiesanya76@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-muted-foreground mb-1">Phone</p>
                    <p className="font-mono text-card-foreground">+2347066453946</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-muted-foreground mb-1">Address</p>
                    <p className="font-mono text-card-foreground">Lagos, Nigeria</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-muted-foreground mb-1">Skype</p>
                    <p className="font-mono text-card-foreground">Similoluwa Sanya</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
