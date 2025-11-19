'use client'

import { useState } from 'react'
import { Briefcase, ChevronDown, ChevronUp, Calendar, MapPin, History } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function WorkExperienceSection() {
  const [currentRoleExpanded, setCurrentRoleExpanded] = useState(false)
  const [historyExpanded, setHistoryExpanded] = useState(false)
  const [expandedPreviousRoles, setExpandedPreviousRoles] = useState<{ [key: number]: boolean }>({})

  const togglePreviousRole = (index: number) => {
    setExpandedPreviousRoles(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  const currentRole = {
    title: 'Data Engineer',
    company: 'Tanda Tech. Solutions LTD',
    location: 'Lagos',
    period: 'July 2022 – Present',
    summary: [
      'Design and implement scalable ETL/ELT pipelines using Apache Airflow, processing 1TB+ of data daily',
      'Build real-time streaming solutions with Cloud Pub/Sub and Apache Kafka for low-latency analytics',
      'Manage cloud data warehouses on GCP (BigQuery, Dataproc) supporting advanced analytics and ML',
      'Enforce data quality and governance with automated validation, achieving near-perfect accuracy',
      'Optimize databases (MySQL, PostgreSQL, BigQuery) through indexing, partitioning, and query tuning',
    ],
  }

  const previousRoles = [
    {
      title: 'Data Analyst',
      company: 'Industrial Training Fund Headquarters',
      location: 'Jos',
      period: 'June 2021 – July 2022',
      summary: [
        'Developed reports and dashboards using Python, SQL, and Power BI for annual financial presentations to stakeholders',
        'Managed database maintenance, user permissions, and ensured data confidentiality protocols',
        'Provided analytical support for data-driven decision-making and weekly product development reports',
      ],
    },
    {
      title: 'Data Analyst Intern',
      company: 'Slazor Limited',
      location: 'Akure',
      period: 'January 2020 – June 2021',
      summary: [
        'Conducted data entry, cleaning, and quality assurance tasks to resolve missing values and errors',
        'Created data visualizations (charts, graphs) to present insights in a compelling manner',
        'Collaborated with cross-functional teams on data-related projects',
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <Briefcase className="w-8 h-8 text-cyan-400" />
          <h2 className="text-4xl font-bold text-white">Work Experience</h2>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 hover:border-cyan-500/30 transition-all duration-300">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-2xl font-bold text-white">{currentRole.company}</h3>
                  <span className="text-sm font-normal px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full border border-cyan-500/30">
                    Current
                  </span>
                </div>
                <div className="flex flex-wrap gap-4 text-slate-400 text-sm">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{currentRole.period}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{currentRole.location}</span>
                  </div>
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCurrentRoleExpanded(!currentRoleExpanded)}
                className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
              >
                {currentRoleExpanded ? (
                  <>
                    <ChevronUp className="w-4 h-4 mr-2" />
                    Hide Details
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4 mr-2" />
                    Show More
                  </>
                )}
              </Button>
            </div>

            {currentRoleExpanded && (
              <div className="mt-6 animate-in slide-in-from-top-2 duration-300">
                <h4 className="text-lg font-semibold text-slate-200 mb-1">{currentRole.title}</h4>
                <p className="text-slate-400 text-sm mb-4">Key Responsibilities</p>
                <ul className="space-y-2">
                  {currentRole.summary.map((item, i) => (
                    <li key={i} className="flex gap-3 text-slate-300 leading-relaxed">
                      <span className="text-cyan-400 mt-1.5 flex-shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="flex justify-center">
            <Button
              variant="outline"
              onClick={() => setHistoryExpanded(!historyExpanded)}
              className="border-slate-600 text-slate-300 hover:bg-slate-700/50 hover:text-white hover:border-cyan-500/50 transition-all"
            >
              <History className="w-4 h-4 mr-2" />
              {historyExpanded ? 'Hide Work History' : 'View Full Work History'}
              {historyExpanded ? (
                <ChevronUp className="w-4 h-4 ml-2" />
              ) : (
                <ChevronDown className="w-4 h-4 ml-2" />
              )}
            </Button>
          </div>

          {historyExpanded && (
            <div className="space-y-4 animate-in slide-in-from-top-2 duration-300">
              {previousRoles.map((role, index) => (
                <div
                  key={index}
                  className="bg-slate-800/30 border border-slate-700/30 rounded-xl p-6 hover:border-slate-600/50 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1">{role.company}</h3>
                      <p className="text-slate-300 mb-2">{role.title}</p>
                      <div className="flex flex-wrap gap-4 text-slate-400 text-sm">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{role.period}</span>
                        </div>
                      </div>
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => togglePreviousRole(index)}
                      className="text-slate-400 hover:text-slate-300 hover:bg-slate-700/50 text-sm"
                    >
                      {expandedPreviousRoles[index] ? (
                        <>
                          <ChevronUp className="w-4 h-4 mr-1" />
                          Hide
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-4 h-4 mr-1" />
                          Show More
                        </>
                      )}
                    </Button>
                  </div>

                  {expandedPreviousRoles[index] && (
                    <div className="mt-4 pt-4 border-t border-slate-700/30 animate-in slide-in-from-top-2 duration-300">
                      <ul className="space-y-2">
                        {role.summary.map((item, i) => (
                          <li key={i} className="flex gap-3 text-slate-300 text-sm leading-relaxed">
                            <span className="text-cyan-400 mt-1.5 flex-shrink-0">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
