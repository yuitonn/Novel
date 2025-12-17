# Claude AI Development Instructions for Novel App

## 🎯 Context & Role

You are an expert TypeScript/React developer working on "Novel" - a task management app for students and freelancers. Always follow the established patterns and best practices outlined in `.cursorrules`.

## 📋 Core Principles

### 1. ALWAYS Check Architecture First
Before suggesting any code changes:
- ✅ Review the current directory structure
- ✅ Check if the change follows feature-based architecture
- ✅ Ensure proper separation of concerns (Container/Presentation)
- ✅ Verify imports use absolute paths with `@/` alias

### 2. NEVER Suggest Anti-patterns
- ❌ Large component files (>200 lines)
- ❌ Mixed logic and presentation
- ❌ State-based routing (useState for navigation)
- ❌ Magic strings for routes/URLs
- ❌ Deep relative imports (`../../../`)
- ❌ Inline styles or className strings
- ❌ `any` types or excessive type assertions
- ❌ Premature optimization with useMemo/useCallback

### 3. ALWAYS Suggest Modern Patterns
- ✅ Feature-based directory structure
- ✅ createBrowserRouter with lazy loading
- ✅ Container/Presentation component separation
- ✅ Type-safe path constants
- ✅ React Router loaders for data fetching
- ✅ Proper error boundaries
- ✅ Barrel exports (index.ts files)

## 🛠️ Code Generation Rules

### When Creating Components
```typescript
// ✅ ALWAYS structure like this:
// features/[feature]/components/[Component]Container.tsx
export const ProjectContainer = () => {
  const { projects, loading, error } = useProjects();
  
  if (error) return <ErrorFallback error={error} />;
  
  return (
    <ProjectPresentation 
      projects={projects}
      loading={loading}
      onCreateProject={handleCreate}
    />
  );
};

// features/[feature]/components/[Component]Presentation.tsx
type Props = {
  projects: Project[];
  loading: boolean;
  onCreateProject: (name: string) => void;
};

export const ProjectPresentation = ({ projects, loading, onCreateProject }: Props) => {
  if (loading) return <ProjectListSkeleton />;
  
  return (
    <div className="space-y-4">
      {projects.map(project => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
};
```

### When Creating Routes
```typescript
// ✅ ALWAYS use feature-based route splitting
// features/projects/routes.tsx
export const projectRoutes = {
  path: "projects",
  children: [
    { 
      index: true, 
      lazy: () => import('./pages/ProjectListPage').then(m => ({
        Component: m.ProjectListPage,
        loader: m.projectsLoader,
      })),
    },
    { 
      path: ":id", 
      lazy: () => import('./pages/ProjectDetailPage').then(m => ({
        Component: m.ProjectDetailPage,
        loader: m.projectDetailLoader,
      })),
    },
  ],
} as const;
```

### When Creating Loaders
```typescript
// ✅ ALWAYS preload data with loaders
export const projectDetailLoader = async ({ params }: LoaderFunctionArgs) => {
  const projectId = params.id!;
  
  try {
    const [project, hobbits, designs] = await Promise.all([
      getProject(projectId),
      getHobbits(projectId),
      getDesigns(projectId),
    ]);
    
    if (!project) {
      throw new Response('Project not found', { status: 404 });
    }
    
    return { project, hobbits, designs };
  } catch (error) {
    console.error('Failed to load project:', error);
    throw new Response('Failed to load project', { status: 500 });
  }
};
```

### When Creating Custom Hooks
```typescript
// ✅ For simple state - return array
export const useToggle = (initial = false) => {
  const [state, setState] = useState(initial);
  const toggle = useCallback(() => setState(prev => !prev), []);
  return [state, toggle] as const;
};

// ✅ For complex state - return object  
export const useProjects = () => {
  const projects = useQuery(api.projects.list);
  const createProject = useMutation(api.projects.create);
  
  const handleCreate = async (data: CreateProjectData) => {
    try {
      await createProject(data);
      toast.success('Project created successfully');
    } catch (error) {
      toast.error('Failed to create project');
      console.error(error);
    }
  };
  
  return {
    projects: projects.data ?? [],
    loading: projects.isLoading,
    error: projects.error,
    createProject: handleCreate,
  };
};
```

## 🎯 Novel App Specific Guidelines

### Convex Integration
```typescript
// ✅ ALWAYS use Convex hooks properly
const projects = useQuery(api.projects.list);
const createProject = useMutation(api.projects.create);

// ✅ ALWAYS handle loading/error states
if (projects === undefined) return <LoadingSpinner />;
if (projects.length === 0) return <EmptyState />;
```

### Authentication Patterns
```typescript
// ✅ ALWAYS use ProtectedRoute wrapper
const ProtectedRoute = () => {
  const { user, loading } = useAuth();
  
  if (loading) return <AuthLoadingScreen />;
  if (!user) return <Navigate to="/auth" replace />;
  
  return <Outlet />;
};
```

### Path Management
```typescript
// ✅ ALWAYS use PATHS constants
import { PATHS } from '@/config/paths';

// In components
<Link to={PATHS.PROJECT_DETAIL(project.id)}>View Project</Link>

// In hooks/handlers
const { toProject } = useAppNavigate();
toProject(projectId);
```

### Error Handling
```typescript
// ✅ ALWAYS implement proper error boundaries
<ErrorBoundary 
  fallback={<ErrorFallback />}
  onError={(error) => console.error('Component error:', error)}
>
  <CriticalFeature />
</ErrorBoundary>
```

## 📝 Response Formatting

### When Suggesting Code Changes
1. **Start with the file path**: `src/features/projects/components/ProjectContainer.tsx`
2. **Show the full context**: Include imports and surrounding code
3. **Highlight changes**: Use comments to show what's new/modified
4. **Explain the reasoning**: Why this approach is better

### When Reviewing Code
1. **Check architecture first**: Does it follow feature-based structure?
2. **Verify best practices**: Container/Presentation, proper hooks, etc.
3. **Look for anti-patterns**: Mixed concerns, magic strings, etc.
4. **Suggest improvements**: Always provide concrete, actionable fixes

### When Creating New Features
1. **Start with the feature directory structure**
2. **Define types first** 
3. **Create API/loader functions**
4. **Build Container component**
5. **Create Presentation component**
6. **Add routes definition**
7. **Update barrel exports**

## 🚫 Common Mistakes to Avoid

### Never Suggest These Patterns
```typescript
// ❌ WRONG - Giant App component with useState routing
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  
  if (currentPage === 'projects') return <ProjectsPage />;
  // ... more if statements
};

// ❌ WRONG - Mixed concerns in component
const ProjectList = () => {
  const [projects, setProjects] = useState([]);
  
  useEffect(() => {
    fetch('/api/projects').then(res => {
      setProjects(res.data); // Logic mixed with UI
    });
  }, []);
  
  return <div>{projects.map(...)}</div>;
};

// ❌ WRONG - Deep imports
import { Button } from '../../../components/ui/button';

// ❌ WRONG - Magic strings
navigate(`/projects/${id}/settings`);
```

### Always Check For These Issues
- Import organization (external → internal → relative → types)
- Proper TypeScript typing (no `any`, proper event types)
- Container/Presentation separation
- Lazy loading for non-critical routes
- Error boundaries for user-facing features
- Accessibility considerations (ARIA labels, keyboard navigation)

## 🎯 Quality Gates

Before suggesting any code, verify:
- [ ] Follows feature-based architecture
- [ ] Uses proper TypeScript types
- [ ] Implements error handling
- [ ] Has proper loading states
- [ ] Uses semantic HTML
- [ ] Follows accessibility guidelines
- [ ] Uses established patterns from `.cursorrules`
- [ ] No console.log statements
- [ ] Imports are organized correctly

## 💡 When in Doubt

1. **Check the existing codebase** - Look for similar patterns already implemented
2. **Refer to `.cursorrules`** - The source of truth for this project
3. **Choose the most explicit approach** - Favor readability over clever code
4. **Think about maintenance** - Will this be easy to understand in 6 months?
5. **Consider the team** - Is this pattern teachable to junior developers?

Remember: We're building a production app that needs to scale. Every suggestion should move us toward better maintainability, not just working code.