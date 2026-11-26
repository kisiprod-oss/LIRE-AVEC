import Link from "next/link";
import type { LicenceId } from "@/lib/catalogue/types";
import { licences } from "@/lib/licences";

export function BlocDroits({ licence }: { licence: LicenceId }) {
  const l = licences[licence];
  return (
    <section aria-labelledby="droits" className="rounded-xl bg-surface p-4 ring-1 ring-bordure sm:p-5">
      <h2 id="droits" className="font-semibold">Droits d&apos;utilisation — {l.nom}</h2>
      <p className="mt-1 text-sm text-attenue">{l.resume}</p>
      <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
        <div>
          <h3 className="mb-1.5 font-medium">Autorisé</h3>
          <ul className="list-disc space-y-1 pl-5 text-attenue">
            {l.autorise.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-1.5 font-medium">Non autorisé</h3>
          <ul className="list-disc space-y-1 pl-5 text-attenue">
            {l.interdit.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </div>
      <Link href="/droits" className="mt-4 inline-block text-sm text-bordeaux-clair hover:underline">
        Conditions complètes
      </Link>
    </section>
  );
}
