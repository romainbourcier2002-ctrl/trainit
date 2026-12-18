import type { AuthState } from "@/app/(auth)/actions";

export function FormStatus({ state }: { state: AuthState }) {
  if (state?.error) {
    return (
      <p role="alert" className="rounded-[8px] border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
        {state.error}
      </p>
    );
  }
  if (state?.message) {
    return (
      <p role="status" className="rounded-[8px] bg-action-soft px-4 py-3 text-sm text-action-text">
        {state.message}
      </p>
    );
  }
  return null;
}
