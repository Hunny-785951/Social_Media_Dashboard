import KpiCard from '../../components/cards/KpiCard'
import { 
  RiGroupLine, RiHeartPulseLine, RiRadarLine, RiMouseLine,
  RiInstagramLine, RiCheckDoubleLine, RiRocketLine, RiUserSmileLine,
  RiTimeLine, RiMore2Fill
} from 'react-icons/ri'
import { motion } from 'framer-motion'
import MultiLineChart from '../../components/charts/MultiLineChart'
import AudienceDoughnutChart from '../../components/charts/AudienceDoughnutChart'
import PostCard from '../../components/cards/PostCard'
import SuggestionCard from '../../components/cards/SuggestionCard'
import ActivityItem from '../../components/cards/ActivityItem'
import { usePostStore } from '../../store/usePostStore'

const Dashboard = () => {
  const { posts } = usePostStore()
  
  // Calculate dynamic KPIs based on posts
  const totalFollowers = 125000 // Base value
  const totalEngagement = posts.reduce((acc, p) => acc + (parseInt(p.likes) || 0) + (parseInt(p.comments) || 0) + (parseInt(p.shares) || 0), 0)
  const avgEngagementRate = posts.length > 0 ? ((totalEngagement / posts.length) / 100).toFixed(1) + '%' : '0%'
  const totalReach = (totalEngagement * 15).toLocaleString()
  const totalClicks = (totalEngagement * 2.5).toLocaleString()

  const kpiData = [
    { title: 'Followers', value: '125,000', trend: '14%', isPositive: true, icon: RiGroupLine },
    { title: 'Engagement', value: avgEngagementRate, trend: '3.2%', isPositive: true, icon: RiHeartPulseLine },
    { title: 'Reach', value: totalReach, trend: '18%', isPositive: true, icon: RiRadarLine },
    { title: 'Clicks', value: totalClicks, trend: '9%', isPositive: true, icon: RiMouseLine },
  ]

  // Dynamic top posts (sort by total engagement)
  const topPosts = [...posts]
    .filter(p => p.status === 'Published')
    .sort((a, b) => {
      const engA = (parseInt(a.likes) || 0) + (parseInt(a.comments) || 0) + (parseInt(a.shares) || 0)
      const engB = (parseInt(b.likes) || 0) + (parseInt(b.comments) || 0) + (parseInt(b.shares) || 0)
      return engB - engA
    })
    .slice(0, 1)

  // Dynamic scheduled posts (sort by closest time)
  const scheduledPosts = posts
    .filter(p => p.status === 'Scheduled')
    .slice(0, 2)

  const activities = [
    { id: 1, title: 'Post Published on Instagram', time: '10 mins ago', icon: RiCheckDoubleLine, colorClass: 'bg-green-500/10 text-green-500' },
    { id: 2, title: 'Summer Campaign Started', time: '2 hours ago', icon: RiRocketLine, colorClass: 'bg-indigo-500/10 text-indigo-500' },
    { id: 3, title: 'Reached 125k Followers', time: '5 hours ago', icon: RiUserSmileLine, colorClass: 'bg-pink-500/10 text-pink-500' },
  ]

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-3xl font-bold tracking-tight text-gradient-primary">Dashboard Overview</h1>
          <p className="text-color-text-muted mt-1">Welcome back! Here's what's happening with your accounts today.</p>
        </motion.div>
      </div>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <KpiCard key={kpi.title} {...kpi} delay={index * 0.1} />
        ))}
      </div>

      {/* Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card h-[400px] p-6 rounded-2xl lg:col-span-2 flex flex-col"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-color-text-primary">Engagement & Reach</h3>
            <select className="bg-white/5 border border-color-border-card text-color-text-secondary rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="flex-1 w-full min-h-0">
            <MultiLineChart />
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass-card h-[400px] p-6 rounded-2xl flex flex-col"
        >
          <h3 className="font-semibold text-color-text-primary mb-4">Audience Split</h3>
          <div className="flex-1 w-full min-h-0">
            <AudienceDoughnutChart />
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Posts & AI Suggestions */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-color-text-primary">Top Performing Posts</h3>
              <button className="text-sm text-indigo-500 hover:text-indigo-400">View All</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {topPosts.map(post => <PostCard key={post.id} {...post} />)}
              
              {/* AI Suggestions Widget */}
              <div className="glass-card p-6 rounded-2xl flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-color-text-primary">AI Suggestions</h3>
                </div>
                <div className="space-y-3 flex-1">
                  <SuggestionCard title="Best time to post" description="Your audience is most active at 6 PM on Thursdays." actionText="Schedule for 6 PM" />
                  <SuggestionCard title="Trending Hashtag" description="#DesignTrends2026 is trending among your followers." actionText="Create post" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sidebar widgets */}
        <div className="space-y-6">
          {/* Scheduled Posts Panel */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card p-6 rounded-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-color-text-primary">Scheduled</h3>
              <button className="text-color-text-muted hover:text-color-text-primary"><RiMore2Fill /></button>
            </div>
            <div className="space-y-4">
              {scheduledPosts.length === 0 ? (
                <p className="text-sm text-color-text-muted">No scheduled posts.</p>
              ) : (
                scheduledPosts.map(item => (
                  <div key={item.id} className="flex items-start justify-between border-b border-color-border-card pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="text-sm font-medium text-color-text-primary line-clamp-1">{item.content}</p>
                      <div className="flex items-center text-xs text-color-text-muted mt-1 space-x-2">
                        <span className="text-indigo-400">{item.platform}</span>
                        <span>•</span>
                        <span className="flex items-center"><RiTimeLine className="mr-1" />{item.time || 'Pending'}</span>
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-md font-medium bg-orange-500/10 text-orange-500">
                      Scheduled
                    </span>
                  </div>
                ))
              )}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="glass-card p-6 rounded-2xl">
            <h3 className="font-semibold text-color-text-primary mb-6">Recent Activity</h3>
            <div className="pl-2">
              {activities.map((activity, idx) => (
                <ActivityItem key={activity.id} {...activity} isLast={idx === activities.length - 1} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
