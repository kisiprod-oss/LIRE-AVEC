import type { Metadata } from "next";
import { CarteProduit, EnTetePage, Grille } from "@/components/cartes";
import { nouveautes } from "@/lib/catalogue/requetes";

export const metadata: Metadata = { title: "Nouveautés" };

export default function Nouveautes() {
  return (
    <>
      <EnTetePage titre="Nouveautés" description="Les dernières sorties de KISI PRODUCTION, albums et singles." />
      <Grille>
        {nouveautes().map((p) => (
          <CarteProduit key={`${p.type}-${p.produit.id}`} produit={p} />
        ))}
      </Grille>
    </>
  );
}
