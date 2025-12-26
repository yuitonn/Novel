# Design Document: Thin Pages Refactor

## Overview

pages/を薄いラッパーに変更し、全てのロジック（hooks呼び出し、ナビゲーション、条件分岐）をfeatures/に移動する。

## Architecture

### Before (現状)

```
pages/HobbitsPage.tsx
├── useParams()
├── useNavigate()
├── useHobbits()
├── useDesigns()
├── useNovels()
├── 条件分岐ロジック
└── <HobbitCanvas props={...} />
```

### After (目標)

```
pages/HobbitsPage.tsx
└── <HobbitFeature />

features/app/hobbit/HobbitFeature.tsx
├── useParams()
├── useNavigate()
├── useHobbits()
├── useDesigns()
├── useNovels()
├── 条件分岐ロジック
└── 内部コンポーネント呼び出し
```

## Components and Interfaces

### 1. HobbitFeature

```typescript
// src/features/app/hobbit/HobbitFeature.tsx
export function HobbitFeature() {
  const { projectId, hobbitId } = useParams();
  const navigate = useNavigate();
  const { hobbits, createHobbit, updateHobbit, deleteHobbit, getHobbitById } = useHobbits(projectId);
  const { designs, createDesign, updateDesign, deleteDesign } = useDesigns(hobbitId);
  const { createNovel } = useNovels(projectId);

  if (!projectId) {
    return <Navigate to="/projects" replace />;
  }

  // hobbitId有無で一覧/詳細を切り替え
  if (hobbitId) {
    const hobbit = getHobbitById(hobbitId);
    // quadrantに応じたビュー選択
    return <HobbitDetailView hobbit={hobbit} ... />;
  }

  return <HobbitListView hobbits={hobbits} ... />;
}
```

### 2. ProjectFeature (詳細用)

```typescript
// src/features/app/project/ProjectFeature.tsx
export function ProjectFeature() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { projects, updateProject, deleteProject } = useProjects();
  const { hobbits } = useHobbits(projectId);
  const { novels } = useNovels(projectId);

  const project = projects.find(p => p.id === projectId);

  if (!projectId || !project) {
    return <Navigate to="/projects" replace />;
  }

  return <ProjectDetail project={project} hobbits={hobbits} novels={novels} ... />;
}
```

### 3. ProjectListFeature

```typescript
// src/features/app/project/ProjectListFeature.tsx
export function ProjectListFeature() {
  const navigate = useNavigate();
  const { projects, updateProject, deleteProject } = useProjects();

  return <ProjectList projects={projects} ... />;
}
```

### 4. DesignFeature

```typescript
// src/features/app/design/DesignFeature.tsx
export function DesignFeature() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { allHobbits } = useHobbits();

  if (!projectId) {
    return <Navigate to="/projects" replace />;
  }

  return <DesignListView projectId={projectId} hobbits={allHobbits} ... />;
}
```

### 5. NovelFeature

```typescript
// src/features/app/novel/NovelFeature.tsx
export function NovelFeature() {
  const { projectId, novelId } = useParams();
  const navigate = useNavigate();
  const { allHobbits, deleteHobbit } = useHobbits();
  const { allDesigns } = useDesigns();
  const { novels, updateNovel, deleteNovel, getNovelById } = useNovels(projectId);

  if (!projectId) {
    return <Navigate to="/projects" replace />;
  }

  if (novelId) {
    return <NovelDetail novel={...} ... />;
  }

  return <NovelListView novels={novels} ... />;
}
```

## Data Models

変更なし。既存のZustandストアとtypesをそのまま使用。

## Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system._

このリファクタリングはUI/UXを変更しないため、機能的なプロパティテストは不要。ビルドとテストの通過で検証。

## Error Handling

- projectIdが無効な場合: `/projects`へリダイレクト
- hobbitId/novelIdが無効な場合: 一覧ページへリダイレクト
- 既存のエラーハンドリングを維持

## Testing Strategy

- 既存のテストが通過することを確認
- ビルドエラーがないことを確認
- 手動でUI動作確認
