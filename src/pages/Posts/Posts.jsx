import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiPlus, FiFilter, FiSearch } from 'react-icons/fi'
import PostCard from '../../components/cards/PostCard'
import NewPostModal from '../../components/modals/NewPostModal'
import { usePostStore } from '../../store/usePostStore'

const Posts = () => {
  const [activeTab, setActiveTab] = useState('All')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const tabs = ['All', 'Published', 'Scheduled', 'Drafts']
  
  const { posts } = usePostStore()

  const filteredPosts = activeTab === 'All' 
    ? posts 
    : posts.filter(post => post.status === activeTab)

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 flex-1 w-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-3xl font-bold tracking-tight text-color-text-primary">Content Management</h1>
          <p className="text-color-text-muted mt-1">Create, schedule, and manage your social media posts.</p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 glass-card text-color-text-primary transition-colors shadow-sm">
            <FiFilter className="w-4 h-4" />
            <span className="hidden sm:inline">Filter</span>
          </button>
          <button onClick={() => setIsModalOpen(true)} className="btn-pro flex items-center gap-2 px-5 py-2.5">
            <FiPlus className="w-5 h-5" />
            <span>Create Post</span>
          </button>
        </motion.div>
      </div>

      {/* Tabs & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-color-bg-secondary p-1 rounded-xl border border-color-border-card">
        <div className="flex overflow-x-auto hide-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab 
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm' 
                  : 'text-color-text-muted hover:text-color-text-primary hover:bg-white/5'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <div className="relative px-1 sm:px-0 sm:pr-2 pb-1 sm:pb-0">
          <div className="absolute inset-y-0 left-0 sm:left-3 pl-4 sm:pl-0 flex items-center pointer-events-none">
            <FiSearch className="text-color-text-muted w-4 h-4" />
          </div>
          <input 
            type="text" 
            placeholder="Search posts..." 
            className="w-full sm:w-64 bg-transparent border-none focus:ring-0 text-sm text-color-text-primary placeholder-color-text-muted pl-10 py-2 outline-none"
          />
        </div>
      </div>

      {/* Posts Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredPosts.map((post, index) => (
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
            key={post.id}
            className="relative group"
          >
            {/* Status Badge */}
            <div className="absolute top-4 right-4 z-10">
              <span className={`px-2.5 py-1 text-xs font-semibold rounded-full backdrop-blur-md shadow-sm border ${
                post.status === 'Published' ? 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20' :
                post.status === 'Scheduled' ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20' :
                'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20'
              }`}>
                {post.status}
              </span>
            </div>
            
            {/* We wrap PostCard to provide spacing if it has an image or not, PostCard handles its own layout, but we injected a status badge above it */}
            <div className="h-full">
              <PostCard {...post} />
            </div>
          </motion.div>
        ))}
        
        {filteredPosts.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
              <FiSearch className="w-8 h-8 text-color-text-muted" />
            </div>
            <h3 className="text-lg font-medium text-color-text-primary mb-1">No posts found</h3>
            <p className="text-color-text-muted max-w-sm">
              You don't have any posts with the status "{activeTab}". Try changing the filter or create a new post.
            </p>
            <button 
              onClick={() => setActiveTab('All')}
              className="mt-6 text-indigo-500 hover:text-indigo-400 font-medium"
            >
              View all posts
            </button>
          </div>
        )}
      </motion.div>

      <NewPostModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}

export default Posts
