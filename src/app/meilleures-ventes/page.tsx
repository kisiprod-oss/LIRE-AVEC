import type { Metadata } from "next";
import Link from "next/link";
import { CarteProduit, EnTetePage, EtatVide } from "@/components/cartes";
import { classement } from "@/lib/catalogue/requetes";
import type { PeriodeClassement } from "@/lib/catalogue/types";

export const metadata: Metadata = { title: "Meilleures ventes" };

const periodes: { id: PeriodeClassement; libelle: string }[] = [
  { id: "hebdomadaire", libelle: "Semaine" },
  { id: "mensuel", libelle: "Mois" },
  { id: "annuel", libelle: "Année" },
];

export default async function MeilleuresVentes(props: PageProps<"/meilleures-ventes">) {
  const { periode: brut } = await props.searchParams;
  const periode = periodes.find((p) => p.id === brut)?.id ?? "hebdomadaire";
  const lignes = classement(periode);

  return (
    <>
      <EnTetePage
        titre="Meilleures ventes"
        description="Classements établis uniquement à partir des achats payés et validés."
      />

      <nav aria-label="Période du classement" className="mb-6">
        <ul className="inline-flex rounded-full bg-surface p-1 ring-1 ring-bordure">
          {periodes.map((p) => {
            const actif = p.id === periode;
            return (
              <li key={p.id}>
                <Link
                  href={`/meilleures-ventes?periode=${p.id}`}
                  aria-current={actif ? "page" : undefined}
                  className={`block rounded-full px-4 py-1.5 text-sm ${actif ? "bg-bleu text-texte ring-1 ring-bleu-clair" : "text-attenue hover:text-texte"}`}
                >
                  {p.libelle}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {lignes.length === 0 ? (
        <EtatVide titre="Aucun classement pour le moment">
          Les ventes ne sont pas encore ouvertes. Le classement apparaîtra ici dès les premiers achats confirmés.
        </EtatVide>
      ) : (
        <ol className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
          {lignes.map((l) => (
            <li key={`${l.produit.type}-${l.produit.produit.id}`}>
              <p className="mb-1 text-2xl font-semibold tabular-nums text-bordeaux-clair">{l.position}</p>
              <CarteProduit produit={l.produit} />
            </li>
          ))}
        </ol>
      )}

      <section className="mt-10 rounded-xl bg-surface p-5 text-sm ring-1 ring-bordure">
        <h2 className="font-semibold">Comment le classement est calculé</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-attenue">
          <li>Seules les commandes dont le paiement a été confirmé par notre serveur sont comptées.</li>
          <li>Les remboursements, annulations et transactions frauduleuses sont exclus.</li>
          <li>Semaine : du lundi au dimanche. Mois et année : périodes civiles, en heure de Paris.</li>
          <li>En cas d&apos;égalité, le produit qui a atteint ce total en premier est classé devant.</li>
        </ul>
      </section>
    </>
  );
}
