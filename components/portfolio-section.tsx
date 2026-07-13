import { ExternalLink, Code } from 'lucide-react'

const projects = [
  {
    title: 'VERITAS - Election Verification System',
    description: 'Built an election verification system that validates election forms and displays results in real time',
    reportUrl: 'https://medium.com/@simmiesanya76/veritas-election-verifictaion-system-17bc3507425c?sharedUserId=simmiesanya76',
    codeUrl: 'https://dashboard-api-v3-330120131296.europe-west1.run.app/?election=1087'
  },
  {
    title: 'Free FX Rates Monitoring App',
    description: 'Built a free, live FX Rates app using vercel, google cloud, PostgreSQL, Supabase',
    reportUrl: 'https://www.nairaratestracker.online',
    codeUrl: 'https://www.nairaratestracker.online'
  },
  {
    title: 'School Attendance Data Mart: Incremental ETL Pipeline',
    description: 'Built an automated, incremental ETL pipeline using Apache Airflow and SQLite that ingests daily CSV snapshots into a star-schema data mart. Raw data is fully refreshed, deduplicated in staging via INSERT OR IGNORE, and loaded into dimension and fact tables with daily delta logic based on snapshot dates. The system intelligently appends only the next day\'s records after the last fact entry, ensuring efficiency and auditability. Overcame SQLite upsert limitations and Windows-Airflow incompatibility using WSL2 for robust orchestration.',
    reportUrl: 'https://medium.com/@simmiesanya76/building-a-scalable-school-attendance-data-mart-from-csvs-to-insights-with-airflow-and-dbt-91ba00cb7606',
    codeUrl: 'https://github.com/Simmiesanya/newglobe-pupil-datamart.git'
  },
  {
    title: 'THE VICTOR OSIMHEN QUESTION: WHICH OF EUROPE\'S HEAVYWEIGHTS DOES HE FIT BEST?',
    description: 'This project is aimed at shedding light into the transfer saga surrounding the red hot Nigerian international victor Osimhen, comparing his potential destinations by play style and compatibility.',
    reportUrl: 'https://medium.com/@simmiesanya76/the-victor-osimhen-question-which-of-europes-heavyweight-does-he-fit-best-bb2d1205cf61',
    codeUrl: 'https://github.com/Simmiesanya/Victor-Osimhen-Transfer-Code.git'
  },
  {
    title: 'TRANSFER RECORD OF EPL TOP 6 TEAMS (2012/2013 to 2022/2023)',
    description: 'The aim of this project is to shed light into the transfer expenditure of Premier League\'s Top 6 Clubs and how spending billions of Euros has helped bring success to each club in the last 10 years.',
    reportUrl: 'https://medium.com/@simmiesanya76/transfer-record-of-epl-top-6teams-2012-2013-2022-2023-c015be922db9',
    codeUrl: 'https://github.com/Simmiesanya/EPL-Transfers-12-13---22-23'
  },
  {
    title: '2023 EPL Exploratory Analysis',
    description: 'This exploratory analysis looks to take readers through the drama, excellence and disappointments of the 2022 EPL season using insightful charts',
    reportUrl: 'https://medium.com/@simmiesanya76/2022-2023-epl-exploratory-analysis-e2bbd2d65fe1',
    codeUrl: 'https://github.com/Simmiesanya/Data-Analysis-Using-Python'
  },
  {
    title: '2022 FIFA WORLDCUP IN 5 MINUTES',
    description: 'This exploratory analysis looks to throw spotlight into the just concluded Fifa Worldcup, ranging from goalscorers to goalkeepers performances',
    reportUrl: 'https://medium.com/@simmiesanya76/2022-world-cup-exploratory-analysis-3dff15154289',
    codeUrl: 'https://medium.com/@simmiesanya76/2022-world-cup-exploratory-analysis-3dff15154289'
  },
  {
    title: 'Erling Haaland: The Exception',
    description: 'An Exploratory Data Analysis on the impressive performance of the boy wonder, Erling Haaland, after 8 games in the EPL in comparison to other great players in the past seasons. Tools Used Python for Web scraping and data cleaning Power BI for Data Visualization',
    reportUrl: 'https://medium.com/@simmiesanya76/erling-haaland-the-exception-a10aa7480acc',
    codeUrl: 'https://github.com/Simmiesanya/GettingFootballDataUsingPython/tree/main'
  },
  {
    title: 'Sentiment Analysis of Tweets on Thomas Tuchel Sack by Chelsea',
    description: 'This project focused on the buzz that surrounded Thomas Tuchel\'s rather acrimonious sack by Chelsea. The Sentiment analysis was done using Natural language processing. Tools used: Python for web scraping, data cleaning and NLP Power BI for Data Visualization',
    reportUrl: 'https://medium.com/@simmiesanya76/sentiment-analysis-for-tweets-on-thomas-tuchels-dismissal-from-chelsea-205914e56a2b',
    codeUrl: 'https://github.com/Simmiesanya/Tweet-Scrape-and-Sentiment-Analysis'
  },
  {
    title: 'World Life Expectancy Data Analysis and Visualization',
    description: 'This is an interactive dashboard that aimes to help the reader/viewer see the trends of life expectancy using various metrics such as year, country, region or Continent. Tools used: Excel for Data Mining, Python for Data cleaning, Tableau for Data Visualization',
    reportUrl: 'https://medium.com/@simmiesanya76/life-expectancy-data-visualization-91e9bdefcb9a',
    codeUrl: 'https://lnkd.in/dmYiS-9v'
  },
  {
    title: 'Scrapping Data from website using BeautifulSoup',
    description: 'Beautiful Soup is a Python library for pulling data out of HTML and XML files. It works with your favorite parser to provide idiomatic ways of navigating, searching, and modifying the parse tree. In this project, i scraped premier league data from fbref using beautifulsoup.',
    reportUrl: 'https://github.com/Simmiesanya/GettingFootballDataUsingPython.git',
    codeUrl: 'https://github.com/Simmiesanya/GettingFootballDataUsingPython.git'
  },
  {
    title: '2021/2022 UEFA Champions League Analysis and Visualization',
    description: 'An Exploratory analysis of the 2021/2022 Uefa Champions League Season which saw annual favourite, Real Madrid become champions yet again at the expense of the Merseyside Reds.',
    reportUrl: 'https://www.linkedin.com/posts/similoluwa-sanya-5295521a7_i-created-this-ucl-data-visualization-using-activity-6963803485184102401-1WU5?utm_source=share&utm_medium=member_desktop',
    codeUrl: 'https://www.linkedin.com/posts/similoluwa-sanya-5295521a7_i-created-this-ucl-data-visualization-using-activity-6963803485184102401-1WU5?utm_source=share&utm_medium=member_desktop'
  }
]

export function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
          <span className="text-primary">Portfolio</span>
        </h2>
        
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          A curated collection of data engineering and analytics projects
        </p>
        
        <div className="space-y-6">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="bg-card border border-border rounded-2xl p-6 md:p-8 hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary font-mono text-sm font-bold">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-card-foreground text-balance leading-tight">
                      {project.title}
                    </h3>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed pl-11">
                    {project.description}
                  </p>
                </div>
                
                <div className="flex md:flex-col gap-3 md:gap-2 pl-11 md:pl-0">
                  <a 
                    href={project.reportUrl}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-sm font-medium whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>View Report</span>
                  </a>
                  
                  <a 
                    href={project.codeUrl}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/10 transition-colors text-sm font-medium whitespace-nowrap"
                  >
                    <Code className="w-4 h-4" />
                    <span>View Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
