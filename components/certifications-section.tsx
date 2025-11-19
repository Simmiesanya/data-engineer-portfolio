import { Award, ExternalLink } from 'lucide-react'

const certifications = [
  { name: 'Google Cloud Certified Professional Data Engineer', url: 'https://www.credly.com/badges/6a5d21b1-2393-4eec-aba0-c2a8facdc4c9/public_url' },
  { name: 'Google Cloud Certified Associate Cloud Engineer', url: 'https://www.credly.com/badges/92b1d454-bf81-412f-ada2-860a2a69df4d/public_url' },
  { name: 'Associate Microsoft Azure Data Engineer', url: 'https://learn.microsoft.com/api/credentials/share/en-us/SimiloluwaSanya-8315/B3870374142DD6CE?sharingId=42CE6E6040CF7572' },
  { name: 'AWS Cloud Solutions Architect', url: 'https://coursera.org/share/f305867133693fb155c8ccf4618f42d7' },
  { name: 'Associate Microsoft Power BI Data Analyst', url: 'https://learn.microsoft.com/api/credentials/share/en-us/SimiloluwaSanya-8315/A8BBCE7CFEC62E41?sharingId=42CE6E6040CF7572' },
  { name: 'IBM Data Engineering Professional Certificate', url: 'https://www.credly.com/badges/a6eaf1f4-42fe-4103-8df7-c6ef6e78d6aa/public_url' },
  { name: 'Big Data Specialist', url: 'https://coursera.org/share/b08d99e4e85638d877384a2a476ed06e' },
  { name: 'IBM Data Warehouse Engineer', url: 'https://www.coursera.org/account/accomplishments/specialization/certificate/LMFHJVGG4BUH' },
  { name: 'IBM Data Analyst', url: 'https://www.coursera.org/account/accomplishments/specialization/certificate/6QAPC5JBV3J7' },
  { name: 'IBM Data Scientist', url: 'https://www.coursera.org/account/accomplishments/specialization/certificate/6H5TWD77RQHW' },
  { name: 'Mcrosoft Azure Data Fundamentals', url: 'https://learn.microsoft.com/api/credentials/share/en-us/SimiloluwaSanya-8315/5AB7063BD9FBF23C?sharingId=42CE6E6040CF7572' },
  { name: 'Mcrosoft Azure Fundamentals', url: 'https://learn.microsoft.com/api/credentials/share/en-us/SimiloluwaSanya-8315/9C18B26EEEACE31B?sharingId=42CE6E6040CF7572' },
  { name: 'Business Analysis Specialization', url: 'https://coursera.org/share/8670f98a3fc7143002a68e77baaada6b' },
  { name: 'Data Visualization with Tableau', url: 'https://www.coursera.org/account/accomplishments/specialization/certificate/H7P56CNF6QSS' },
  { name: 'Excel Skills for Data Analytics and Visualization', url: 'https://www.coursera.org/account/accomplishments/specialization/certificate/SZ3X7GTNA9Y9' },
  { name: 'Google Project Management', url: 'https://www.coursera.org/account/accomplishments/specialization/certificate/LVC82FFJXRRU' },
  { name: 'Computer Communications', url: 'https://www.coursera.org/account/accomplishments/specialization/certificate/LHX4XJMYP6MN' },
  { name: 'Google IT Support', url: 'https://www.coursera.org/account/accomplishments/specialization/certificate/HH9FXLENW9HY' },
  { name: 'Introduction to Data Analytics for Business', url: 'https://www.coursera.org/account/accomplishments/certificate/Y86MXU5UFAXC' },
  { name: 'Excel Skills for Business: Intermediate I', url: 'https://www.coursera.org/account/accomplishments/certificate/PF6G64YKFGGU' },
  { name: 'Information Security: Context and Introduction', url: 'https://www.coursera.org/account/accomplishments/certificate/PUPX2RRHBULM' }
]

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
          <span className="text-primary">Certifications</span>
        </h2>
        
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          Continuously expanding knowledge through industry-recognized certifications
        </p>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, index) => (
            <a
              key={index}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-card border border-border rounded-xl p-5 hover:border-primary/50 hover:bg-card/80 transition-all duration-300 flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                <Award className="w-5 h-5 text-primary" />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-card-foreground leading-snug mb-1 text-balance">
                  {cert.name}
                </p>
                <span className="text-xs text-primary flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  View Certificate <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
