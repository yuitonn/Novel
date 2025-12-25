import {
  DesignFeature,
  HobbitFeature,
  NovelFeature,
  ProjectorFeature,
} from "@/features/feature-pages";

/**
 * ProjectorPage - プロジェクト機能の紹介ページ
 * Requirements: 6.1, 6.5, 6.6
 */
export function ProjectorPage() {
  return <ProjectorFeature />;
}

/**
 * HobbitPage - 習慣管理機能の紹介ページ
 * Requirements: 6.2, 6.5, 6.6
 */
export function HobbitPage() {
  return <HobbitFeature />;
}

/**
 * DesignPage - タスク設計機能の紹介ページ
 * Requirements: 6.3, 6.5, 6.6
 */
export function DesignPage() {
  return <DesignFeature />;
}

/**
 * NovelFeaturePage - レジリエンス機能の紹介ページ
 * Requirements: 6.4, 6.5, 6.6
 */
export function NovelFeaturePage() {
  return <NovelFeature />;
}
