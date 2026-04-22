"use client"

import { useState } from "react"
import { Trash2, Edit3, Check, X, Pin, PinOff, Loader2 } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import type { Memo } from "@/lib/types"

interface MemoCardProps {
  memo: Memo
  onDelete: (id: string) => Promise<void>
  onUpdate: (id: string, updates: { title?: string; content?: string }) => Promise<void>
  onTogglePin: (id: string, currentPinned: boolean) => Promise<void>
}

const colorStyles: Record<string, string> = {
  pink: "bg-pink-50 border-pink-200 hover:border-pink-300",
  blue: "bg-sky-50 border-sky-200 hover:border-sky-300",
  yellow: "bg-amber-50 border-amber-200 hover:border-amber-300",
  green: "bg-emerald-50 border-emerald-200 hover:border-emerald-300",
  purple: "bg-violet-50 border-violet-200 hover:border-violet-300",
}

export function MemoCard({ memo, onDelete, onUpdate, onTogglePin }: MemoCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(memo.title)
  const [editContent, setEditContent] = useState(memo.content)
  const [isLoading, setIsLoading] = useState(false)

  const handleSave = async () => {
    setIsLoading(true)
    try {
      await onUpdate(memo.id, { title: editTitle, content: editContent })
      setIsEditing(false)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    setEditTitle(memo.title)
    setEditContent(memo.content)
    setIsEditing(false)
  }

  const handleDelete = async () => {
    setIsLoading(true)
    try {
      await onDelete(memo.id)
    } finally {
      setIsLoading(false)
    }
  }

  const handleTogglePin = async () => {
    setIsLoading(true)
    try {
      await onTogglePin(memo.id, memo.pinned)
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  return (
    <Card
      className={`group relative transition-all duration-200 border-2 ${colorStyles[memo.color] || colorStyles.yellow} hover:shadow-lg`}
    >
      {isLoading && (
        <div className="absolute inset-0 bg-white/50 flex items-center justify-center z-10 rounded-lg">
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
        </div>
      )}
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          {isEditing ? (
            <Input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="text-lg font-semibold bg-white/50"
              placeholder="제목"
            />
          ) : (
            <h3 className="text-lg font-semibold text-foreground line-clamp-1">{memo.title}</h3>
          )}
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={handleTogglePin}
              disabled={isLoading}
            >
              {memo.pinned ? (
                <PinOff className="h-4 w-4 text-primary" />
              ) : (
                <Pin className="h-4 w-4 text-muted-foreground" />
              )}
            </Button>
            {isEditing ? (
              <>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleSave} disabled={isLoading}>
                  <Check className="h-4 w-4 text-emerald-600" />
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleCancel} disabled={isLoading}>
                  <X className="h-4 w-4 text-destructive" />
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => setIsEditing(true)}
                  disabled={isLoading}
                >
                  <Edit3 className="h-4 w-4 text-muted-foreground" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={handleDelete}
                  disabled={isLoading}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </>
            )}
          </div>
        </div>
        {memo.pinned && (
          <div className="absolute top-2 left-2">
            <Pin className="h-4 w-4 text-primary fill-primary" />
          </div>
        )}
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <Textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            className="min-h-[100px] bg-white/50 resize-none"
            placeholder="내용을 입력하세요..."
          />
        ) : (
          <p className="text-sm text-muted-foreground whitespace-pre-wrap line-clamp-6">
            {memo.content}
          </p>
        )}
        <p className="text-xs text-muted-foreground/60 mt-3">
          {formatDate(memo.created_at)}
        </p>
      </CardContent>
    </Card>
  )
}
