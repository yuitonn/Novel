import { useAppNavigation } from "@/hooks/useAppNavigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  loginSchema,
  signupSchema,
  type LoginFormData,
  type SignupFormData,
} from "../schemas/authSchema";

export const useAuth = () => {
  const { goToLanding, goToApp, getAuthMode } = useAppNavigation();
  const authMode = getAuthMode();
  const [isLogin, setIsLogin] = useState(authMode !== "signup");

  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const signupForm = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  useEffect(() => {
    setIsLogin(authMode !== "signup");
  }, [authMode]);

  const handleSubmit = isLogin
    ? loginForm.handleSubmit(() => goToApp())
    : signupForm.handleSubmit(() => goToApp());

  const handleBack = () => goToLanding();

  return {
    isLogin,
    setIsLogin,
    loginForm,
    signupForm,
    handleSubmit,
    handleBack,
  };
};
