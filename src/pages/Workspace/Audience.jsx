import { motion } from 'framer-motion'
import { FiUsers, FiMapPin, FiPieChart } from 'react-icons/fi'
import AudienceDoughnutChart from '../../components/charts/AudienceDoughnutChart'

const Audience = () => {
  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 flex-1 w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gradient-primary">Audience Insights</h1>
          <p className="text-color-text-muted mt-1">Understand your followers and their demographics.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6 rounded-2xl">
          <h3 className="font-semibold text-lg text-color-text-primary mb-6 flex items-center gap-2">
            <FiPieChart className="text-indigo-500" /> Platform Split
          </h3>
          <div className="h-64">
            <AudienceDoughnutChart />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6 rounded-2xl flex flex-col justify-center">
          <h3 className="font-semibold text-lg text-color-text-primary mb-6 flex items-center gap-2">
            <FiMapPin className="text-pink-500" /> Top Locations
          </h3>
          <div className="space-y-4">
            {[
              { city: 'New York, USA', percentage: 32 },
              { city: 'London, UK', percentage: 24 },
              { city: 'Toronto, CA', percentage: 18 },
              { city: 'Sydney, AU', percentage: 12 },
            ].map((loc, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="text-color-text-secondary">{loc.city}</span>
                <div className="flex items-center gap-3 w-1/2">
                  <div className="w-full h-1.5 bg-black/20 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-primary" style={{ width: `${loc.percentage}%` }}></div>
                  </div>
                  <span className="text-sm text-color-text-primary font-medium w-8 text-right">{loc.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Audience
