import React, { createContext, useContext, useState, ReactNode } from "react";
import { ApiError } from "../../../types/errors";

type ErrorContextValue = {
  error: ApiError | null
  setError: (value: ApiError | null) => void
}

export const ErrorContext = createContext<ErrorContextValue | undefined>(undefined)

type ErrorProviderProps = {
  children: ReactNode
}

export function ErrorProvider({ children }: ErrorProviderProps) {
  const [error, setError] = useState<ApiError | null>(null);

  return(
    <ErrorContext.Provider value={{ error, setError }}>
      {children}
    </ErrorContext.Provider>
  );
}

export function useErrorContext() {
  const ctx = useContext(ErrorContext);
  if (!ctx) {
    throw new Error("useErrorContext must be used within an ErrorProvider");
  }
  return ctx;
}