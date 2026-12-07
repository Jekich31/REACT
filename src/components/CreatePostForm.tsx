import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { API_BASE, type Post, type PostFormValues } from '../types/blog'

interface CreatePostFormProps {
  onPostCreated: (post: Post) => void
}

export function CreatePostForm({ onPostCreated }: CreatePostFormProps) {
  const [createdPostId, setCreatedPostId] = useState<number | null>(null)
  const [createError, setCreateError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PostFormValues>({
    defaultValues: {
      title: '',
      body: '',
    },
  })

  async function onCreatePost(values: PostFormValues) {
    setCreateError(null)
    setCreatedPostId(null)

    try {
      const response = await fetch(`${API_BASE}/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: values.title,
          body: values.body,
          userId: 1,
        }),
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: не вдалося створити пост`)
      }

      const created: Post = await response.json()
      const newPost: Post = {
        ...created,
        id: created.id ?? Date.now(),
        userId: created.userId ?? 1,
      }

      reset()
      setCreatedPostId(newPost.id)
      onPostCreated(newPost)
    } catch (error) {
      setCreateError(error instanceof Error ? error.message : 'Помилка створення')
    }
  }

  return (
    <section className="card stack" aria-labelledby="create-post-heading">
      <h2 id="create-post-heading" className="section-title">
        Створити новий пост (POST)
      </h2>

      <form
        id="post-form"
        className="post-form"
        onSubmit={handleSubmit(onCreatePost)}
        noValidate
      >
        <div className="form-field">
          <label htmlFor="post-title">
            Назва поста (Title) <span aria-hidden="true">*</span>
          </label>
          <input
            id="post-title"
            type="text"
            placeholder="Наприклад: Як працює AbortController у Fetch API"
            aria-invalid={Boolean(errors.title)}
            aria-describedby="post-title-hint post-title-error"
            {...register('title', {
              required: 'Введіть назву поста',
              minLength: {
                value: 3,
                message: 'Мінімум 3 символи',
              },
            })}
          />
          <p id="post-title-hint" className="field-hint">
            Обов&apos;язкове поле. Підключено через{' '}
            <code className="code-inline">{'{...register("title")}'}</code>.
          </p>
          {errors.title && (
            <p id="post-title-error" className="field-error">
              {errors.title.message}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="post-body">
            Текст поста (Body) <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="post-body"
            rows={4}
            placeholder="Введіть основний текст публікації..."
            aria-invalid={Boolean(errors.body)}
            aria-describedby="post-body-hint post-body-error"
            {...register('body', {
              required: 'Введіть текст поста',
              minLength: {
                value: 10,
                message: 'Мінімум 10 символів',
              },
            })}
          ></textarea>
          <p id="post-body-hint" className="field-hint">
            Обов&apos;язкове поле. Підключено через{' '}
            <code className="code-inline">{'{...register("body")}'}</code>.
          </p>
          {errors.body && (
            <p id="post-body-error" className="field-error">
              {errors.body.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="btn-primary btn-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Публікація...' : 'Опублікувати пост'}
        </button>
      </form>

      {createdPostId !== null && (
        <div className="alert alert--success" role="status" aria-live="polite">
          Успішно створено пост з ID: {createdPostId}
        </div>
      )}

      {createError && (
        <div className="alert alert--error" role="alert">
          {createError}
        </div>
      )}
    </section>
  )
}