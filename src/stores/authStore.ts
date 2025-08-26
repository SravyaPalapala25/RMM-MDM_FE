import { IUser } from '@/utils/types'
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

interface IAuthStore {
  user: IUser | null
  token: string | null
  setUser: (user: IUser) => void
  setToken: (token: string) => void
  removeUser: () => void
  removeToken: () => void
}

const useAuthStore = create<IAuthStore>()(
  devtools(
    (set) => ({
      user: null,
      token: null,
      setUser: (user: IUser) => set({ user }),
      setToken: (token: string) => set({ token }),
      removeUser: () => set({ user: null }),
      removeToken: () => set({ token: null }),
    }),
    {
      name: 'auth-store',
    },
  ),
)

export default useAuthStore
