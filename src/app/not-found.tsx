import Link from "next/link";

export default function Introuvable() {
  return (
    <div className="py-20 text-center">
      <p className="text-sm uppercase tracking-[0.2em] text-bordeaux-clair">Erreur 404</p>
      <h1 className="mt-2 text-2xl font-semibold">Cette page est introuvable</h1>
      <p className="mt-2 text-sm text-attenue">Le titre ou l&apos;album recherché n&apos;existe pas, ou plus.</p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-bordeaux px-5 py-3 text-sm font-medium hover:bg-bordeaux-survol">
        Retour à la boutique
      </Link>
    </div>
  );
}
