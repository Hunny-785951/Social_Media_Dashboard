import { motion } from 'framer-motion'

const PageLoader = () => {
  return (
    <div className="flex-1 w-full h-full min-h-[50vh] flex flex-col items-center justify-center">
      <div className="relative flex items-center justify-center">
        {/* Outer glowing ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="w-16 h-16 rounded-full border-4 border-transparent border-t-color-text-secondary border-r-color-text-secondary opacity-40"
        />
        {/* Inner solid ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="absolute w-10 h-10 rounded-full border-4 border-transparent border-t-indigo-500 border-l-indigo-500"
        />
        {/* Center dot */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
          className="absolute w-3 h-3 bg-gradient-primary rounded-full shadow-[0_0_10px_rgba(154,140,152,0.8)]"
        />
      </div>
      <motion.p
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        className="mt-6 text-sm font-medium text-color-text-muted tracking-widest uppercase"
      >
        Loading
      </motion.p>
    </div>
  )
}

export default PageLoader
