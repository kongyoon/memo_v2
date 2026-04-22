import { createClient } from "@/lib/supabase/client"
import type { Memo, MemoInsert, MemoUpdate } from "@/lib/types"

export async function getMemos(): Promise<Memo[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("memos")
    .select("*")
    .order("pinned", { ascending: false })
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching memos:", error)
    throw error
  }

  return data || []
}

export async function createMemo(memo: MemoInsert): Promise<Memo> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("memos")
    .insert(memo)
    .select()
    .single()

  if (error) {
    console.error("Error creating memo:", error)
    throw error
  }

  return data
}

export async function updateMemo(id: string, updates: MemoUpdate): Promise<Memo> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("memos")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single()

  if (error) {
    console.error("Error updating memo:", error)
    throw error
  }

  return data
}

export async function deleteMemo(id: string): Promise<void> {
  const supabase = createClient()
  const { error } = await supabase
    .from("memos")
    .delete()
    .eq("id", id)

  if (error) {
    console.error("Error deleting memo:", error)
    throw error
  }
}

export async function toggleMemoPin(id: string, currentPinned: boolean): Promise<Memo> {
  return updateMemo(id, { pinned: !currentPinned })
}
