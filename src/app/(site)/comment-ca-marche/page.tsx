import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Container, SectionTitle } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Comment ça marche",
  description:
    "Réservez un coach sportif diplômé à Bordeaux : recherche, créneau, paiement conservé jusqu'à la séance et validation par code.",
};

const ATHLETE = [
  { title: "Recherchez", text: "Par sport et par quartier. Comparez les profils, les diplômes vérifiés, les avis et les prix." },
  { title: "Choisissez un créneau", text: "Les disponibilités sont à jour. Un clic sur un horaire ouvre directement la réservation." },
  { title: "Payez en toute sécurité", text: "Votre paiement est conservé par TrainIT jusqu'à la fin de la séance." },
  { title: "Donnez votre code", text: "À la fin de la séance, vous donnez votre code à 6 chiffres au coach. C'est ce qui déclenche son paiement." },
  { title: "Notez votre coach", text: "Votre avis aide les autres sportifs. Seules les séances validées par code peuvent être notées." },
];

const COACH = [
  { title: "Créez votre compte", text: "En une minute, puis complétez votre profil, vos prestations et vos créneaux." },
  { title: "Faites vérifier vos diplômes", text: "Nous contrôlons vos documents avant de publier votre page." },
  { title: "Recevez des réservations", text: "Les sportifs réservent et paient directement sur vos créneaux." },
  { title: "Saisissez le code, soyez payé", text: "En fin de séance, le sportif vous donne son code. Vous le saisissez : le paiement part vers votre compte." },
];

function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="mt-8 grid gap-4">
      {steps.map((step, index) => (
        <li key={step.title} className="flex gap-5 rounded-[12px] border border-line bg-white p-5">
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line-strong font-semibold">
            {index + 1}
          </span>
          <div>
            <h3 className="font-semibold">{step.title}</h3>
            <p className="mt-1 text-body">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="Comment ça marche"
        title="Un coach diplômé, un créneau, un code"
        lead="TrainIT met en relation les sportifs avec des coachs dont les diplômes sont vérifiés. Le paiement n'est versé au coach qu'une fois la séance réalisée."
      />
      <Container className="grid gap-14 py-16 lg:grid-cols-2">
        <section>
          <SectionTitle>Pour les sportifs</SectionTitle>
          <Steps steps={ATHLETE} />
          <ButtonLink href="/coachs" size="lg" className="mt-8">
            Trouver un coach
          </ButtonLink>
        </section>
        <section>
          <SectionTitle>Pour les coachs</SectionTitle>
          <Steps steps={COACH} />
          <ButtonLink href="/devenir-coach" variant="outline" size="lg" className="mt-8">
            Découvrir l&apos;offre coach
          </ButtonLink>
        </section>
      </Container>
    </>
  );
}
