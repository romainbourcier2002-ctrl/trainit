import type { AuthState } from "@/app/(auth)/actions";

export function FormStatus({ state }: { state: AuthState }) {
  if (state?.error) {
    return (
      <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-danger">
        {state.error}
      </p>
    );
  }
  if (state?.message) {
    return (
      <p role="status" className="rounded-xl bg-green-50 px-4 py-3 text-sm text-success">
        {state.message}
      </p>
    );
  }
  return null;
}
