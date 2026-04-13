import { useGolfStore } from "@/store/useGolfStore";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useCallback, useEffect, useRef } from "react";

/**
 * useAuth — thin wrapper around the platform's useInternetIdentity hook.
 *
 * The platform's login() is fire-and-forget (returns void).
 * Success/failure come via loginStatus changes (reactive via useEffect).
 * Popup dismissal leaves loginStatus stuck at "logging-in" — handled by the 90s safety timer.
 *
 * NOTE: When a stored identity is restored on page load, loginStatus stays "idle"
 * (never becomes "success"). We detect this via identity being non-null + anonymous check.
 */
export function useAuth() {
  const {
    login: iiLogin,
    clear: iiClear,
    identity,
    loginStatus,
    isLoginSuccess,
  } = useInternetIdentity();

  const setAuthState = useGolfStore((s) => s.setAuthState);
  const setPrincipalId = useGolfStore((s) => s.setPrincipalId);
  const authState = useGolfStore((s) => s.authState);
  const principalId = useGolfStore((s) => s.principalId);

  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearSafetyTimer = useCallback(() => {
    if (safetyTimerRef.current !== null) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  }, []);

  // Sync loginStatus + identity → Zustand store
  // Two cases that lead to an authenticated state:
  //   1. loginStatus === "success" — fresh login completed
  //   2. loginStatus === "idle" + identity is non-anonymous — stored identity restored on load
  useEffect(() => {
    if (loginStatus === "initializing") return; // wait until init completes

    const principal = identity?.getPrincipal();
    const isIdentityValid = principal && !principal.isAnonymous();

    if (
      (loginStatus === "success" || loginStatus === "idle") &&
      isIdentityValid
    ) {
      clearSafetyTimer();
      setAuthState("authenticated");
      setPrincipalId(principal.toText());
    } else if (loginStatus === "idle" || loginStatus === "loginError") {
      clearSafetyTimer();
      if (useGolfStore.getState().authState !== "authenticated") {
        setAuthState("idle");
      }
    }
  }, [loginStatus, identity, setAuthState, setPrincipalId, clearSafetyTimer]);

  const login = useCallback(() => {
    clearSafetyTimer();
    setAuthState("authenticating");

    // Safety net: if the popup is dismissed or hangs, loginStatus never changes.
    // After 90s, force-clear so the button unsticks.
    safetyTimerRef.current = setTimeout(() => {
      safetyTimerRef.current = null;
      if (useGolfStore.getState().authState === "authenticating") {
        iiClear();
        setAuthState("idle");
      }
    }, 90_000);

    iiLogin();
  }, [iiLogin, iiClear, setAuthState, clearSafetyTimer]);

  const logout = useCallback(() => {
    clearSafetyTimer();
    iiClear();
    setAuthState("idle");
    setPrincipalId(null);
  }, [iiClear, setAuthState, setPrincipalId, clearSafetyTimer]);

  // isAuthenticated: use store state (handles both fresh login + restored identity)
  const isAuthenticated = authState === "authenticated" || isLoginSuccess;

  return {
    isAuthenticated,
    authState,
    principalId,
    login,
    logout,
  };
}
