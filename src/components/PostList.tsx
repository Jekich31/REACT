import type { Post } from '../types/blog'

interface PostListProps {
  posts: Post[]
  selectedPostId: number | null
  loading: boolean
  error: string | null
  onLoadPosts: () => void
  onSelectPost: (id: number) => void
}

export function PostList({
  posts,
  selectedPostId,
  loading,
  error,
  onLoadPosts,
  onSelectPost,
}: PostListProps) {
  return (
    <section className="card stack" aria-labelledby="posts-list-heading">
      <div className="section-header">
        <h2 id="posts-list-heading" className="section-title">
          Список постів ({posts.length})
        </h2>
        <button
          type="button"
          className="btn-primary"
          onClick={onLoadPosts}
          disabled={loading}
        >
          Завантажити пости
        </button>
      </div>

      {loading && (
        <div className="loading-box">
          <span>Завантаження постів...</span>
          <progress
            className="loading-bar"
            aria-label="Завантаження списку постів"
          ></progress>
        </div>
      )}

      {error && (
        <div className="alert alert--error" role="alert">
          {error}
        </div>
      )}

      <ul className="posts-list">
        {posts.map((post) => {
          const isSelected = post.id === selectedPostId
          return (
            <li
              key={post.id}
              className={`post-item ${isSelected ? 'post-item--selected' : ''}`}
              onClick={() => onSelectPost(post.id)}
            >
              <div className="post-item__content">
                <span className="post-item__meta">
                  Пост #{post.id} · Автор #{post.userId}
                </span>
                <h3 className="post-item__title">{post.title}</h3>
                <p className="post-item__excerpt">{post.body}</p>
              </div>
              <div
                className="post-item__actions"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => onSelectPost(post.id)}
                >
                  Деталі
                </button>
                <button type="button" className="btn-danger">
                  Видалити
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}