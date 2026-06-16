import { FiArrowUpRight, FiUsers, FiEye, FiMousePointer, FiShare2, FiDownload, FiCalendar } from 'react-icons/fi'
import { motion } from 'framer-motion'
import KpiCard from '../../components/cards/KpiCard'
import MultiLineChart from '../../components/charts/MultiLineChart'
import TrafficBarChart from '../../components/charts/TrafficBarChart'
import AudienceDoughnutChart from '../../components/charts/AudienceDoughnutChart'
import { usePostStore } from '../../store/usePostStore'

const Metrics = () => {
  const { posts } = usePostStore()

  // Calculate metrics dynamically
  const publishedPosts = posts.filter(p => p.status === 'Published')
  const totalEngagement = publishedPosts.reduce((acc, p) => acc + (parseInt(p.likes) || 0) + (parseInt(p.comments) || 0) + (parseInt(p.shares) || 0), 0)
  const totalShares = publishedPosts.reduce((acc, p) => acc + (parseInt(p.shares) || 0), 0)
  const avgEngagementRate = publishedPosts.length > 0 ? ((totalEngagement / publishedPosts.length) / 100).toFixed(1) + '%' : '0%'
  const totalImpressions = (totalEngagement * 25).toLocaleString()
  const metrics = [
    {
      title: 'Total Impressions',
      value: totalImpressions,
      trend: '+14.5%',
      isPositive: true,
      icon: FiEye,
    },
    {
      title: 'Engagement Rate',
      value: avgEngagementRate,
      trend: '+1.2%',
      isPositive: true,
      icon: FiMousePointer,
    },
    {
      title: 'Profile Visits',
      value: (totalEngagement * 3.2).toLocaleString(),
      trend: '-2.4%',
      isPositive: false,
      icon: FiUsers,
    },
    {
      title: 'Total Shares',
      value: totalShares.toLocaleString(),
      trend: '+8.4%',
      isPositive: true,
      icon: FiShare2,
    },
  ]

  const topPosts = [...publishedPosts]
    .sort((a, b) => {
      const engA = (parseInt(a.likes) || 0) + (parseInt(a.comments) || 0) + (parseInt(a.shares) || 0)
      const engB = (parseInt(b.likes) || 0) + (parseInt(b.comments) || 0) + (parseInt(b.shares) || 0)
      return engB - engA
    })
    .slice(0, 5)
    .map(p => ({
      id: p.id,
      content: p.content,
      platform: p.platform,
      views: ((parseInt(p.likes) || 0) * 12).toLocaleString(),
      engagement: (((parseInt(p.likes) || 0) + (parseInt(p.comments) || 0)) / 100).toFixed(1) + '%',
      date: new Date(p.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }))

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 w-full">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gradient-primary tracking-tight">Analytics Overview</h1>
          <p className="text-color-text-muted mt-1">Deep dive into your social media performance metrics.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 glass-card text-color-text-primary hover:bg-white/5 transition-colors shadow-sm">
            <FiCalendar className="w-4 h-4" />
            <span>Last 30 Days</span>
          </button>
          <button className="btn-pro flex items-center gap-2 px-4 py-2">
            <FiDownload className="w-4 h-4" />
            <span className="hidden sm:inline">Export Report</span>
          </button>
        </div>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <KpiCard {...metric} />
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Trend Chart */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-color-text-primary">Engagement Trends</h3>
              <p className="text-sm text-color-text-muted">Likes, comments, and shares over time</p>
            </div>
            <select className="bg-color-bg-secondary border border-color-border-card text-color-text-primary rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/50">
              <option>All Platforms</option>
              <option>Twitter</option>
              <option>Instagram</option>
              <option>LinkedIn</option>
            </select>
          </div>
          <div className="h-[300px]">
            <MultiLineChart />
          </div>
        </div>

        {/* Audience Breakdown */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-color-text-primary">Audience</h3>
              <p className="text-sm text-color-text-muted">Demographic breakdown</p>
            </div>
          </div>
          <div className="h-[300px] flex items-center justify-center">
            <AudienceDoughnutChart />
          </div>
        </div>
      </div>

      {/* Secondary Charts & Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic Sources */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-color-text-primary">Traffic Sources</h3>
              <p className="text-sm text-color-text-muted">Organic vs Paid traffic</p>
            </div>
          </div>
          <div className="h-[300px]">
            <TrafficBarChart />
          </div>
        </div>

        {/* Top Performing Posts Table */}
        <div className="glass-card p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-color-text-primary">Top Performing Posts</h3>
              <p className="text-sm text-color-text-muted">Based on engagement rate</p>
            </div>
            <button className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium">
              View All
            </button>
          </div>
          
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-sm text-color-text-secondary">
              <thead className="text-xs uppercase bg-color-bg-secondary text-color-text-muted">
                <tr>
                  <th className="px-4 py-3 font-medium rounded-l-lg">Post Content</th>
                  <th className="px-4 py-3 font-medium">Platform</th>
                  <th className="px-4 py-3 font-medium">Views</th>
                  <th className="px-4 py-3 font-medium rounded-r-lg">Eng. Rate</th>
                </tr>
              </thead>
              <tbody>
                {topPosts.map((post) => (
                  <tr key={post.id} className="border-b border-color-border-card last:border-0 hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 font-medium text-color-text-primary max-w-[200px] truncate">
                      {post.content}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium
                        ${post.platform === 'Twitter' ? 'bg-sky-100 text-sky-700 dark:bg-sky-500/10 dark:text-sky-400' : ''}
                        ${post.platform === 'Instagram' ? 'bg-pink-100 text-pink-700 dark:bg-pink-500/10 dark:text-pink-400' : ''}
                        ${post.platform === 'LinkedIn' ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400' : ''}
                        ${post.platform === 'YouTube' ? 'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400' : ''}
                      `}>
                        {post.platform}
                      </span>
                    </td>
                    <td className="px-4 py-3">{post.views}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                        <FiArrowUpRight className="w-3.5 h-3.5" />
                        {post.engagement}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Metrics
