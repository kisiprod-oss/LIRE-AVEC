import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fonctionnalites } from "@/lib/fonctionnalites";

export const metadata: Metadata = { title: "Administration", robots: { index: false, follow: false } };

/**
 * Espace administrateur — non activé en phase 1 : la page renvoie 404.
 *
 * Modules prévus (phase 2, accès réservé au rôle `admin`, vérifié côté
 * serveur) : albums, singles, artistes, pochettes, prix, commandes, clients,
 * classements, statistiques, signalements.
 */
export default function Administration() {
  if (!fonctionnalites.administration) notFound();
  return null;
}
