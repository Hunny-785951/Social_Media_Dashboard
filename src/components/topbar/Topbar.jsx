import { useState } from 'react'
import { RiSearchLine, RiNotification3Line, RiMoonLine, RiSunLine, RiAddLine } from 'react-icons/ri'
import { useThemeStore } from '../../store/useThemeStore'
import NewPostModal from '../modals/NewPostModal'

const Topbar = () => {
  const { isDarkMode, toggleTheme } = useThemeStore()
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <header className="h-20 px-4 md:px-8 flex items-center justify-between z-10">
        
        {/* Search Bar */}
        <div className="flex-1 max-w-md hidden md:flex items-center">
          <div className="relative w-full group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-color-text-muted group-focus-within:text-indigo-500 transition-colors">
              <RiSearchLine className="h-5 w-5" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2.5 border border-color-border-card rounded-xl leading-5 bg-black/5 dark:bg-white/5 text-color-text-primary placeholder-color-text-muted focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all backdrop-blur-sm sm:text-sm"
              placeholder="Search accounts, campaigns, or posts..."
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4 md:space-x-6 ml-auto">
          
          {/* Live Indicator */}
          <div className="hidden md:flex items-center bg-[#10B981]/10 px-3 py-1.5 rounded-full border border-[#10B981]/20">
            <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse mr-2"></div>
            <span className="text-xs font-semibold text-[#10B981] tracking-wide">LIVE</span>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-color-text-secondary hover:text-color-text-primary hover:bg-white/10 transition-colors"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <RiSunLine className="w-5 h-5" /> : <RiMoonLine className="w-5 h-5" />}
          </button>

          {/* Notification */}
          <button className="relative p-2 rounded-full text-color-text-secondary hover:text-color-text-primary hover:bg-white/10 transition-colors">
            <RiNotification3Line className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 block w-2 h-2 rounded-full bg-[#EF4444] ring-2 ring-color-bg-primary"></span>
          </button>

          {/* Create Button */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="hidden sm:flex items-center px-4 py-2 bg-gradient-primary text-white rounded-xl font-medium shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all"
          >
            <RiAddLine className="w-5 h-5 mr-1" />
            Create
          </button>

          {/* User Profile */}
          <div className="flex items-center cursor-pointer pl-2">
            <img
              className="h-10 w-10 rounded-xl object-cover border border-color-border-card"
              src="/profile.png"
              alt="User profile"
            />
          </div>

        </div>
      </header>

      <NewPostModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}

export default Topbar
