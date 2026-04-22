-- Create memos table
CREATE TABLE IF NOT EXISTS memos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  color TEXT NOT NULL DEFAULT 'yellow',
  pinned BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create an index for faster queries
CREATE INDEX IF NOT EXISTS idx_memos_created_at ON memos(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_memos_pinned ON memos(pinned DESC);

-- Enable RLS (Row Level Security) - but allow all operations for now since we don't have auth
ALTER TABLE memos ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows all operations (public access)
-- In a real app with auth, you would restrict this to authenticated users
CREATE POLICY "Allow all operations on memos" ON memos
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Insert some sample data
INSERT INTO memos (title, content, color, pinned) VALUES
  ('오늘의 할 일', E'1. 프로젝트 미팅 준비\n2. 이메일 확인\n3. 보고서 작성\n4. 팀원들과 점심 약속', 'pink', true),
  ('아이디어 노트', E'새로운 앱 기능 아이디어:\n- 음성으로 메모 작성\n- AI 요약 기능\n- 공유 기능 강화', 'blue', false),
  ('읽을 책 목록', E'1. 클린 코드\n2. 리팩터링\n3. 디자인 패턴\n4. 실용주의 프로그래머', 'yellow', false),
  ('회의 메모', E'Q2 목표 설정 회의\n- 사용자 경험 개선\n- 성능 최적화\n- 새로운 기능 출시', 'green', true),
  ('영감 메모', E'"좋은 디자인은 눈에 띄지 않는다"\n- Dieter Rams\n\n단순함의 힘을 기억하자.', 'purple', false);
