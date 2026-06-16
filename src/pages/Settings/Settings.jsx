import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  RiUser3Line, 
  RiNotification3Line, 
  RiLinksLine,
  RiCheckLine,
  RiSettings3Line,
  RiShieldKeyholeLine,
  RiBankCardLine,
  RiSmartphoneLine,
  RiLockPasswordLine
} from 'react-icons/ri'
import { useThemeStore } from '../../store/useThemeStore'
import { useSettingsStore } from '../../store/useSettingsStore'

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile')
  const { isDarkMode, toggleTheme } = useThemeStore()
  
  const [isSaving, setIsSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  // Use global store
  const { 
    profileData, updateProfileData, 
    notifications, toggleNotification,
    preferences, updatePreferences
  } = useSettingsStore()

  // Local state just for editing before save (optional, but good for forms)
  // To keep it simple and instantly reactive, we'll bind inputs to local state and push on save.
  const [localProfile, setLocalProfile] = useState(profileData)
  const [localPrefs, setLocalPrefs] = useState(preferences)

  const handleSaveProfile = (e) => {
    e.preventDefault()
    setIsSaving(true)
    updateProfileData(localProfile)
    
    // Simulate API delay
    setTimeout(() => {
      setIsSaving(false)
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 3000)
    }, 600)
  }

  const handleSavePrefs = () => {
    updatePreferences(localPrefs)
    alert("Preferences saved!")
  }

  const handleProfileChange = (e) => {
    const { name, value } = e.target
    setLocalProfile(prev => ({ ...prev, [name]: value }))
  }

  const handlePrefChange = (e) => {
    const { name, value } = e.target
    setLocalPrefs(prev => ({ ...prev, [name]: value }))
  }

  const tabs = [
    { id: 'profile', label: 'Profile Settings', icon: RiUser3Line, desc: 'Manage your personal information' },
    { id: 'preferences', label: 'Preferences', icon: RiSettings3Line, desc: 'Language, timezone, and formatting' },
    { id: 'security', label: 'Security', icon: RiShieldKeyholeLine, desc: 'Passwords and authentication' },
    { id: 'notifications', label: 'Notifications', icon: RiNotification3Line, desc: 'Control your alert preferences' },
    { id: 'integrations', label: 'Integrations', icon: RiLinksLine, desc: 'Connect third-party accounts' },
    { id: 'billing', label: 'Billing & Plan', icon: RiBankCardLine, desc: 'Manage your subscription' },
  ]

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto w-full flex-1 flex flex-col min-h-0">
      
      {/* Header */}
      <div className="mb-8 shrink-0">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-3xl font-bold tracking-tight text-color-text-primary">Settings</h1>
          <p className="text-color-text-muted mt-1">Manage your account preferences and configurations.</p>
        </motion.div>
      </div>

      <div className="flex flex-col md:flex-row gap-8 flex-1 min-h-0">
        
        {/* Sidebar Menu */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="w-full md:w-64 lg:w-72 shrink-0 space-y-2"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center text-left px-4 py-3 rounded-xl transition-all ${
                activeTab === tab.id 
                  ? 'bg-gradient-primary text-white shadow-md' 
                  : 'bg-transparent text-color-text-secondary hover:bg-white/50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <tab.icon className={`w-5 h-5 mr-3 ${activeTab === tab.id ? 'text-white' : 'text-color-text-muted'}`} />
              <div>
                <div className="font-medium">{tab.label}</div>
              </div>
            </button>
          ))}
        </motion.div>

        {/* Content Area */}
        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, x: 20 }} 
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
          className="flex-1 glass-card p-6 md:p-8 rounded-2xl overflow-y-auto"
        >
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="max-w-2xl">
              <h2 className="text-xl font-semibold text-color-text-primary mb-6">Profile Information</h2>
              
              <div className="flex items-center gap-6 mb-8">
                <div className="relative">
                  <img src="/profile.png" alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-white dark:border-slate-800 shadow-md" />
                  <button type="button" className="absolute bottom-0 right-0 bg-gradient-primary hover:scale-105 text-white p-1.5 rounded-full shadow-lg transition-all border-2 border-white dark:border-slate-800">
                    <RiUser3Line className="w-4 h-4" />
                  </button>
                </div>
                <div>
                  <h3 className="font-medium text-color-text-primary">Profile Photo</h3>
                  <p className="text-sm text-color-text-muted mt-1 mb-2">Recommended: Square image, at least 400x400px.</p>
                  <div className="flex gap-2">
                    <button type="button" className="px-3 py-1.5 bg-white/10 border border-color-border-card rounded-lg text-sm font-medium text-color-text-primary hover:hover:bg-white/10 transition-colors">
                      Change
                    </button>
                    <button type="button" className="px-3 py-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg text-sm font-medium transition-colors">
                      Remove
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-color-text-primary mb-2">First Name</label>
                  <input 
                    type="text" 
                    name="firstName"
                    value={localProfile.firstName}
                    onChange={handleProfileChange}
                    className="w-full bg-white/5 border border-color-border-card focus:border-indigo-500 rounded-xl px-4 py-2.5 text-color-text-primary outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-color-text-primary mb-2">Last Name</label>
                  <input 
                    type="text" 
                    name="lastName"
                    value={localProfile.lastName}
                    onChange={handleProfileChange}
                    className="w-full bg-white/5 border border-color-border-card focus:border-indigo-500 rounded-xl px-4 py-2.5 text-color-text-primary outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-color-text-primary mb-2">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  value={localProfile.email}
                  onChange={handleProfileChange}
                  className="w-full bg-white/5 border border-color-border-card focus:border-indigo-500 rounded-xl px-4 py-2.5 text-color-text-primary outline-none transition-colors"
                />
              </div>

              <div className="mb-8">
                <label className="block text-sm font-medium text-color-text-primary mb-2">Bio</label>
                <textarea 
                  name="bio"
                  value={localProfile.bio}
                  onChange={handleProfileChange}
                  rows="4"
                  className="w-full bg-white/5 border border-color-border-card focus:border-indigo-500 rounded-xl px-4 py-2.5 text-color-text-primary outline-none transition-colors resize-none"
                ></textarea>
                <p className="text-xs text-color-text-muted mt-2">Brief description for your public profile.</p>
              </div>

              <div className="flex items-center gap-4">
                <button 
                  type="submit" 
                  disabled={isSaving}
                  className="btn-pro min-w-[140px] flex items-center justify-center disabled:opacity-70 disabled:hover:scale-100"
                >
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
                {saveSuccess && (
                  <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center text-green-500 text-sm font-medium">
                    <RiCheckLine className="w-5 h-5 mr-1" />
                    Saved successfully
                  </motion.div>
                )}
              </div>
            </form>
          )}

          {/* Preferences Tab */}
          {activeTab === 'preferences' && (
            <div className="max-w-2xl">
              <h2 className="text-xl font-semibold text-color-text-primary mb-6">Regional Preferences</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-color-text-primary mb-2">Display Language</label>
                  <select name="language" value={localPrefs.language} onChange={handlePrefChange} className="w-full bg-white/5 border border-color-border-card focus:border-indigo-500 rounded-xl px-4 py-2.5 text-color-text-primary outline-none transition-colors appearance-none">
                    <option>English (United States)</option>
                    <option>English (United Kingdom)</option>
                    <option>Spanish (Español)</option>
                    <option>French (Français)</option>
                    <option>German (Deutsch)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-color-text-primary mb-2">Timezone</label>
                  <select name="timezone" value={localPrefs.timezone} onChange={handlePrefChange} className="w-full bg-white/5 border border-color-border-card focus:border-indigo-500 rounded-xl px-4 py-2.5 text-color-text-primary outline-none transition-colors appearance-none">
                    <option>Pacific Time (PT) - Los Angeles</option>
                    <option>Eastern Time (ET) - New York</option>
                    <option>Greenwich Mean Time (GMT) - London</option>
                    <option>Central European Time (CET) - Paris</option>
                    <option>India Standard Time (IST) - New Delhi</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-color-text-primary mb-2">Date Format</label>
                  <select name="dateFormat" value={localPrefs.dateFormat} onChange={handlePrefChange} className="w-full bg-white/5 border border-color-border-card focus:border-indigo-500 rounded-xl px-4 py-2.5 text-color-text-primary outline-none transition-colors appearance-none">
                    <option>MM/DD/YYYY (12/31/2026)</option>
                    <option>DD/MM/YYYY (31/12/2026)</option>
                    <option>YYYY-MM-DD (2026-12-31)</option>
                  </select>
                </div>
                
                <div className="pt-4">
                  <button onClick={handleSavePrefs} className="btn-pro">
                    Save Preferences
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="max-w-2xl">
              <h2 className="text-xl font-semibold text-color-text-primary mb-6">Security & Authentication</h2>
              
              <div className="bg-white/5 rounded-2xl p-6 border border-color-border-card mb-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                    <RiLockPasswordLine className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div className="flex-1 w-full">
                    <h3 className="font-medium text-color-text-primary text-lg">Change Password</h3>
                    <p className="text-sm text-color-text-muted mb-4">Update your password regularly to keep your account secure.</p>
                    
                    <div className="space-y-4">
                      <input type="password" placeholder="Current Password" className="w-full bg-white/5 border border-color-border-card rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-500" />
                      <input type="password" placeholder="New Password" className="w-full bg-white/5 border border-color-border-card rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-500" />
                      <input type="password" placeholder="Confirm New Password" className="w-full bg-white/5 border border-color-border-card rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-500" />
                      <button className="px-4 py-2 bg-color-text-primary text-color-bg-primary rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">Update Password</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 rounded-2xl p-6 border border-color-border-card">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-500/20 flex items-center justify-center flex-shrink-0">
                      <RiSmartphoneLine className="w-5 h-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <h3 className="font-medium text-color-text-primary">Two-Factor Authentication (2FA)</h3>
                      <p className="text-sm text-color-text-muted">Add an extra layer of security to your account.</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-400 dark:hover:bg-indigo-500/20 font-medium rounded-lg text-sm transition-colors">
                    Enable
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Billing Tab */}
          {activeTab === 'billing' && (
            <div className="max-w-2xl">
              <h2 className="text-xl font-semibold text-color-text-primary mb-6">Billing & Subscription</h2>
              
              {/* Current Plan Card */}
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-500/20 mb-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                  <RiBankCardLine className="w-32 h-32" />
                </div>
                <div className="relative z-10">
                  <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-semibold tracking-wider uppercase backdrop-blur-md">Current Plan</span>
                  <h3 className="text-3xl font-bold mt-4 mb-1">Pro Agency</h3>
                  <p className="text-indigo-100 mb-6">$99.00 / month • Renews on July 15, 2026</p>
                  
                  <div className="flex items-center gap-3">
                    <button className="px-5 py-2.5 bg-white text-indigo-600 font-medium rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
                      Upgrade Plan
                    </button>
                    <button className="px-5 py-2.5 bg-indigo-500/30 hover:bg-indigo-500/50 border border-indigo-400/30 text-white font-medium rounded-xl transition-colors backdrop-blur-md">
                      Cancel
                    </button>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <h3 className="font-medium text-color-text-primary mb-4">Payment Method</h3>
              <div className="flex items-center justify-between p-5 bg-white/10 border border-color-border-card rounded-xl shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center border border-color-border-card">
                    <span className="font-bold text-color-text-secondary text-xs italic">VISA</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-color-text-primary text-sm">Visa ending in 4242</h4>
                    <p className="text-xs text-color-text-muted mt-0.5">Expires 12/28</p>
                  </div>
                </div>
                <button className="text-sm font-medium text-indigo-500 hover:text-indigo-400">Edit</button>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="max-w-2xl">
              <h2 className="text-xl font-semibold text-color-text-primary mb-6">Notification Preferences</h2>
              
              <div className="space-y-4">
                {[
                  { key: 'emailAlerts', title: 'Email Alerts', desc: 'Receive daily summary emails' },
                  { key: 'pushNotifications', title: 'Push Notifications', desc: 'Get instant alerts on your desktop' },
                  { key: 'weeklyReports', title: 'Weekly Analytics Reports', desc: 'Receive detailed PDF reports every Monday' }
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between bg-white/5 p-4 rounded-xl border border-color-border-card">
                    <div>
                      <h3 className="font-medium text-color-text-primary">{item.title}</h3>
                      <p className="text-sm text-color-text-muted mt-0.5">{item.desc}</p>
                    </div>
                    <button
                      onClick={() => toggleNotification(item.key)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        notifications[item.key] ? 'bg-gradient-primary' : 'bg-color-border-card'
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        notifications[item.key] ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Integrations Tab */}
          {activeTab === 'integrations' && (
            <div className="max-w-2xl">
              <h2 className="text-xl font-semibold text-color-text-primary mb-6">Connected Accounts</h2>
              
              <div className="space-y-4">
                {[
                  { name: 'Instagram', status: 'Connected', color: 'text-pink-500' },
                  { name: 'Twitter / X', status: 'Not Connected', color: 'text-color-text-primary' },
                  { name: 'LinkedIn', status: 'Connected', color: 'text-blue-600' },
                ].map((account) => (
                  <div key={account.name} className="flex items-center justify-between p-5 bg-white/10 border border-color-border-card rounded-xl shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center ${account.color}`}>
                        <RiLinksLine className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-medium text-color-text-primary">{account.name}</h3>
                        <p className={`text-xs mt-0.5 font-medium ${account.status === 'Connected' ? 'text-green-500' : 'text-color-text-muted'}`}>
                          {account.status}
                        </p>
                      </div>
                    </div>
                    <button className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      account.status === 'Connected' 
                        ? 'bg-white/10 text-color-text-primary hover:bg-white/20'
                        : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:hover:bg-indigo-500/20'
                    }`}>
                      {account.status === 'Connected' ? 'Disconnect' : 'Connect'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          
        </motion.div>
      </div>
    </div>
  )
}

export default Settings
