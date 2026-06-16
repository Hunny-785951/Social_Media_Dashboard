import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const usePostStore = create(
  persist(
    (set) => ({
      posts: [
        {
          id: 1,
          status: 'Published',
          platform: 'Instagram',
          author: 'Design Team',
          time: '2 hours ago',
          content: 'Exploring the new glassmorphism trends for 2026. What do you think about these glowing borders? ✨ #design #uiux',
          image: '/images/img_5190bf60.jpg',
          likes: '1.2k',
          comments: '84',
          shares: '24',
          createdAt: Date.now() - 2 * 60 * 60 * 1000
        },
        {
          id: 2,
          status: 'Scheduled',
          platform: 'Twitter',
          author: 'Marketing',
          time: 'Tomorrow, 10:00 AM',
          content: 'We are thrilled to announce our new integration partnership! Stay tuned for more details tomorrow. 🚀 #partnership #growth',
          image: null,
          likes: '-',
          comments: '-',
          shares: '-',
          createdAt: Date.now() - 5 * 60 * 60 * 1000
        },
        {
          id: 3,
          status: 'Drafts',
          platform: 'LinkedIn',
          author: 'HR Dept',
          time: 'Last edited: 2 days ago',
          content: 'Meet our new team members! We are growing fast and looking for more talented individuals to join us. Check out our careers page.',
          image: '/images/img_829df60c.jpg',
          likes: '-',
          comments: '-',
          shares: '-',
          createdAt: Date.now() - 48 * 60 * 60 * 1000
        },
        {
          id: 4,
          status: 'Published',
          platform: 'Twitter',
          author: 'Product Team',
          time: '1 day ago',
          content: 'Version 2.4 is now live! Experience lightning-fast load times and a completely revamped dashboard. Link in bio! ⚡',
          image: '/images/img_090bb565.jpg',
          likes: '450',
          comments: '32',
          shares: '105',
          createdAt: Date.now() - 24 * 60 * 60 * 1000
        },
        {
          id: 5,
          status: 'Scheduled',
          platform: 'Instagram',
          author: 'Design Team',
          time: 'Friday, 3:00 PM',
          content: 'Sneak peek at our upcoming dark mode design system. The contrast is completely dialed in. 🌙',
          image: '/images/img_a17e02da.jpg',
          likes: '-',
          comments: '-',
          shares: '-',
          createdAt: Date.now() - 12 * 60 * 60 * 1000
        },
        {
          id: 6,
          status: 'Published',
          platform: 'LinkedIn',
          author: 'CEO',
          time: '3 days ago',
          content: 'Reflecting on Q3 performance. Incredibly proud of what the team has achieved in such a short amount of time.',
          image: null,
          likes: '890',
          comments: '124',
          shares: '56',
          createdAt: Date.now() - 72 * 60 * 60 * 1000
        }
      ],
      addPost: (post) => set((state) => ({
        posts: [{ ...post, id: Date.now(), createdAt: Date.now() }, ...state.posts]
      })),
      deletePost: (id) => set((state) => ({
        posts: state.posts.filter(p => p.id !== id)
      })),
      updatePost: (id, updatedData) => set((state) => ({
        posts: state.posts.map(p => p.id === id ? { ...p, ...updatedData } : p)
      }))
    }),
    {
      name: 'posts-storage',
    }
  )
)
