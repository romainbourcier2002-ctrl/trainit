import { X } from "lucide-react";
import { Suspense } from "react";
import { Card, LoadingCard, PageTitle } from "@/components/dashboard/shell";
import { deleteSlot } from "@/lib/actions/coach-profile";
import { requireUser } from "@/lib/auth";
import { getCoachSpace } from "@/lib/data/coach-space";
import { addDays, formatDayNumber, formatHour, formatWeekday, parisDay } from "@/lib/time/paris";
import { SlotsForm } from "../forms";

export default function AgendaPage() {
  return (
    <>
      <PageTitle lead="Ouvrez vos créneaux : les sportifs réservent directement dessus.">Agenda</PageTitle>
      <Suspense fallback={<LoadingCard />}>
        <Agenda />
      </Suspense>
    </>
  );
}

async function Agenda() {
  const user = await requireUser("coach");
  const { slots } = await getCoachSpace(user.id);
  const today = parisDay(new Date());
  const days = Array.from({ length: 14 }, (_, index) => addDays(today, index));

  return (
    <div className="grid gap-8">
      <Card>
        <h2 className="mb-5 text-lg font-semibold">Ouvrir un créneau</h2>
        <SlotsForm today={today} />
      </Card>
      <section>
        <h2 className="mb-4 text-lg font-semibold">Vos 14 prochains jours</h2>
        <div className="grid grid-cols-7 gap-2">
          {days.map((day) => {
            const daySlots = slots.filter((slot) => parisDay(new Date(slot.starts_at)) === day);
            return (
              <div key={day} className="min-h-32 rounded-[10px] border border-line bg-white p-2">
                <p className="mb-2 text-center text-xs leading-tight">
                  <span className="block font-semibold first-letter:uppercase">{formatWeekday(day)}</span>
                  <span className="text-muted">{formatDayNumber(day)}</span>
                </p>
                <ul className="grid gap-1.5">
                  {daySlots.map((slot) => (
                    <li
                      key={slot.id}
                      className={
                        slot.is_booked
                          ? "rounded-[6px] bg-ink px-2 py-1.5 text-center text-xs font-semibold text-white"
                          : "flex items-center justify-between rounded-[6px] border border-line-strong px-2 py-1.5 text-xs font-semibold"
                      }
                    >
                      {formatHour(slot.starts_at)}
                      {slot.is_booked ? null : (
                        <form action={deleteSlot}>
                          <input type="hidden" name="slot_id" value={slot.id} />
                          <button type="submit" aria-label={`Supprimer le créneau de ${formatHour(slot.starts_at)}`} className="text-muted hover:text-ink">
                            <X className="size-3.5" strokeWidth={2} />
                          </button>
                        </form>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-sm text-muted">En noir : créneaux réservés. Les créneaux libres peuvent être supprimés.</p>
      </section>
    </div>
  );
}
