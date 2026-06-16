import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiCloseLine, RiImageAddLine, RiCalendarLine, RiTimeLine } from 'react-icons/ri'
import { usePostStore } from '../../store/usePostStore'
import { useSettingsStore } from '../../store/useSettingsStore'

const NewPostModal = ({ isOpen, onClose }) => {
  const { addPost } = usePostStore()
  const { profileData } = useSettingsStore()
  
  const [content, setContent] = useState('')
  const [selectedPlatforms, setSelectedPlatforms] = useState(['Instagram'])

  const platforms = ['Instagram', 'Facebook', 'LinkedIn', 'Twitter/X', 'TikTok']

  const togglePlatform = (p) => {
    if (selectedPlatforms.includes(p)) {
      setSelectedPlatforms(selectedPlatforms.filter(item => item !== p))
    } else {
      setSelectedPlatforms([...selectedPlatforms, p])
    }
  }

  const handleCreatePost = (status) => {
    if (!content.trim()) return;
    
    selectedPlatforms.forEach(platform => {
      addPost({
        status: status,
        platform: platform,
        author: `${profileData.firstName} ${profileData.lastName}`,
        time: status === 'Drafts' ? 'Just now' : 'Scheduled',
        content: content,
        image: null,
        likes: '0',
        comments: '0',
        shares: '0'
      })
    })
    setContent('')
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-color-bg-secondary border border-color-border-card rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            <div className="flex justify-between items-center px-6 py-4 border-b border-color-border-card">
              <h2 className="text-xl font-bold text-color-text-primary">Create New Post</h2>
              <button onClick={onClose} className="text-color-text-muted hover:text-color-text-primary transition-colors">
                <RiCloseLine className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Platforms */}
              <div>
                <label className="block text-sm font-medium text-color-text-secondary mb-2">Select Platforms</label>
                <div className="flex flex-wrap gap-2">
                  {platforms.map(p => (
                    <button
                      key={p}
                      onClick={() => togglePlatform(p)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        selectedPlatforms.includes(p)
                          ? 'bg-gradient-primary text-white shadow-md shadow-indigo-500/20'
                          : 'bg-white/5 text-color-text-secondary hover:bg-white/10'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Caption */}
              <div>
                <label className="block text-sm font-medium text-color-text-secondary mb-2">Caption</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="What do you want to share?"
                  className="w-full h-32 p-4 bg-white/5 border border-color-border-card rounded-xl text-color-text-primary placeholder-color-text-muted focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                />
                <div className="flex justify-end mt-1">
                  <span className={`text-xs ${content.length > 280 ? 'text-red-500' : 'text-color-text-muted'}`}>
                    {content.length}/280
                  </span>
                </div>
              </div>

              {/* Media Upload */}
              <div>
                <label className="block text-sm font-medium text-color-text-secondary mb-2">Media</label>
                <div className="border-2 border-dashed border-color-border-card rounded-xl p-8 flex flex-col items-center justify-center text-color-text-muted hover:bg-white/5 transition-colors cursor-pointer group">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <RiImageAddLine className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-medium text-color-text-primary">Click or drag media here</p>
                  <p className="text-xs mt-1">Supports JPG, PNG, MP4</p>
                </div>
              </div>

              {/* Scheduler */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-color-text-secondary mb-2">Date</label>
                  <div className="relative">
                    <RiCalendarLine className="absolute left-3 top-1/2 transform -translate-y-1/2 text-color-text-muted" />
                    <input type="date" className="w-full pl-10 pr-3 py-2 bg-white/5 border border-color-border-card rounded-xl text-color-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-color-text-secondary mb-2">Time</label>
                  <div className="relative">
                    <RiTimeLine className="absolute left-3 top-1/2 transform -translate-y-1/2 text-color-text-muted" />
                    <input type="time" className="w-full pl-10 pr-3 py-2 bg-white/5 border border-color-border-card rounded-xl text-color-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-color-border-card flex justify-end space-x-3 bg-black/10">
              <button onClick={onClose} className="px-5 py-2.5 rounded-xl text-sm font-medium text-color-text-secondary hover:bg-white/10 transition-colors">
                Cancel
              </button>
              <button onClick={() => handleCreatePost('Drafts')} className="px-5 py-2.5 rounded-xl text-sm font-medium bg-white/10 text-color-text-primary hover:bg-white/20 transition-colors">
                Save Draft
              </button>
              <button onClick={() => handleCreatePost('Scheduled')} className="px-5 py-2.5 rounded-xl text-sm font-medium bg-gradient-primary text-white shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all">
                Schedule
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default NewPostModal
