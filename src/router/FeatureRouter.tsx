import { Navigate, useParams } from "react-router";
import {
  DesignPage,
  HobbitPage,
  NovelFeaturePage,
  ProjectorPage,
} from "../components/pages/FeaturePages";

/**
 * 有効なfeature値の一覧
 */
const VALID_FEATURES = ["projector", "hobbit", "design", "novel"] as const;
type ValidFeature = (typeof VALID_FEATURES)[number];

/**
 * feature値が有効かどうかを判定
 */
const isValidFeature = (
  feature: string | undefined
): feature is ValidFeature => {
  return (
    feature !== undefined && VALID_FEATURES.includes(feature as ValidFeature)
  );
};

/**
 * FeatureRouter - 機能紹介ページのルーティング
 * 動的ルートパラメータを処理し、無効な値はランディングページへリダイレクト
 * Requirements: 6.1, 6.2, 6.3, 6.4
 */
export const FeatureRouter = () => {
  const { feature } = useParams<{ feature: string }>();

  // 無効なfeature値の場合はランディングページへリダイレクト
  if (!isValidFeature(feature)) {
    return <Navigate to="/" replace />;
  }

  // 有効なfeature値に応じてコンポーネントをレンダリング
  switch (feature) {
    case "projector":
      return <ProjectorPage />;
    case "hobbit":
      return <HobbitPage />;
    case "design":
      return <DesignPage />;
    case "novel":
      return <NovelFeaturePage />;
    default:
      // TypeScriptの網羅性チェック用（実際には到達しない）
      return <Navigate to="/" replace />;
  }
};
