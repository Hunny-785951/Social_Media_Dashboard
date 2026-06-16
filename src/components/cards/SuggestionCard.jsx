import { motion } from 'framer-motion'
import { RiSparklingFill, RiArrowRightSLine } from 'react-icons/ri'

const SuggestionCard = ({ title, description, actionText }) => {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="p-4 rounded-xl bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 border border-white/5 relative overflow-hidden group cursor-pointer"
    >
      <div className="absolute top-0 right-0 -mt-2 -mr-2 w-16 h-16 bg-gradient-primary opacity-20 blur-xl rounded-full group-hover:opacity-40 transition-opacity"></div>
      
      <div className="flex items-start mb-2">
        <div className="p-1.5 bg-gradient-primary rounded-lg mr-3 shadow-lg shadow-purple-500/20">
          <RiSparklingFill className="w-4 h-4 text-white" />
        </div>
        <h4 className="font-semibold text-color-text-primary text-sm pt-1">{title}</h4>
      </div>
      
      <p className="text-xs text-color-text-secondary pl-10 mb-3">{description}</p>
      
      <div className="pl-10 flex items-center text-xs font-medium text-indigo-400 group-hover:text-indigo-300 transition-colors">
        {actionText} <RiArrowRightSLine className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
      </div>
    </motion.div>
  )
}

export default SuggestionCard
