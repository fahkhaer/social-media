export type User = {
  id: number
  name: string
  username: string
  email: string
  phone: string
  avatarUrl: string | null
}

export type LoginResponse = {
  success: boolean
  message: string
  data: {
    token: string
    user: User
  }
}
