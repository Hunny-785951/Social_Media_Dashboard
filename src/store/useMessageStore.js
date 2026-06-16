import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useMessageStore = create(
  persist(
    (set) => ({
      conversations: [
        {
          id: 1,
          name: 'Sarah Jenkins',
          avatar: '/images/img_56a40793.jpg',
          platform: 'Twitter',
          lastMessage: 'Thanks! I will check out the new design system tomorrow.',
          time: '10:42 AM',
          unread: 2,
          isOnline: true
        },
        {
          id: 2,
          name: 'Marketing Team',
          avatar: '/images/img_6ca42f85.jpg',
          platform: 'LinkedIn',
          lastMessage: 'Are we still on for the Q3 campaign review?',
          time: 'Yesterday',
          unread: 0,
          isOnline: false
        },
        {
          id: 3,
          name: 'David Chen',
          avatar: '/images/img_58a726e5.jpg',
          platform: 'Instagram',
          lastMessage: 'Loved the recent post about the glassmorphism UI!',
          time: 'Tue',
          unread: 0,
          isOnline: true
        },
        {
          id: 4,
          name: 'Emma Watson',
          avatar: '/images/img_aa8004b2.jpg',
          platform: 'Twitter',
          lastMessage: 'Can you share the high-res assets?',
          time: 'Mon',
          unread: 1,
          isOnline: false
        },
        {
          id: 5,
          name: 'Design Agency Co.',
          avatar: '/images/img_34be8747.jpg',
          platform: 'LinkedIn',
          lastMessage: 'We have sent the final invoice for the branding project.',
          time: 'Last week',
          unread: 0,
          isOnline: true
        }
      ],
      messages: {
        1: [
          { id: 1, senderId: 1, text: 'Hi there! I loved the recent updates to the dashboard.', time: '10:30 AM', isMe: false },
          { id: 2, senderId: 'me', text: 'Thank you Sarah! We have been working hard on perfecting the premium feel.', time: '10:32 AM', isMe: true },
          { id: 3, senderId: 1, text: 'It really shows. The subtle glow effects and the unified color palette are fantastic.', time: '10:35 AM', isMe: false },
          { id: 4, senderId: 'me', text: 'I am glad you noticed! Let me know if you want early access to the new dark mode beta.', time: '10:38 AM', isMe: true },
          { id: 5, senderId: 1, text: 'Yes please! That would be amazing.', time: '10:40 AM', isMe: false },
          { id: 6, senderId: 1, text: 'Thanks! I will check out the new design system tomorrow.', time: '10:42 AM', isMe: false }
        ]
      },
      addMessage: (chatId, message) => set((state) => {
        const chatMessages = state.messages[chatId] || []
        
        // Also update the conversation's last message
        const updatedConversations = state.conversations.map(c => 
          c.id === chatId 
            ? { ...c, lastMessage: message.text, time: message.time, unread: message.isMe ? 0 : c.unread + 1 }
            : c
        )

        return {
          messages: {
            ...state.messages,
            [chatId]: [...chatMessages, message]
          },
          conversations: updatedConversations
        }
      }),
      markAsRead: (chatId) => set((state) => ({
        conversations: state.conversations.map(c => 
          c.id === chatId ? { ...c, unread: 0 } : c
        )
      }))
    }),
    {
      name: 'messages-storage',
    }
  )
)
