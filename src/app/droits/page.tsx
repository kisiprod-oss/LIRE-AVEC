import type { Metadata } from "next";
import { EnTetePage } from "@/components/cartes";
import { BlocDroits } from "@/components/bloc-droits";

export const metadata: Metadata = { title: "Droits d'utilisation" };

export default function Droits() {
  return (
    <div className="max-w-3xl space-y-6">
      <EnTetePage
        titre="Droits d'utilisation"
        description="Ce que vous pouvez faire avec la musique achetée sur Zentriva Music."
      />
      <BlocDroits licence="personnelle-standard" />
      <section className="space-y-3 text-sm leading-relaxed text-attenue">
        <h2 className="text-base font-semibold text-texte">Accès à vos achats</h2>
        <p>
          Les fichiers audio originaux ne sont jamais publics. Vos achats sont lus depuis votre bibliothèque au
          moyen de liens de lecture temporaires, délivrés par notre serveur après vérification de votre achat et de
          l&apos;appareil utilisé.
        </p>
        <p>
          Comme pour toute musique numérique, aucune technique ne peut empêcher totalement l&apos;enregistrement ou la
          copie du son. Ces mesures limitent les abus ; le respect des droits des artistes repose aussi sur vous.
        </p>
        <p className="text-xs">
          Ce texte est un résumé provisoire, à faire valider juridiquement avant l&apos;ouverture des ventes.
        </p>
      </section>
    </div>
  );
}
