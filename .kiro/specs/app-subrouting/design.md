# Design Document: App Subrouting Migration

## Overview

MainApp.tsxの状態ベースのビュー切り替えをReact
RouterのネストされたルートとOutletパターンに移行する。これにより、各ビュー（project, hobbit, design, novel,
settings）がURLで表現され、ブラウザ履歴、ブックマーク、URL共有が可能になる。

### 現状のアーキテクチャ

```
/app → MainApp.tsx
├── useState<currentView> で画面状態を管理
├── useState<selectedProjectId> でプロジェクト選択を管理
├── useState<selectedHobbitId> でHobbit選択を管理
├── useState<selectedNovelId> でNovel選択を管理
└── if文でコンポーネントを切り替え
```

### 移行後のアーキテクチャ

```
/projects → AppLayout (Sidebar + Header + Outlet)
├── /projects → ProjectList
├── /projects/:projectId → ProjectDetail
├── /projects/:projectId/hobbits → HobbitCanvas
├── /projects/:projectId/hobbits/:hobbitId → HobbitDetail (Design/Action/Check)
├── /projects/:projectId/novels → NovelView
├── /projects/:projectId/novels/:novelId → NovelDetail
└── /settings → UserSettingsPage
```

## Architecture

### ルーティング構成図

```mermaid
graph TD
    subgraph AppLayout
        Sidebar[Sidebar]
        Header[Header]
        Outlet[Outlet]
    end

    subgraph Child Routes
        Projects["/projects"]
        ProjectDetail["/projects/:projectId"]
        Hobbits["/projects/:projectId/hobbits"]
        HobbitDetail["/projects/:projectId/hobbits/:hobbitId"]
        Novels["/projects/:projectId/novels"]
        NovelDetail["/projects/:projectId/novels/:novelId"]
        Settings["/settings"]
    end

    Sidebar --> Projects
    Sidebar --> Hobbits
    Sidebar --> Novels
    Sidebar --> Settings

    Projects --> ProjectDetail
    ProjectDetail --> Hobbits
    Hobbits --> HobbitDetail
    ProjectDetail --> Novels
    Novels --> NovelDetail
```

### URL設計

| ビュー           | URL                                      | パラメータ          |
| ---------------- | ---------------------------------------- | ------------------- |
| プロジェクト一覧 | `/projects`                              | -                   |
| プロジェクト詳細 | `/projects/:projectId`                   | projectId           |
| Hobbit一覧       | `/projects/:projectId/hobbits`           | projectId           |
| Hobbit詳細       | `/projects/:projectId/hobbits/:hobbitId` | projectId, hobbitId |
| Novel一覧        | `/projects/:projectId/novels`            | projectId           |
| Novel詳細        | `/projects/:projectId/novels/:novelId`   | projectId, novelId  |
| 設定             | `/settings`                              | -                   |

## Components and Interfaces

### 新規作成ファイル

```typescript
// src/pages/AppLayout.tsx - 共通レイアウト
import { Outlet } from 'react-router';

export const AppLayout = () => {
  // データ状態をここで管理
  const [projects, setProjects] = useState<Project[]>([...]);
  const [hobbits, setHobbits] = useState<Hobbit[]>([...]);
  const [designs, setDesigns] = useState<Design[]>([...]);
  const [novels, setNovels] = useState<Novel[]>([...]);

  return (
    <div className="flex h-screen">
      <Sidebar projects={projects} />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1">
          <Outlet context={{ projects, hobbits, designs, novels, setters... }} />
        </main>
      </div>
    </div>
  );
};
```

### AppRouter.tsxの更新

```typescript
// src/router/AppRouter.tsx
<Route element={<AppLayout />}>
  <Route path="/projects" element={<ProjectList />} />
  <Route path="/projects/:projectId" element={<ProjectDetail />} />
  <Route path="/projects/:projectId/hobbits" element={<HobbitCanvas />} />
  <Route path="/projects/:projectId/hobbits/:hobbitId" element={<HobbitDetail />} />
  <Route path="/projects/:projectId/novels" element={<NovelView />} />
  <Route path="/projects/:projectId/novels/:novelId" element={<NovelDetail />} />
  <Route path="/settings" element={<UserSettingsPage />} />
</Route>

{/* 後方互換性のためのリダイレクト */}
<Route path="/app" element={<Navigate to="/projects" replace />} />
```

### Sidebarの更新

```typescript
// src/components/Sidebar.tsx
import { useNavigate, useParams, useLocation } from 'react-router';

export function Sidebar({ projects }: SidebarProps) {
  const navigate = useNavigate();
  const { projectId } = useParams();
  const location = useLocation();

  // URLから現在のビューを判定
  const currentView = useMemo(() => {
    if (location.pathname.includes('/settings')) return 'settings';
    if (location.pathname.includes('/novels')) return 'novel';
    if (location.pathname.includes('/hobbits')) return 'hobbit';
    return 'project';
  }, [location.pathname]);

  const handleNavigate = (view: string) => {
    switch (view) {
      case 'project':
        navigate(projectId ? `/projects/${projectId}` : '/projects');
        break;
      case 'hobbit':
        navigate(`/projects/${projectId}/hobbits`);
        break;
      case 'novel':
        navigate(`/projects/${projectId}/novels`);
        break;
      case 'settings':
        navigate('/settings');
        break;
    }
  };

  const handleSelectProject = (id: string) => {
    navigate(`/projects/${id}`);
  };

  // ...
}
```

### Context for Data Sharing

```typescript
// src/contexts/AppDataContext.tsx
import { useOutletContext } from 'react-router';

type AppDataContext = {
  projects: Project[];
  hobbits: Hobbit[];
  designs: Design[];
  novels: Novel[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  setHobbits: React.Dispatch<React.SetStateAction<Hobbit[]>>;
  setDesigns: React.Dispatch<React.SetStateAction<Design[]>>;
  setNovels: React.Dispatch<React.SetStateAction<Novel[]>>;
};

export const useAppData = () => useOutletContext<AppDataContext>();
```

## Data Models

変更なし。既存のProject, Hobbit, Design, Novel型をそのまま使用。

## Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system._

### Property 1: URL State Synchronization

_For any_ navigation action in the sidebar, the URL SHALL update to reflect the selected view and the browser back
button SHALL return to the previous view. **Validates: Requirements 7.1, 8.1**

### Property 2: Data Persistence Across Navigation

_For any_ navigation between app views, the data state (projects, hobbits, designs, novels) SHALL be preserved.
**Validates: Requirements 9.2**

### Property 3: URL Parameter Extraction

_For any_ URL with parameters (projectId, hobbitId, novelId), the corresponding view SHALL display the correct entity.
**Validates: Requirements 8.2, 8.3, 8.4**

## Error Handling

### 無効なプロジェクトID

```typescript
const ProjectDetail = () => {
  const { projectId } = useParams();
  const { projects } = useAppData();
  const project = projects.find(p => p.id === projectId);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }
  // ...
};
```

### プロジェクト未選択時のナビゲーション

```typescript
// Hobbit/Novel/Designへの直接アクセス時、projectIdがない場合
const HobbitCanvas = () => {
  const { projectId } = useParams();

  if (!projectId) {
    return <Navigate to="/projects" replace />;
  }
  // ...
};
```

## Testing Strategy

### Unit Tests

- 各ルートが正しいコンポーネントをレンダリングするか
- URLパラメータが正しく抽出されるか
- Sidebarのナビゲーションが正しいURLを生成するか

### Property-Based Tests

- Property 1: サイドバー操作後のURL状態同期
- Property 2: ナビゲーション間のデータ永続性
- Property 3: URLパラメータからのエンティティ表示

### Integration Tests

- プロジェクト選択 → Hobbit → Design → Novelのフロー
- ブラウザの戻る/進むボタンとの連携
- ディープリンクからのアクセス

### Testing Library

- Vitest
- @testing-library/react
- MemoryRouter
