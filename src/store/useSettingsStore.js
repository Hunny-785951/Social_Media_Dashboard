import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useSettingsStore = create(
  persist(
    (set) => ({
      profileData: {
        firstName: 'Alex',
        lastName: 'Morgan',
        email: 'alex.morgan@example.com',
        bio: 'Digital marketing specialist and content creator based in New York.',
      },
      notifications: {
        emailAlerts: true,
        pushNotifications: false,
        weeklyReports: true,
      },
      preferences: {
        language: 'English (United States)',
        timezone: 'Pacific Time (PT) - Los Angeles',
        dateFormat: 'MM/DD/YYYY (12/31/2026)',
      },
      updateProfileData: (data) => set((state) => ({ profileData: { ...state.profileData, ...data } })),
      toggleNotification: (key) => set((state) => ({ 
        notifications: { ...state.notifications, [key]: !state.notifications[key] } 
      })),
      updatePreferences: (data) => set((state) => ({ preferences: { ...state.preferences, ...data } })),
    }),
    {
      name: 'settings-storage',
    }
  )
)
