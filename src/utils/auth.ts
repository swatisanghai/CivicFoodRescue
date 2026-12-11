
export interface User {
  id: number
  name: string
  email: string
  role: 'donor' | 'recipient' | 'volunteer' | 'admin'
}

export const getToken = (): string | null => {
  return localStorage.getItem('token')
}

export const getUser = (): User | null => {
  const user = localStorage.getItem('user')

  if (!user) {
    return null
  }

  try {
    return JSON.parse(user) as User
  } catch {
    return null
  }
}

export const isAuthenticated = (): boolean => {
  return Boolean(getToken() && getUser())
}

export const logout = (): void => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}
