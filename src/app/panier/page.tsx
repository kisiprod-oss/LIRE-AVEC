import type { Metadata } from "next";
import { EnTetePage } from "@/components/cartes";
import { ContenuPanier } from "./contenu-panier";

export const metadata: Metadata = { title: "Panier", robots: { index: false } };

export default function Panier() {
  return (
    <>
      <EnTetePage titre="Panier" />
      <ContenuPanier />
    </>
  );
}
