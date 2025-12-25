import { useAppNavigation } from "@/hooks/useAppNavigation";

export function useFeaturePage() {
  const { goToLanding, goToAuth } = useAppNavigation();

  const handleBack = () => {
    goToLanding();
  };

  const handleStart = () => {
    goToAuth("signup");
  };

  return {
    handleBack,
    handleStart,
  };
}
