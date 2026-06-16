import { memo } from 'react'
import { motion } from 'framer-motion'
import { RiArrowUpLine, RiArrowDownLine } from 'react-icons/ri'

const KpiCard = ({ title, value, trend, isPositive, icon: Icon, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass-card p-6 rounded-2xl relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-gradient-primary opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity duration-500"></div>
      
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-color-text-muted mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-color-text-primary tracking-tight">{value}</h3>
        </div>
        <div className="p-3 bg-white/5 dark:bg-black/10 rounded-xl text-indigo-500 group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-6 h-6" />
        </div>
      </div>
      
      <div className="mt-4 flex items-center text-sm">
        <span className={`flex items-center px-2 py-0.5 rounded-full font-medium ${
          isPositive ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-[#EF4444]/10 text-[#EF4444]'
        }`}>
          {isPositive ? <RiArrowUpLine className="w-4 h-4 mr-1" /> : <RiArrowDownLine className="w-4 h-4 mr-1" />}
          {trend}
        </span>
        <span className="ml-2 text-color-text-muted text-xs">vs last month</span>
      </div>

      {/* Sparkline placeholder */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-primary opacity-20"></div>
    </motion.div>
  )
}

export default memo(KpiCard)
