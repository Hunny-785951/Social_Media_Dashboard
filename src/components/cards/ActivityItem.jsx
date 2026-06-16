import { motion } from 'framer-motion'

const ActivityItem = ({ title, time, icon: Icon, colorClass, isLast }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex relative"
    >
      {!isLast && (
        <div className="absolute top-8 bottom-0 left-[19px] w-[2px] bg-color-border-card"></div>
      )}
      
      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10 ${colorClass}`}>
        <Icon className="w-5 h-5" />
      </div>
      
      <div className="ml-4 pb-6">
        <p className="text-sm font-medium text-color-text-primary">{title}</p>
        <p className="text-xs text-color-text-muted mt-1">{time}</p>
      </div>
    </motion.div>
  )
}

export default ActivityItem
