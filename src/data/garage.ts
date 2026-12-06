// Source unique des informations du garage.
// Le nom, l'adresse et le téléphone doivent rester identiques à la fiche Google (SEO local).

export const garage = {
  name: 'GARAGE RNP',
  // [À COMPLÉTER] Confirmer le domaine définitif (identique à SITE_URL dans Cloudflare Pages).
  url: 'https://www.garage-rnp.fr',
  phone: {
    display: '06 99 88 68 23',
    href: 'tel:+33699886823',
    intl: '+33 6 99 88 68 23',
  },
  address: {
    street: '2 Av. du Pont de Tasset',
    postalCode: '74960',
    city: 'Annecy',
    region: 'Auvergne-Rhône-Alpes',
    country: 'FR',
    oneLine: '2 Av. du Pont de Tasset, 74960 Annecy',
  },
  // [À COMPLÉTER] Coordonnées GPS exactes du garage (clic droit sur le point dans Google Maps).
  // Tant que null, elles ne sont pas ajoutées aux données structurées (geo).
  geo: null as { latitude: number; longitude: number } | null,
  // Zone desservie déclarée aux moteurs de recherche (JSON-LD areaServed) : communes déléguées
  // d'Annecy et communes voisines. [À COMPLÉTER] Valider selon la clientèle réelle.
  areaServed: [
    'Annecy',
    'Annecy-le-Vieux',
    'Cran-Gevrier',
    'Meythet',
    'Seynod',
    'Pringy',
    'Epagny Metz-Tessy',
    'Poisy',
    'Sillingy',
    'Haute-Savoie',
  ],
  links: {
    googleMaps:
      'https://www.google.com/maps/search/?api=1&query=GARAGE+RNP+2+Av.+du+Pont+de+Tasset+74960+Annecy',
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=GARAGE+RNP+2+Av.+du+Pont+de+Tasset+74960+Annecy',
    // Profil Leboncoin du garage (fourni par le client le 2026-12-06). Une partie du stock seulement y est publiée.
    leboncoin: 'https://www.leboncoin.fr/profil/b801b9e4-0b06-455c-b02d-d54dd4e00559' as string | null,
    // [À COMPLÉTER] URL de la fiche Google Business Profile (ex. https://maps.app.goo.gl/...).
    // Tant que null, elle n'est pas ajoutée aux données structurées (sameAs).
    googleBusiness: null as string | null,
  },
  reviews: {
    // Mise à jour manuelle depuis la fiche Google. Affiché, jamais balisé en AggregateRating.
    rating: 4.0,
    count: 77,
    checkedOn: '2026-12-02',
    // Dernier avis 5 étoiles de la fiche, cité tel quel (relevé le 2026-12-02, publié le 2026-12-01).
    featured: {
      author: 'Philippe G.',
      rating: 5,
      visited: 'décembre 2026',
      text: 'Très bon accueil et très bon service pour mes pneus hiver, RDV au printemps pour les pneus été, parfait.',
    },
  },
  priceRange: '€',
  // Mentions légales (fournies par le client le 2026-12-02).
  legal: {
    owner: 'Rabah Nassib',
    form: 'Entreprise individuelle (EI), artisan',
    siren: '802 247 270',
    siret: '802 247 270 00019',
    vat: 'FR 35 802247270',
  },
} as const;

export type Day = 'Mo' | 'Tu' | 'We' | 'Th' | 'Fr' | 'Sa' | 'Su';

export const hours: { day: Day; label: string; slots: [string, string][] }[] = [
  { day: 'Mo', label: 'Lundi', slots: [['08:00', '12:00'], ['14:00', '18:00']] },
  { day: 'Tu', label: 'Mardi', slots: [['08:00', '12:00'], ['14:00', '18:00']] },
  { day: 'We', label: 'Mercredi', slots: [['08:00', '12:00'], ['14:00', '18:00']] },
  { day: 'Th', label: 'Jeudi', slots: [['08:00', '12:00'], ['14:00', '18:00']] },
  { day: 'Fr', label: 'Vendredi', slots: [['08:00', '11:00'], ['15:00', '18:00']] },
  { day: 'Sa', label: 'Samedi', slots: [['08:00', '12:00']] },
  { day: 'Su', label: 'Dimanche', slots: [] },
];

export const hoursSummary = 'Lun–Sam · horaires détaillés en bas de page';

const schemaDays: Record<Day, string> = {
  Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday',
  Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday',
};

export function openingHoursSpecification() {
  return hours.flatMap((d) =>
    d.slots.map(([opens, closes]) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${schemaDays[d.day]}`,
      opens,
      closes,
    })),
  );
}

export type Price = { label: string; price: number; unit?: string };

export const tyreFitting: Price[] = [
  { label: '13–14 pouces', price: 15, unit: 'roue' },
  { label: '15–16 pouces', price: 16.25, unit: 'roue' },
  { label: '17–18 pouces', price: 20, unit: 'roue' },
  { label: '19–21 pouces', price: 25, unit: 'roue' },
  { label: 'Utilitaires et 4×4', price: 25, unit: 'roue' },
];

export const otherServices: Price[] = [
  { label: 'Crevaison', price: 25 },
  { label: 'Permutation de roue', price: 7.5 },
  { label: 'Équilibrage seul', price: 7.5, unit: 'roue' },
  { label: 'Runflat', price: 25, unit: 'roue' },
];

export function formatPrice(p: Price) {
  const amount = p.price.toLocaleString('fr-FR', {
    minimumFractionDigits: Number.isInteger(p.price) ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return p.unit ? `${amount} € / ${p.unit}` : `${amount} €`;
}

export const maintenanceServices = [
  { title: 'Vidange', text: 'Huile moteur et filtre adaptés à votre véhicule.' },
  { title: 'Révision', text: 'Contrôle et entretien périodique selon le carnet du constructeur.' },
  { title: 'Freinage', text: 'Plaquettes, disques et contrôle du circuit de freinage.' },
];

export const nav = [
  { href: '/pneus/', label: 'Pneus' },
  { href: '/entretien/', label: 'Entretien' },
  { href: '/contact/', label: 'Contact' },
];
