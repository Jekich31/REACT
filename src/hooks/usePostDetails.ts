import { useEffect, useState } from 'react'
import { API_BASE, type Post, type User } from '../types/blog'

export function usePostDetails(selectedPostId: number | null) {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)
  const [author, setAuthor] = useState<User | null>(null)
  const [detailsLoading, setDetailsLoading] = useState(false)

  useEffect(() => {
    if (selectedPostId === null) {
      setSelectedPost(null)
      setAuthor(null)
      return
    }

    const controller = new AbortController()

    async function fetchPostAndAuthor() {
      setDetailsLoading(true)
      try {
        const postRes = await fetch(`${API_BASE}/posts/${selectedPostId}`, {
          signal: controller.signal,
        })
        if (!postRes.ok) {
          throw new Error(`HTTP ${postRes.status}`)
        }
        const postData: Post = await postRes.json()
        setSelectedPost(postData)

        const userRes = await fetch(`${API_BASE}/users/${postData.userId}`, {
          signal: controller.signal,
        })
        if (!userRes.ok) {
          throw new Error(`HTTP ${userRes.status}`)
        }
        const userData: User = await userRes.json()
        setAuthor(userData)
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }
        console.error('Помилка завантаження деталей поста або автора:', error)
      } finally {
        if (!controller.signal.aborted) {
          setDetailsLoading(false)
        }
      }
    }

    fetchPostAndAuthor()

    return () => {
      controller.abort()
    }
  }, [selectedPostId])

  return { selectedPost, author, detailsLoading }
}