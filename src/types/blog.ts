export interface Post {
  userId: number
  id: number
  title: string
  body: string
}

export interface User {
  id: number
  name: string
  email: string
}

export interface PostFormValues {
  title: string
  body: string
}

export const API_BASE = 'https://jsonplaceholder.typicode.com'