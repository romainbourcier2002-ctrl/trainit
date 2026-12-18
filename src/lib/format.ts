export function formatSessionDate(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Paris",
  }).format(new Date(iso));
}

export const BOOKING_STATUS_LABELS = {
  pending_payment: "En attente de paiement",
  confirmed: "Confirmée",
  completed: "Réalisée",
  cancelled: "Annulée",
  refunded: "Remboursée",
  disputed: "En litige",
} as const;
