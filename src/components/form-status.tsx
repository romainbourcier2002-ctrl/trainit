import type { AuthState } from "@/app/(auth)/actions";

export function FormStatus({ state }: { state: AuthState }) {
  if (state?.error) {
    return (
      <p role="alert" className="rounded-2xl bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
        {state.error}
      </p>
    );
  }
  if (state?.message) {
    return (
      <p role="status" className="rounded-2xl bg-lime-soft px-4 py-3 text-sm font-medium text-ink">
        {state.message}
      </p>
    );
  }
  return null;
}
