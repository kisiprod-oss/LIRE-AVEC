const euros = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });
const dateLongue = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formaterPrix(centimes: number): string {
  return euros.format(centimes / 100);
}

/** « 3:42 » pour un titre. */
export function formaterDuree(secondes: number): string {
  const m = Math.floor(secondes / 60);
  const s = secondes % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/** « 38 min » ou « 1 h 04 min » pour un album. */
export function formaterDureeLongue(secondes: number): string {
  const h = Math.floor(secondes / 3600);
  const m = Math.round((secondes % 3600) / 60);
  return h > 0 ? `${h} h ${String(m).padStart(2, "0")} min` : `${m} min`;
}

export function formaterDate(iso: string): string {
  return dateLongue.format(new Date(`${iso}T00:00:00Z`));
}

export function annee(iso: string): string {
  return iso.slice(0, 4);
}
