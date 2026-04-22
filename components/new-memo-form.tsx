"use client"

import { useState } from "react"
import { Plus, Loader2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"

interface NewMemoFormProps {
  onAdd: (memo: { title: string; content: string; color: string }) => Promise<void>
}

const colors = [
  { name: "pink", class: "bg-pink-300 hover:bg-pink-400" },
  { name: "blue", class: "bg-sky-300 hover:bg-sky-400" },
  { name: "yellow", class: "bg-amber-300 hover:bg-amber-400" },
  { name: "green", class: "bg-emerald-300 hover:bg-emerald-400" },
  { name: "purple", class: "bg-violet-300 hover:bg-violet-400" },
]

export function NewMemoForm({ onAdd }: NewMemoFormProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [selectedColor, setSelectedColor] = useState("pink")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async () => {
    if (title.trim() || content.trim()) {
      setIsLoading(true)
      try {
        await onAdd({
          title: title.trim() || "제목 없음",
          content: content.trim(),
          color: selectedColor,
        })
        setTitle("")
        setContent("")
        setSelectedColor("pink")
        setIsExpanded(false)
      } finally {
        setIsLoading(false)
      }
    }
  }

  const handleCancel = () => {
    setTitle("")
    setContent("")
    setSelectedColor("pink")
    setIsExpanded(false)
  }

  if (!isExpanded) {
    return (
      <Card
        className="border-2 border-dashed border-border hover:border-primary/50 cursor-pointer transition-all duration-200 hover:shadow-md bg-card/50"
        onClick={() => setIsExpanded(true)}
      >
        <CardContent className="flex items-center justify-center py-8 gap-2 text-muted-foreground">
          <Plus className="h-5 w-5" />
          <span className="font-medium">새 메모 추가</span>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-2 border-primary/30 shadow-lg bg-card">
      <CardContent className="pt-4 space-y-4">
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="제목을 입력하세요"
          className="text-lg font-semibold border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary"
          autoFocus
          disabled={isLoading}
        />
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="내용을 입력하세요..."
          className="min-h-[120px] resize-none border-0 px-0 focus-visible:ring-0"
          disabled={isLoading}
        />
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {colors.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color.name)}
                disabled={isLoading}
                className={`w-6 h-6 rounded-full transition-transform ${color.class} ${
                  selectedColor === color.name ? "ring-2 ring-offset-2 ring-foreground scale-110" : ""
                } disabled:opacity-50`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={handleCancel} disabled={isLoading}>
              취소
            </Button>
            <Button size="sm" onClick={handleSubmit} className="bg-primary hover:bg-primary/90" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                  저장 중...
                </>
              ) : (
                "저장"
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
