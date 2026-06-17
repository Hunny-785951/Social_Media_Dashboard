import { motion } from 'framer-motion'
import { FiDownload, FiFileText } from 'react-icons/fi'
import { useState } from 'react'

const Reports = () => {
  const [reports, setReports] = useState([
    { id: 1, name: 'Q3 Social Media Performance', date: 'Oct 1, 2026', size: '2.4 MB' },
    { id: 2, name: 'September Engagement Recap', date: 'Sep 30, 2026', size: '1.8 MB' },
    { id: 3, name: 'Summer Campaign Analysis', date: 'Sep 15, 2026', size: '4.1 MB' },
  ])

  const handleGenerateReport = () => {
    const newReport = {
      id: Date.now(),
      name: `Custom Report ${reports.length + 1}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      size: '1.1 MB'
    }
    setReports([newReport, ...reports])
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 flex-1 w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gradient-primary">Reports</h1>
          <p className="text-color-text-muted mt-1">Generate and download performance reports.</p>
        </div>
        <button className="btn-pro flex items-center gap-2 px-5 py-2.5" onClick={handleGenerateReport}>
          <FiFileText className="w-5 h-5" />
          <span>Generate Report</span>
        </button>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-color-border-card">
          <h3 className="font-semibold text-lg text-color-text-primary">Recent Reports</h3>
        </div>
        <div className="divide-y divide-color-border-card">
          {reports.map((report, i) => (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}
              key={report.id} 
              className="p-6 flex items-center justify-between hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
                  <FiFileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium text-color-text-primary">{report.name}</h4>
                  <p className="text-sm text-color-text-muted">{report.date} • {report.size}</p>
                </div>
              </div>
              <button className="p-2 text-color-text-muted hover:text-indigo-500 transition-colors bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 rounded-lg cursor-pointer">
                <FiDownload className="w-5 h-5" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Reports
