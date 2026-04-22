"use client"

import { useState } from "react"
import useSWR from "swr"
import { Search, StickyNote, Sparkles, Loader2, RefreshCw } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { MemoCard } from "@/components/memo-card"
import { NewMemoForm } from "@/components/new-memo-form"
import { getMemos, createMemo, updateMemo, deleteMemo, toggleMemoPin } from "@/lib/memos"
import type { Memo } from "@/lib/types"

export default function MemoApp() {
  const { data: memos, error, isLoading, mutate } = useSWR<Memo[]>("memos", getMemos)
  const [searchQuery, setSearchQuery] = useState("")

  const handleAddMemo = async (newMemo: { title: string; content: string; color: string }) => {
    await createMemo(newMemo)
    mutate()
  }

  const handleDeleteMemo = async (id: string) => {
    await deleteMemo(id)
    mutate()
  }

  const handleUpdateMemo = async (id: string, updates: { title?: string; content?: string }) => {
    await updateMemo(id, updates)
    mutate()
  }

  const handleTogglePin = async (id: string, currentPinned: boolean) => {
    await toggleMemoPin(id, currentPinned)
    mutate()
  }

  const filteredMemos = (memos || []).filter(
    (memo) =>
      memo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      memo.content.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const pinnedMemos = filteredMemos.filter((memo) => memo.pinned)
  const unpinnedMemos = filteredMemos.filter((memo) => !memo.pinned)

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-destructive/10 mb-4">
            <StickyNote className="h-8 w-8 text-destructive" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">데이터를 불러오는데 실패했습니다</h3>
          <p className="text-sm text-muted-foreground mb-4">{error.message}</p>
          <Button onClick={() => mutate()} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            다시 시도
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-primary/10">
                <StickyNote className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                  My Memo
                  <Sparkles className="h-5 w-5 text-primary" />
                </h1>
                <p className="text-sm text-muted-foreground">생각을 기록하세요</p>
              </div>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="메모 검색..."
                className="pl-10 bg-muted/50 border-0 focus-visible:ring-2 focus-visible:ring-primary/30"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Loading State */}
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            {/* Stats */}
            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center gap-2">
                <span className="text-3xl font-bold text-primary">{memos?.length || 0}</span>
                <span className="text-sm text-muted-foreground">총 메모</span>
              </div>
              <div className="h-8 w-px bg-border" />
              <div className="flex items-center gap-2">
                <span className="text-3xl font-bold text-foreground">{pinnedMemos.length}</span>
                <span className="text-sm text-muted-foreground">고정됨</span>
              </div>
            </div>

            {/* New Memo Form */}
            <div className="mb-8">
              <NewMemoForm onAdd={handleAddMemo} />
            </div>

            {/* Pinned Memos */}
            {pinnedMemos.length > 0 && (
              <div className="mb-8">
                <h2 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-primary" />
                  고정된 메모
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {pinnedMemos.map((memo) => (
                    <MemoCard
                      key={memo.id}
                      memo={memo}
                      onDelete={handleDeleteMemo}
                      onUpdate={handleUpdateMemo}
                      onTogglePin={handleTogglePin}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Other Memos */}
            {unpinnedMemos.length > 0 && (
              <div>
                <h2 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-muted-foreground" />
                  다른 메모
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {unpinnedMemos.map((memo) => (
                    <MemoCard
                      key={memo.id}
                      memo={memo}
                      onDelete={handleDeleteMemo}
                      onUpdate={handleUpdateMemo}
                      onTogglePin={handleTogglePin}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Empty State */}
            {filteredMemos.length === 0 && (
              <div className="text-center py-16">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                  <StickyNote className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium text-foreground mb-2">
                  {searchQuery ? "검색 결과가 없습니다" : "메모가 없습니다"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {searchQuery ? "다른 키워드로 검색해보세요" : "새로운 메모를 추가해보세요!"}
                </p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}
