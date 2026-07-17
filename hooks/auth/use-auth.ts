"use client";

import { useCallback, useEffect, useState } from "react";
import type { AuthUser, SignupDraft } from "@/types/auth";
import { getMockUser, mockLogin, mockLogout, mockSignup } from "@/lib/auth/mock-auth";
import { getDefaultDashboardRoute } from "@/lib/auth/routes";

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  const syncUser = useCallback(() => {
    setUser(getMockUser());
    setReady(true);
  }, []);

  useEffect(() => {
    syncUser();
    window.addEventListener("storage", syncUser);
    window.addEventListener("foodloop-auth-change", syncUser);

    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("foodloop-auth-change", syncUser);
    };
  }, [syncUser]);

  const login = useCallback((email: string) => {
    const nextUser = mockLogin(email);
    setUser(nextUser);
    return nextUser;
  }, []);

  const signup = useCallback((draft: SignupDraft) => {
    const nextUser = mockSignup(draft);
    setUser(nextUser);
    return nextUser;
  }, []);

  const logout = useCallback(() => {
    mockLogout();
    setUser(null);
  }, []);

  return {
    ready,
    user,
    login,
    signup,
    logout,
    getRedirectPath: getDefaultDashboardRoute
  };
}
