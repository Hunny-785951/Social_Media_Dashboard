import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight, FiPlus, FiMoreHorizontal } from 'react-icons/fi'
import { RiInstagramLine, RiTwitterXLine, RiLinkedinBoxLine } from 'react-icons/ri'
import {
  format, addMonths, subMonths, startOfMonth, endOfMonth,
  startOfWeek, endOfWeek, isSameMonth, isSameDay, addDays,
  isToday
} from 'date-fns'

import { usePostStore } from '../../store/usePostStore'

// Helper for mock data since we might not have subDays imported
function subDays(date, amount) {
  const d = new Date(date)
  d.setDate(d.getDate() - amount)
  return d
}

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())

  const { posts } = usePostStore()

  // Use dynamic scheduled posts from the store
  const scheduledPosts = posts
    .filter(p => p.status === 'Scheduled')
    .map(p => {
      // Create date objects. For mock data, we might have strings or timestamps.
      // If time string exists like "Tomorrow, 10:00 AM", we generate a date around that
      // Or just map createdAt.
      let postDate = new Date()

      // Basic mock parsing for the time strings to make them appear on calendar
      if (p.time && p.time.toLowerCase().includes('tomorrow')) {
        postDate = addDays(new Date(), 1)
      } else if (p.time && p.time.toLowerCase().includes('friday')) {
        postDate = addDays(new Date(), 3)
      } else if (p.createdAt) {
        postDate = new Date(p.createdAt)
      }

      return {
        id: p.id,
        date: postDate,
        platform: p.platform,
        title: p.content ? p.content.substring(0, 20) + '...' : 'Draft Post',
        time: p.time || '10:00 AM'
      }
    })

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1))
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1))
  const jumpToToday = () => {
    setCurrentDate(new Date())
    setSelectedDate(new Date())
  }

  // Calendar generation logic
  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(monthStart)
  const startDate = startOfWeek(monthStart)
  const endDate = endOfWeek(monthEnd)

  const dateFormat = "MMMM yyyy"
  const days = []

  let day = startDate

  while (day <= endDate) {
    days.push(day)
    day = addDays(day, 1)
  }

  const getPlatformIcon = (platform) => {
    switch (platform) {
      case 'Instagram': return <RiInstagramLine className="w-3.5 h-3.5 text-pink-500" />
      case 'Twitter': return <RiTwitterXLine className="w-3.5 h-3.5 text-slate-800 dark:text-slate-200" />
      case 'LinkedIn': return <RiLinkedinBoxLine className="w-3.5 h-3.5 text-blue-600" />
      default: return null
    }
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 flex-1 w-full flex flex-col min-h-0">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gradient-primary">Content Calendar</h1>
          <p className="text-color-text-muted mt-1">Plan and schedule your upcoming social media posts.</p>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={jumpToToday} className="px-4 py-2 bg-white/5 border border-color-border-card rounded-lg text-sm font-medium text-color-text-primary hover:bg-white/10 transition-colors shadow-sm">
            Today
          </button>
          <button className="btn-pro flex items-center gap-2">
            <FiPlus className="w-5 h-5" />
            <span className="hidden sm:inline">Schedule Post</span>
          </button>
        </div>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden flex flex-col flex-1 shadow-xl shadow-indigo-500/5">

        {/* Calendar Header Control */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-color-border-card bg-white/5 backdrop-blur-md">
          <h2 className="text-xl font-bold text-color-text-primary">
            {format(currentDate, dateFormat)}
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={prevMonth}
              className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-color-text-muted hover:text-color-text-primary transition-colors"
            >
              <FiChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextMonth}
              className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-color-text-muted hover:text-color-text-primary transition-colors"
            >
              <FiChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Days of week header */}
        <div className="grid grid-cols-7 border-b border-color-border-card bg-white/5">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(dayName => (
            <div key={dayName} className="py-3 text-center text-xs font-semibold text-color-text-muted uppercase tracking-wider">
              {dayName}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 auto-rows-fr flex-1 bg-color-border-card gap-px">
          <AnimatePresence mode="popLayout">
            {days.map((day) => {
              const cloneDay = day
              const isSelected = isSameDay(day, selectedDate)
              const isCurrentMonth = isSameMonth(day, monthStart)
              const isTodayDate = isToday(day)

              // Find posts for this day
              const dayPosts = scheduledPosts.filter(post => isSameDay(post.date, day))

              return (
                <div
                  key={day.toString()}
                  onClick={() => setSelectedDate(cloneDay)}
                  className={`min-h-[120px] p-2 transition-colors cursor-pointer flex flex-col
                    ${isCurrentMonth ? 'bg-color-bg-primary' : 'bg-black/20'}
                    ${isSelected ? 'ring-2 ring-inset ring-color-text-secondary bg-color-text-secondary/5' : 'hover:bg-white/5'}
                  `}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={`flex items-center justify-center w-7 h-7 rounded-full text-sm font-medium
                      ${isTodayDate ? 'bg-gradient-primary text-white shadow-md' :
                        isSelected ? 'bg-color-text-secondary/10 text-color-text-primary' :
                          isCurrentMonth ? 'text-color-text-primary' : 'text-color-text-muted'
                      }
                    `}>
                      {format(day, 'd')}
                    </span>
                    {dayPosts.length > 0 && (
                      <button className="text-color-text-muted hover:text-color-text-primary p-1 opacity-0 group-hover:opacity-100">
                        <FiMoreHorizontal />
                      </button>
                    )}
                  </div>

                  <div className="flex-1 overflow-y-auto hide-scrollbar space-y-1.5">
                    {dayPosts.slice(0, 3).map(post => (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={post.id}
                        className={`text-xs px-2 py-1.5 rounded-md border truncate flex items-center gap-1.5 glass-card border-l-[3px] text-color-text-primary
                          ${post.platform === 'Instagram' ? 'border-l-pink-500' :
                            post.platform === 'Twitter' ? 'border-l-color-text-primary' :
                              'border-l-blue-500'
                          }
                        `}
                      >
                        {getPlatformIcon(post.platform)}
                        <span className="truncate font-medium">{post.title}</span>
                      </motion.div>
                    ))}
                    {dayPosts.length > 3 && (
                      <div className="text-xs text-color-text-muted text-center font-medium py-1">
                        +{dayPosts.length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

export default Calendar
