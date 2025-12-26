-- =====================================================
-- Novel App - Supabase Database Schema
-- =====================================================
-- このファイルをSupabaseダッシュボードのSQL Editorで実行してください

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- Tables
-- =====================================================

-- Users table (extends Supabase auth.users)
CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Projects table
CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  "do" TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Hobbits table
CREATE TABLE public.hobbits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  quadrant TEXT NOT NULL CHECK (quadrant IN ('design', 'action', 'hold_delete', 'leave_action')),
  has_design BOOLEAN DEFAULT FALSE,
  is_left BOOLEAN DEFAULT FALSE,
  left_to_note TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'deleted', 'released')),
  position JSONB,
  check_items JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Designs table
CREATE TABLE public.designs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  hobbit_id UUID NOT NULL REFERENCES public.hobbits(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  items JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Novels table
CREATE TABLE public.novels (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  hobbit_id UUID NOT NULL REFERENCES public.hobbits(id) ON DELETE CASCADE,
  design_id UUID REFERENCES public.designs(id) ON DELETE SET NULL,
  label TEXT NOT NULL CHECK (label IN ('学んだ', '挑戦', 'リトライ', '分析', '達成', '感謝')),
  note TEXT,
  content TEXT,
  is_published BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- Indexes
-- =====================================================

CREATE INDEX idx_projects_user_id ON public.projects(user_id);
CREATE INDEX idx_hobbits_project_id ON public.hobbits(project_id);
CREATE INDEX idx_designs_hobbit_id ON public.designs(hobbit_id);
CREATE INDEX idx_novels_hobbit_id ON public.novels(hobbit_id);

-- =====================================================
-- Row Level Security (RLS)
-- =====================================================

-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hobbits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.designs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.novels ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view own profile"
  ON public.users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.users FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON public.users FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Projects policies
CREATE POLICY "Users can view own projects"
  ON public.projects FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own projects"
  ON public.projects FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own projects"
  ON public.projects FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own projects"
  ON public.projects FOR DELETE
  USING (auth.uid() = user_id);

-- Hobbits policies (via project ownership)
CREATE POLICY "Users can view own hobbits"
  ON public.hobbits FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE projects.id = hobbits.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create hobbits in own projects"
  ON public.hobbits FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE projects.id = project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own hobbits"
  ON public.hobbits FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE projects.id = hobbits.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own hobbits"
  ON public.hobbits FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE projects.id = hobbits.project_id
      AND projects.user_id = auth.uid()
    )
  );

-- Designs policies (via hobbit -> project ownership)
CREATE POLICY "Users can view own designs"
  ON public.designs FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.hobbits
      JOIN public.projects ON projects.id = hobbits.project_id
      WHERE hobbits.id = designs.hobbit_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create designs in own hobbits"
  ON public.designs FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.hobbits
      JOIN public.projects ON projects.id = hobbits.project_id
      WHERE hobbits.id = hobbit_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own designs"
  ON public.designs FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.hobbits
      JOIN public.projects ON projects.id = hobbits.project_id
      WHERE hobbits.id = designs.hobbit_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own designs"
  ON public.designs FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.hobbits
      JOIN public.projects ON projects.id = hobbits.project_id
      WHERE hobbits.id = designs.hobbit_id
      AND projects.user_id = auth.uid()
    )
  );

-- Novels policies (via hobbit -> project ownership)
CREATE POLICY "Users can view own novels"
  ON public.novels FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.hobbits
      JOIN public.projects ON projects.id = hobbits.project_id
      WHERE hobbits.id = novels.hobbit_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create novels in own hobbits"
  ON public.novels FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.hobbits
      JOIN public.projects ON projects.id = hobbits.project_id
      WHERE hobbits.id = hobbit_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own novels"
  ON public.novels FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.hobbits
      JOIN public.projects ON projects.id = hobbits.project_id
      WHERE hobbits.id = novels.hobbit_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own novels"
  ON public.novels FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.hobbits
      JOIN public.projects ON projects.id = hobbits.project_id
      WHERE hobbits.id = novels.hobbit_id
      AND projects.user_id = auth.uid()
    )
  );
