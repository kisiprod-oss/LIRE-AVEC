import type { Metadata } from "next";
import { CartePiste, EnTetePage, Grille } from "@/components/cartes";
import { tousLesSingles } from "@/lib/catalogue/requetes";

export const metadata: Metadata = { title: "Singles" };

export default function Singles() {
  return (
    <>
      <EnTetePage titre="Singles" description="Les titres phares, à acheter individuellement." />
      <Grille>
        {tousLesSingles().map((p) => (
          <CartePiste key={p.id} piste={p} />
        ))}
      </Grille>
    </>
  );
}
