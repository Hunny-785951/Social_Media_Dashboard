import { RiHeartLine, RiChat3Line, RiShareForwardLine, RiMore2Fill, RiInstagramLine, RiTwitterXLine, RiLinkedinBoxLine } from 'react-icons/ri'
import { motion } from 'framer-motion'

const PostCard = ({ author, time, content, image, likes, comments, shares, platform }) => {
  let PlatformIcon = RiInstagramLine;
  if (platform === 'Twitter') PlatformIcon = RiTwitterXLine;
  if (platform === 'LinkedIn') PlatformIcon = RiLinkedinBoxLine;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card p-4 sm:p-6 rounded-2xl group hover:shadow-indigo-500/10"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-white/10 overflow-hidden">
              <img src="/profile.png" alt="avatar" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-color-bg-primary rounded-full p-0.5">
              <PlatformIcon className="w-3.5 h-3.5 text-indigo-500" />
            </div>
          </div>
          <div>
            <h4 className="font-medium text-sm text-color-text-primary">{author}</h4>
            <span className="text-xs text-color-text-muted">{time}</span>
          </div>
        </div>
        <button className="text-color-text-muted hover:text-color-text-primary">
          <RiMore2Fill className="w-5 h-5" />
        </button>
      </div>

      <p className="text-sm text-color-text-secondary mb-4 line-clamp-2">{content}</p>

      {image && (
        <div className="w-full h-40 rounded-xl overflow-hidden mb-4 bg-black/10">
          <img src={image} alt="Post media" className="w-full h-full object-cover" />
        </div>
      )}

      <div className="flex items-center space-x-6 text-color-text-muted">
        <button className="flex items-center space-x-2 hover:text-pink-500 transition-colors">
          <RiHeartLine className="w-4 h-4" />
          <span className="text-xs font-medium">{likes}</span>
        </button>
        <button className="flex items-center space-x-2 hover:text-blue-500 transition-colors">
          <RiChat3Line className="w-4 h-4" />
          <span className="text-xs font-medium">{comments}</span>
        </button>
        <button className="flex items-center space-x-2 hover:text-green-500 transition-colors">
          <RiShareForwardLine className="w-4 h-4" />
          <span className="text-xs font-medium">{shares}</span>
        </button>
      </div>
      
      {/* Hidden actions that reveal on hover */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button className="px-4 py-2 bg-indigo-500 text-white rounded-lg text-sm font-medium shadow-lg hover:bg-indigo-600 transition-colors">
          Boost Post
        </button>
      </div>
    </motion.div>
  )
}

export default PostCard
