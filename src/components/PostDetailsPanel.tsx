import type { Post, User } from '../types/blog'

interface PostDetailsPanelProps {
  selectedPost: Post | null
  author: User | null
  loading: boolean
}

export function PostDetailsPanel({
  selectedPost,
  author,
  loading,
}: PostDetailsPanelProps) {
  return (
    <aside className="stack" aria-labelledby="post-details-heading">
      <section className="card stack">
        <h2 id="post-details-heading" className="section-title">
          Деталі поста та автор
        </h2>

        {loading && (
          <div className="loading-box">
            <span>Завантаження деталей поста...</span>
            <progress
              className="loading-bar"
              aria-label="Завантаження деталей поста"
            ></progress>
          </div>
        )}

        {selectedPost ? (
          <article className="details-card">
            <div className="details-card__header">
              <span className="badge badge--primary">Пост #{selectedPost.id}</span>
              <span className="badge">
                GET /posts/{selectedPost.id} + /users/{selectedPost.userId}
              </span>
            </div>

            <h3 className="details-card__title">{selectedPost.title}</h3>
            <p className="details-card__body">{selectedPost.body}</p>

            {author && (
              <div className="author-box">
                <p className="author-box__label">Інформація про автора</p>
                <p className="author-box__info">
                  Автор: <strong>{author.name}</strong> (Email:{' '}
                  <a href={`mailto:${author.email}`}>{author.email}</a>)
                </p>
              </div>
            )}
          </article>
        ) : (
          !loading && (
            <div className="empty-state">
              <p className="empty-state__title">Пост ще не обрано</p>
              <p>
                Оберіть будь-який пост у списку ліворуч, щоб завантажити його
                текст та дані автора з захистом через{' '}
                <code className="code-inline">AbortController</code>.
              </p>
            </div>
          )
        )}
      </section>
    </aside>
  )
}