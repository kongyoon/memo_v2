export interface Memo {
  id: string
  title: string
  content: string
  color: string
  pinned: boolean
  created_at: string
  updated_at: string
}

export interface MemoInsert {
  title: string
  content: string
  color: string
  pinned?: boolean
}

export interface MemoUpdate {
  title?: string
  content?: string
  color?: string
  pinned?: boolean
}
