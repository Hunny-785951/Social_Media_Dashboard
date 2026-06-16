import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  RiDashboardLine, 
  RiBarChartBoxLine, 
  RiEditLine, 
  RiCalendarLine, 
  RiMessage3Line, 
  RiSettings4Line,
  RiGroupLine,
  RiFileChartLine,
  RiMegaphoneLine,
  RiInstagramLine,
  RiFacebookCircleLine,
  RiLinkedinBoxLine,
  RiTwitterXLine
} from 'react-icons/ri'

const MAIN_LINKS = [
  { name: 'Dashboard', path: '/dashboard', icon: RiDashboardLine },
  { name: 'Metrics', path: '/metrics', icon: RiBarChartBoxLine },
  { name: 'Posts', path: '/posts', icon: RiEditLine },
  { name: 'Calendar', path: '/calendar', icon: RiCalendarLine, badge: 12 },
  { name: 'Messages', path: '/messages', icon: RiMessage3Line, badge: 18 },
]

const WORKSPACE_LINKS = [
  { name: 'Campaigns', path: '/campaigns', icon: RiMegaphoneLine },
  { name: 'Audience', path: '/audience', icon: RiGroupLine },
  { name: 'Reports', path: '/reports', icon: RiFileChartLine },
]

const ACCOUNTS = [
  { name: 'Instagram', icon: RiInstagramLine, status: 'connected' },
  { name: 'Facebook', icon: RiFacebookCircleLine, status: 'connected' },
  { name: 'LinkedIn', icon: RiLinkedinBoxLine, status: 'connected' },
  { name: 'Twitter/X', icon: RiTwitterXLine, status: 'disconnected' },
]

const Sidebar = () => {
  return (
    <motion.aside 
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-64 h-full glass-card border-l-0 border-t-0 border-b-0 rounded-none flex flex-col z-20 hidden md:flex"
    >
      <div className="p-5">
        <h1 className="text-2xl font-bold text-gradient-primary tracking-tight">Social Media Dashboard</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-6 hide-scrollbar">
        {/* Main Menu */}
        <div>

          <nav className="space-y-1">
            {MAIN_LINKS.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center px-3 py-2 rounded-lg transition-colors group relative ${
                    isActive 
                      ? 'bg-gradient-primary text-white font-medium shadow-md shadow-indigo-500/20' 
                      : 'text-color-text-secondary hover:bg-white/5 dark:hover:bg-white/10 hover:text-color-text-primary'
                  }`
                }
              >
                <item.icon className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
                <span>{item.name}</span>
                {item.badge && (
                  <span className="ml-auto bg-white/20 px-2 py-0.5 rounded-full text-xs font-medium">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Workspace Menu */}
        <div>
          <p className="px-2 text-xs font-semibold text-color-text-muted uppercase tracking-wider mb-2">Workspace</p>
          <nav className="space-y-1">
            {WORKSPACE_LINKS.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `w-full flex items-center px-3 py-2 rounded-lg transition-colors group ${
                    isActive 
                      ? 'bg-gradient-primary text-white font-medium shadow-md shadow-indigo-500/20' 
                      : 'text-color-text-secondary hover:bg-white/5 dark:hover:bg-white/10 hover:text-color-text-primary'
                  }`
                }
              >
                <item.icon className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Connected Accounts */}
        <div>
          <p className="px-2 text-xs font-semibold text-color-text-muted uppercase tracking-wider mb-2">Accounts</p>
          <div className="space-y-1.5 px-2">
            {ACCOUNTS.map((account) => (
              <div key={account.name} className="flex items-center justify-between text-sm text-color-text-secondary">
                <div className="flex items-center">
                  <account.icon className="w-4 h-4 mr-2" />
                  <span>{account.name}</span>
                </div>
                <div className={`w-2 h-2 rounded-full ${account.status === 'connected' ? 'bg-[#10B981]' : 'bg-[#EF4444]'}`} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-color-border-card">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center px-3 py-2 rounded-lg transition-colors group ${
              isActive 
                ? 'bg-gradient-primary text-white font-medium shadow-md shadow-indigo-500/20' 
                : 'text-color-text-secondary hover:bg-white/5 dark:hover:bg-white/10 hover:text-color-text-primary'
            }`
          }
        >
          <RiSettings4Line className="w-5 h-5 mr-3 group-hover:rotate-45 transition-transform duration-300" />
          <span>Settings</span>
        </NavLink>
      </div>
    </motion.aside>
  )
}

export default Sidebar
