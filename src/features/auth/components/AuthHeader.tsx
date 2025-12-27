const logoImage = "/images/logo.png";

interface AuthHeaderProps {
  isLogin: boolean;
}

export function AuthHeader({ isLogin }: AuthHeaderProps) {
  return (
    <div className="mb-12 text-center">
      <img src={logoImage} alt="Novel" className="mx-auto mb-6 h-16" />
      <p className="texext-gray-700 mb-12">
        {isLogin ? "おかえりなさい" : "はじめまして！"}
      </p>
    </div>
  );
}
