# Design Document: Custom Hooks Refactor

## Overview

AppLayout.tsxに集中しているデータ状態管理をZustandストアとカスタムフックに分離する。これにより、ロジックの再利用性、テスタビリティ、保守性が向上する。

### 現状のアーキテクチャ

```
AppLayout.tsx
├── useState<projects>
├── useState<hobbits>
├── useState<designs>
├── useState<novels>
├── 全てのCRUD関数
└── OutletContextで子コンポーネントに渡す
```

### 移行後のアーキテクチャ

```
src/stores/
└── appStore.ts (Zustand store)

src/features/
├── project/hooks/useProjects.ts
├── hobbit/hooks/useHobbits.ts
├── design/hooks/useDesigns.ts
└── novel/hooks/useNovels.ts

AppLayout.tsx
└── レイアウトのみ（Sidebar, Header, Outlet）
```

## Architecture

### Zustand Store設計

```typescript
// src/stores/appStore.ts
import { create } from 'zustand';

interface AppState {
  // State
  projects: Project[];
  hobbits: Hobbit[];
  designs: Design[];
  novels: Novel[];

  // Project actions
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  // Hobbit actions
  addHobbit: (hobbit: Hobbit) => void;
  updateHobbit: (id: string, updates: Partial<Hobbit>) => void;
  deleteHobbit: (id: string) => void;

  // Design actions
  addDesign: (design: Design) => void;
  updateDesign: (id: string, updates: Partial<Design>) => void;
  deleteDesign: (id: string) => void;

  // Novel actions
  addNovel: (novel: Novel) => void;
  updateNovel: (id: string, updates: Partial<Novel>) => void;
  deleteNovel: (id: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Initial state
  projects: [...],
  hobbits: [...],
  designs: [],
  novels: [...],

  // Actions
  addProject: (project) => set((state) => ({
    projects: [...state.projects, project]
  })),
  // ...
}));
```

### カスタムフック設計

```typescript
// src/features/project/hooks/useProjects.ts
import { useAppStore } from '@/stores/appStore';

export const useProjects = () => {
  const projects = useAppStore((state) => state.projects);
  const addProject = useAppStore((state) => state.addProject);
  const updateProject = useAppStore((state) => state.updateProject);
  const deleteProject = useAppStore((state) => state.deleteProject);

  const createProject = (data: { name: string; do: string }) => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: data.name,
      do: data.do,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    addProject(newProject);
    return newProject;
  };

  return {
    projects,
    createProject,
    updateProject,
    deleteProject,
  };
};
```

```typescript
// src/features/hobbit/hooks/useHobbits.ts
export const useHobbits = (projectId?: string) => {
  const allHobbits = useAppStore((state) => state.hobbits);
  const addHobbit = useAppStore((state) => state.addHobbit);
  // ...

  // projectIdでフィルタリング
  const hobbits = projectId
    ? allHobbits.filter(h => h.projectId === projectId)
    : allHobbits;

  return {
    hobbits,
    createHobbit,
    updateHobbit,
    deleteHobbit,
  };
};
```

### ディレクトリ構造

```
src/
├── stores/
│   └── appStore.ts          # Zustand store
├── features/
│   ├── project/
│   │   ├── hooks/
│   │   │   └── useProjects.ts
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectDetail.tsx
│   │   ├── ProjectForm.tsx
│   │   ├── ProjectList.tsx
│   │   └── index.ts
│   ├── hobbit/
│   │   ├── hooks/
│   │   │   └── useHobbits.ts
│   │   └── ...
│   ├── design/
│   │   ├── hooks/
│   │   │   └── useDesigns.ts
│   │   └── ...
│   └── novel/
│       ├── hooks/
│       │   └── useNovels.ts
│       └── ...
└── pages/
    └── AppLayout.tsx        # レイアウトのみ
```

## Components and Interfaces

### 使用例

```typescript
// Before: OutletContextから取得
const { projects, setProjects } = useAppData();

// After: カスタムフックから取得
const { projects, createProject, updateProject, deleteProject } = useProjects();
```

```typescript
// Before: HobbitsPage.tsx
const { hobbits, setHobbits } = useAppData();
const projectHobbits = hobbits.filter(h => h.projectId === projectId);

// After: HobbitsPage.tsx
const { hobbits, createHobbit, updateHobbit, deleteHobbit } = useHobbits(projectId);
```

## Data Models

変更なし。既存のProject, Hobbit, Design, Novel型をそのまま使用。

## Correctness Properties

### Property 1: State Consistency

_For any_ CRUD operation, the Zustand store SHALL update correctly and all subscribed components SHALL receive the
updated state. **Validates: Requirements 1.1, 2.1, 3.1, 4.1**

### Property 2: Filter Correctness

_For any_ projectId passed to useHobbits, the returned hobbits SHALL only include hobbits belonging to that project.
**Validates: Requirements 2.3**

### Property 3: Build Success

_For any_ refactoring change, the application SHALL build without errors. **Validates: Requirements 7.1**

## Error Handling

### 存在しないエンティティの操作

```typescript
const updateProject = (id: string, updates: Partial<Project>) => {
  set((state) => ({
    projects: state.projects.map((p) =>
      p.id === id ? { ...p, ...updates, updatedAt: Date.now() } : p
    ),
  }));
};
// 存在しないIDの場合、何も変更されない（安全）
```

## Testing Strategy

### Unit Tests

- 各カスタムフックのCRUD操作が正しく動作するか
- フィルタリングが正しく動作するか

### Integration Tests

- コンポーネントがフックを通じて正しくデータを取得・更新できるか

### Testing Library

- Vitest
- @testing-library/react-hooks
