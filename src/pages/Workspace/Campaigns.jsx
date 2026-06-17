import { motion } from 'framer-motion'
import { FiTarget, FiTrendingUp, FiCalendar } from 'react-icons/fi'
import { useState } from 'react'

const Campaigns = () => {
  const [campaigns, setCampaigns] = useState([
    { id: 1, title: 'Summer Launch 2026', status: 'Active', progress: 75, spent: '$4,200', budget: '$5,000' },
    { id: 2, title: 'Q3 Retargeting', status: 'Active', progress: 40, spent: '$1,200', budget: '$3,000' },
    { id: 3, title: 'Black Friday Prep', status: 'Draft', progress: 0, spent: '$0', budget: '$10,000' },
  ])

  const handleNewCampaign = () => {
    const newCamp = {
      id: Date.now(),
      title: `New Campaign ${campaigns.length + 1}`,
      status: 'Draft',
      progress: 0,
      spent: '$0',
      budget: '$5,000'
    }
    setCampaigns([newCamp, ...campaigns])
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 flex-1 w-full flex flex-col">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gradient-primary">Campaigns</h1>
          <p className="text-color-text-muted mt-1">Manage and track your marketing campaigns.</p>
        </div>
        <button className="btn-pro flex items-center gap-2 px-5 py-2.5" onClick={handleNewCampaign}>
          <FiTarget className="w-5 h-5" />
          <span>New Campaign</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {campaigns.map((camp, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={camp.id} 
            className="glass-card p-6 rounded-2xl flex flex-col space-y-4"
          >
            <div className="flex justify-between items-start">
              <h3 className="font-semibold text-lg text-color-text-primary">{camp.title}</h3>
              <span className={`px-2 py-1 text-xs font-semibold rounded-md ${camp.status === 'Active' ? 'bg-green-500/20 text-green-500' : 'bg-slate-500/20 text-slate-500'}`}>
                {camp.status}
              </span>
            </div>
            
            <div className="space-y-1">
              <div className="flex justify-between text-sm text-color-text-secondary">
                <span>Progress</span>
                <span>{camp.progress}%</span>
              </div>
              <div className="w-full h-2 bg-black/20 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-primary" style={{ width: `${camp.progress}%` }}></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-color-border-card">
              <div>
                <p className="text-xs text-color-text-muted">Spent</p>
                <p className="font-semibold text-color-text-primary">{camp.spent}</p>
              </div>
              <div>
                <p className="text-xs text-color-text-muted">Budget</p>
                <p className="font-semibold text-color-text-primary">{camp.budget}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Campaigns
