import { Database, Cloud, BarChart3, Brain, TrendingUp } from 'lucide-react'

const coreStrengths = [
  {
    icon: Cloud,
    title: 'Data Engineering',
    skills: 'GCP, Microsoft Azure, ETL/ELT, Shell Scripting, Data Pipeline development, Apache Airflow, Kafka, NoSQL, Spark and Hadoop, MongoDB, Cassandra'
  },
  {
    icon: Database,
    title: 'Database Management',
    skills: 'Database Administration, Database Design, Datatype Formatting, Data Structure, Indexing and User controls, NoSQL, Data warehousing.'
  },
  {
    icon: BarChart3,
    title: 'Data Analytics',
    skills: 'Data mining, Web Scrapping, Data Wrangling, KPI, BI, Data Cleaning, Data Visualization, Dashboard Preparation, Story Telling'
  },
  {
    icon: Brain,
    title: 'Machine Learning',
    skills: 'Regression Analysis, Natural Language Processing, Classification and error metrics, SVM, Modelling'
  },
  {
    icon: TrendingUp,
    title: 'Business Analytics',
    skills: 'Predictive modelling, Decision Trees, Cluster analytics, Decision models'
  }
]

const tools = [
  'Google Cloud Platform',
  'Microsoft Azure',
  'Spark',
  'Dbeaver',
  'ClickHouse',
  'Power BI',
  'Python & Pyspark',
  'MySQL',
  'SQLlite',
  'ProgreSQL',
  'MongoDB',
  'AWS',
  'Powershell & Bash',
  'Databricks',
  'Apache Airflow',
  'Anaconda Navigator',
  'Visual Studio Code',
  'Microsoft Excel',
  'Tableau'
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
          Core <span className="text-primary">Strengths</span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {coreStrengths.map((strength, index) => (
            <div 
              key={index}
              className="bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <strength.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-card-foreground">{strength.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{strength.skills}</p>
            </div>
          ))}
        </div>
        
        <div className="bg-card border border-border rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-6 text-center">
            Software & <span className="text-accent">Tools</span>
          </h3>
          
          <div className="flex flex-wrap gap-3 justify-center">
            {tools.map((tool, index) => (
              <span 
                key={index}
                className="px-4 py-2 rounded-lg bg-secondary border border-border text-sm font-mono text-secondary-foreground hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
