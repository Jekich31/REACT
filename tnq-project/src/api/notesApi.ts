import axios from "axios"

export interface NotesDTO {
  id: string
  content: string
  completed: boolean
}

const api = axios.create({
  baseURL: "http://localhost:3000",
})

export const getNotes = async (): Promise<NotesDTO[]> => {
  const res = await api.get<NotesDTO[]>("/notes")
  return res.data
}

export const getNoteById = async (id: string): Promise<NotesDTO> => {
  const res = await api.get<NotesDTO>(`/notes/${id}`)
  return res.data
}

export const createNote = async (content: string): Promise<NotesDTO> => {
  const res = await api.post<NotesDTO>("/notes", {
    content,
    completed: false,
  })
  return res.data
}

export const toggleNoteRequest = async (payload: {
  id: string
  completed: boolean
}): Promise<NotesDTO> => {
  const res = await api.patch<NotesDTO>(`/notes/${payload.id}`, {
    completed: payload.completed,
  })
  return res.data
}

export const deleteNoteRequest = async (id: string): Promise<void> => {
  await api.delete(`/notes/${id}`)
}