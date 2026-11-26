import type { Metadata } from "next";
import { CarteAlbum, EnTetePage, Grille } from "@/components/cartes";
import { tousLesAlbums } from "@/lib/catalogue/requetes";

export const metadata: Metadata = { title: "Albums" };

export default function Albums() {
  return (
    <>
      <EnTetePage titre="Albums" description="Achetez l'album complet, ou chaque titre à l'unité." />
      <Grille>
        {tousLesAlbums().map((a) => (
          <CarteAlbum key={a.id} album={a} />
        ))}
      </Grille>
    </>
  );
}
