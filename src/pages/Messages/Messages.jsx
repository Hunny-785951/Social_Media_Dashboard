import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSearch, FiMoreVertical, FiPaperclip, FiSend, FiImage, FiSmile, FiPhone, FiVideo } from 'react-icons/fi'
import { RiInstagramLine, RiTwitterXLine, RiLinkedinBoxLine } from 'react-icons/ri'
import { useMessageStore } from '../../store/useMessageStore'

const Messages = () => {
  const [activeChat, setActiveChat] = useState(1)
  const [messageText, setMessageText] = useState('')
  const { conversations, messages, addMessage, markAsRead } = useMessageStore()
  const messagesList = messages[activeChat] || []

  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messagesList, isTyping])

  // Mark as read when selecting a chat
  useEffect(() => {
    markAsRead(activeChat)
  }, [activeChat, markAsRead])

  const getPlatformIcon = (platform) => {
    switch (platform) {
      case 'Instagram': return <RiInstagramLine className="w-3.5 h-3.5 text-pink-500" />
      case 'Twitter': return <RiTwitterXLine className="w-3.5 h-3.5 text-color-text-primary" />
      case 'LinkedIn': return <RiLinkedinBoxLine className="w-3.5 h-3.5 text-blue-600" />
      default: return null
    }
  }

  const activeUser = conversations.find(c => c.id === activeChat)

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!messageText.trim()) return

    const now = new Date()
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    const userMessageText = messageText

    // Add user message
    const newUserMsg = { id: Date.now(), senderId: 'me', text: userMessageText, time: timeStr, isMe: true }
    addMessage(activeChat, newUserMsg)
    setMessageText('')
    setIsTyping(true)

    try {
      // Call the Python backend
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: userMessageText })
      })

      const data = await response.json()

      const replyTime = new Date()
      const replyTimeStr = replyTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

      const botReply = {
        id: Date.now() + 1,
        senderId: activeChat,
        text: data.reply || "I couldn't process that response.",
        time: replyTimeStr,
        isMe: false
      }

      addMessage(activeChat, botReply)
    } catch (error) {
      console.error("Error communicating with Python bot:", error)
      const errorReply = {
        id: Date.now() + 1,
        senderId: activeChat,
        text: "Error: Could not connect to Python backend. Please make sure the Flask server is running on port 5000.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: false
      }
      addMessage(activeChat, errorReply)
    } finally {
      setIsTyping(false)
    }
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto flex-1 w-full flex flex-col min-h-0">
      {/* Header */}
      <div className="mb-6 shrink-0">
        <h1 className="text-3xl font-bold tracking-tight text-gradient-primary">Messages</h1>
        <p className="text-color-text-muted mt-1">Manage your multi-platform social conversations.</p>
      </div>

      {/* Main Chat Interface */}
      <div className="flex-1 glass-card rounded-2xl overflow-hidden flex shadow-xl shadow-indigo-500/5 min-h-0">

        {/* Left Sidebar - Conversations List */}
        <div className="w-full md:w-80 lg:w-96 border-r border-color-border-card flex flex-col bg-white/5 backdrop-blur-md">
          {/* Search */}
          <div className="p-4 border-b border-color-border-card">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-color-text-muted w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="Search messages..."
                className="w-full bg-white/5 border border-transparent focus:border-indigo-500/50 rounded-xl text-sm text-color-text-primary placeholder-color-text-muted pl-10 py-2.5 outline-none transition-colors"
              />
            </div>
          </div>

          {/* Conversations */}
          <div className="flex-1 overflow-y-auto">
            {conversations.map((chat) => (
              <div
                key={chat.id}
                onClick={() => setActiveChat(chat.id)}
                className={`flex items-center gap-4 p-4 cursor-pointer transition-colors border-l-[3px] ${activeChat === chat.id
                  ? 'border-color-text-primary glass-card'
                  : 'border-transparent hover:bg-white/5'
                  }`}
              >
                <div className="relative flex-shrink-0">
                  <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full object-cover" />
                  {chat.isOnline && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-slate-900 rounded-full"></div>
                  )}
                  <div className="absolute -top-1 -left-1 bg-white/10 rounded-full p-0.5 shadow-sm">
                    {getPlatformIcon(chat.platform)}
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <h4 className="text-sm font-semibold text-color-text-primary truncate">{chat.name}</h4>
                    <span className="text-xs text-color-text-muted whitespace-nowrap ml-2">{chat.time}</span>
                  </div>
                  <p className={`text-sm truncate ${chat.unread > 0 ? 'text-color-text-primary font-medium' : 'text-color-text-muted'}`}>
                    {chat.lastMessage}
                  </p>
                </div>

                {chat.unread > 0 && (
                  <div className="flex-shrink-0 w-5 h-5 bg-gradient-primary rounded-full flex items-center justify-center shadow-md">
                    <span className="text-[10px] font-bold text-white">{chat.unread}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Section - Active Chat */}
        <div className="hidden md:flex flex-col flex-1 bg-color-bg-primary/50 relative">

          {/* Chat Header */}
          <div className="flex items-center justify-between p-4 border-b border-color-border-card bg-white/5 backdrop-blur-md z-10">
            <div className="flex items-center gap-3">
              <img src={activeUser.avatar} alt={activeUser.name} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <h3 className="text-sm font-semibold text-color-text-primary flex items-center gap-2">
                  {activeUser.name}
                  <span className="px-1.5 py-0.5 bg-white/10 rounded text-[10px] text-color-text-muted font-medium uppercase tracking-wider flex items-center gap-1">
                    {getPlatformIcon(activeUser.platform)} {activeUser.platform}
                  </span>
                </h3>
                <p className="text-xs text-green-500 font-medium">
                  {activeUser.isOnline ? 'Online now' : 'Offline'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button className="p-2 text-color-text-muted hover:text-color-text-primary hover:bg-white/10 rounded-lg transition-colors">
                <FiPhone className="w-5 h-5" />
              </button>
              <button className="p-2 text-color-text-muted hover:text-color-text-primary hover:bg-white/10 rounded-lg transition-colors">
                <FiVideo className="w-5 h-5" />
              </button>
              <div className="w-px h-6 bg-color-border-card mx-1"></div>
              <button className="p-2 text-color-text-muted hover:text-color-text-primary hover:bg-white/10 rounded-lg transition-colors">
                <FiMoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Chat Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
            <AnimatePresence>
              {messagesList.map((msg) => (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  key={msg.id}
                  className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 max-w-[75%] ${msg.isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                    {!msg.isMe && (
                      <img src={activeUser.avatar} alt="avatar" className="w-8 h-8 rounded-full object-cover flex-shrink-0 mt-auto" />
                    )}
                    <div className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'}`}>
                      <div className={`px-4 py-2.5 rounded-2xl shadow-sm text-sm ${msg.isMe
                        ? 'bg-gradient-primary text-white rounded-br-sm shadow-md'
                        : 'glass-card text-color-text-primary rounded-bl-sm'
                        }`}>
                        {msg.text}
                      </div>
                      <span className="text-[10px] text-color-text-muted mt-1 px-1">{msg.time}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="flex justify-start"
              >
                <div className="flex gap-3 max-w-[75%] flex-row">
                  <img src={activeUser.avatar} alt="avatar" className="w-8 h-8 rounded-full object-cover flex-shrink-0 mt-auto" />
                  <div className="glass-card rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0 }} className="w-1.5 h-1.5 bg-color-text-muted rounded-full" />
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }} className="w-1.5 h-1.5 bg-color-text-muted rounded-full" />
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }} className="w-1.5 h-1.5 bg-color-text-muted rounded-full" />
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Area */}
          <div className="p-4 border-t border-color-border-card bg-white/5 backdrop-blur-md">
            <form onSubmit={handleSendMessage} className="flex items-end gap-2">
              <button type="button" className="p-2.5 text-color-text-muted hover:text-color-text-primary transition-colors flex-shrink-0">
                <FiPaperclip className="w-5 h-5" />
              </button>
              <div className="flex-1 glass-card focus-within:ring-2 focus-within:ring-color-text-secondary rounded-2xl flex items-center pr-2 transition-all">
                <input
                  type="text"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Type a message..."
                  className="w-full bg-transparent border-none focus:ring-0 text-sm text-color-text-primary placeholder-color-text-muted px-4 py-3 outline-none"
                />
                <button type="button" className="p-2 text-color-text-muted hover:text-color-text-primary transition-colors flex-shrink-0">
                  <FiSmile className="w-5 h-5" />
                </button>
                <button type="button" className="p-2 text-color-text-muted hover:text-color-text-primary transition-colors flex-shrink-0">
                  <FiImage className="w-5 h-5" />
                </button>
              </div>
              <button
                type="submit"
                disabled={!messageText.trim()}
                className="p-3 bg-gradient-primary hover:scale-105 disabled:hover:scale-100 disabled:opacity-50 text-white rounded-full transition-all shadow-md flex-shrink-0"
              >
                <FiSend className="w-5 h-5" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Messages
