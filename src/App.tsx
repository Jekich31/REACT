import { useState } from 'react'
import { CreatePostForm } from './components/CreatePostForm'
import { PostDetailsPanel } from './components/PostDetailsPanel'
import { PostList } from './components/PostList'
import { usePostDetails } from './hooks/usePostDetails'
import { API_BASE, type Post } from './types/blog'
import './index.css'

function App() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(false)
  const [listError, setListError] = useState<string | null>(null)
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null)

  const { selectedPost, author, detailsLoading } = usePostDetails(selectedPostId)

  async function loadPosts() {
    setLoading(true)
    setListError(null)

    try {
      const response = await fetch(`${API_BASE}/posts?_limit=10`)
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: не вдалося завантажити пости`)
      }
      const data: Post[] = await response.json()
      setPosts(data)
    } catch (error) {
      setListError(error instanceof Error ? error.message : 'Помилка завантаження')
    } finally {
      setLoading(false)
    }
  }

  function handlePostCreated(newPost: Post) {
    setPosts((prev) => [newPost, ...prev])
  }

  return (
    <div className="page-shell">
      <header className="card page-header">
        <div className="header-badges">
          <span className="badge badge--primary">Домашнє завдання №9</span>
          <span className="badge">Fetch API · React Hook Form · AbortController</span>
        </div>
        <h1 className="page-title">Панель керування блогом</h1>
        <p className="page-subtitle">
          Робота з JSONPlaceholder (
          <code className="code-inline">https://jsonplaceholder.typicode.com</code>
          ): завантаження постів, створення, видалення та перегляд деталей автора.
        </p>
      </header>

      <main className="dashboard-grid">
        <div className="stack">
          <CreatePostForm onPostCreated={handlePostCreated} />
          <PostList
            posts={posts}
            selectedPostId={selectedPostId}
            loading={loading}
            error={listError}
            onLoadPosts={loadPosts}
            onSelectPost={setSelectedPostId}
          />
        </div>

        <PostDetailsPanel
          selectedPost={selectedPost}
          author={author}
          loading={detailsLoading}
        />
      </main>
    </div>
  )
}

export default App