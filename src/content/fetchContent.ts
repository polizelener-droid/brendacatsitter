import type {
  CatClient,
  ContactInfo,
  ServiceItem,
  ServiceRates,
  Testimonial,
} from '../data/catData';
import {
  CAT_CLIENTS,
  CONTACT_INFO,
  COVERAGE_NEIGHBORHOODS,
  SERVICE_RATES,
  SERVICES,
  TESTIMONIALS,
} from '../data/catData';
import { RECOVERED_CATS } from '../data/recoveredCats';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

export type SiteContent = {
  contact: ContactInfo;
  rates: ServiceRates;
  neighborhoods: string[];
  cats: CatClient[];
  testimonials: Testimonial[];
  services: ServiceItem[];
  source: 'remote' | 'local';
};

export const DEFAULT_CONTENT: SiteContent = {
  contact: CONTACT_INFO,
  rates: SERVICE_RATES,
  neighborhoods: [...COVERAGE_NEIGHBORHOODS],
  cats: CAT_CLIENTS,
  testimonials: TESTIMONIALS,
  services: SERVICES,
  source: 'local',
};

function mapContact(row: Record<string, unknown>): ContactInfo {
  return {
    whatsapp: String(row.whatsapp ?? ''),
    phoneFormatted: String(row.phone_formatted ?? ''),
    email: String(row.email ?? ''),
    instagram: String(row.instagram ?? ''),
    instagramUrl: String(row.instagram_url ?? ''),
    tiktok: String(row.tiktok ?? ''),
    tiktokUrl: String(row.tiktok_url ?? ''),
    whatsappBaseMessage: String(row.whatsapp_base_message ?? ''),
  };
}

function mapRates(row: Record<string, unknown>): ServiceRates {
  return {
    duration: String(row.duration ?? ''),
    periodNotice: String(row.period_notice ?? ''),
    weekday: String(row.weekday ?? ''),
    saturday: String(row.saturday ?? ''),
    sundayHoliday: String(row.sunday_holiday ?? ''),
    interview: String(row.interview ?? ''),
    interviewDesc: String(row.interview_desc ?? ''),
    keyHandover: String(row.key_handover ?? ''),
    paymentTerms: String(row.payment_terms ?? ''),
    cancellationPolicy: String(row.cancellation_policy ?? ''),
  };
}

function mapCat(row: Record<string, unknown>): CatClient {
  return {
    id: String(row.id),
    name: String(row.name ?? ''),
    owner: String(row.owner ?? ''),
    image: String(row.image_url ?? ''),
    story: String(row.story ?? ''),
    personality: Array.isArray(row.personality) ? (row.personality as string[]) : [],
    favoriteActivity: String(row.favorite_activity ?? ''),
    visitsCount: Number(row.visits_count ?? 0),
  };
}

function mapTestimonial(row: Record<string, unknown>): Testimonial {
  return {
    id: String(row.id),
    quote: String(row.quote ?? ''),
    author: String(row.author ?? ''),
    verified: Boolean(row.verified ?? true),
    catName: row.cat_name ? String(row.cat_name) : undefined,
    avatarBg: String(row.avatar_bg ?? 'bg-emerald-100 text-emerald-800'),
    date: String(row.date_label ?? ''),
  };
}

function mapService(row: Record<string, unknown>): ServiceItem {
  return {
    id: String(row.id),
    title: String(row.title ?? ''),
    description: String(row.description ?? ''),
    iconName: String(row.icon_name ?? 'Heart'),
    highlight: row.highlight ? String(row.highlight) : undefined,
  };
}

function mergeCats(baseCats: CatClient[], extraCats: CatClient[] = []): CatClient[] {
  const extras = extraCats.filter((cat) => cat?.id && cat?.name);
  const normalizeName = (name: string) => name.trim().toLocaleLowerCase('es');
  const overridesById = new Map(extras.map((cat) => [cat.id, cat]));
  const overridesByName = new Map(extras.map((cat) => [normalizeName(cat.name), cat]));
  const result: CatClient[] = [];
  const seenNames = new Set<string>();

  for (const cat of baseCats) {
    const nameKey = normalizeName(cat.name);
    if (seenNames.has(nameKey)) continue;
    const preferred = overridesById.get(cat.id) ?? overridesByName.get(nameKey) ?? cat;
    result.push(preferred);
    seenNames.add(nameKey);
  }

  for (const recovered of RECOVERED_CATS) {
    const nameKey = normalizeName(recovered.name);
    if (seenNames.has(nameKey)) continue;
    const preferred = overridesById.get(recovered.id) ?? overridesByName.get(nameKey) ?? recovered;
    result.push(preferred);
    seenNames.add(nameKey);
  }

  for (const extra of extras) {
    const nameKey = normalizeName(extra.name);
    if (seenNames.has(nameKey)) continue;
    result.push(extra);
    seenNames.add(nameKey);
  }

  return result;
}

async function fetchAdminCats(): Promise<CatClient[]> {
  // Si /api/cats falla, se usa el catálogo publicado junto con la página.
  for (const url of ['/api/cats', '/cats.json']) {
    try {
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) continue;
      const data = await response.json();
      const cats = Array.isArray(data) ? data : data?.cats;
      if (Array.isArray(cats) && cats.length) return cats as CatClient[];
    } catch {
      // probar la siguiente fuente
    }
  }
  return [];
}

export async function fetchSiteContent(): Promise<SiteContent> {
  const adminCats = await fetchAdminCats();

  if (!supabase || !isSupabaseConfigured) {
    return { ...DEFAULT_CONTENT, cats: mergeCats(DEFAULT_CONTENT.cats, adminCats) };
  }

  try {
    const [contactRes, ratesRes, hoodsRes, catsRes, testimonialsRes, servicesRes] =
      await Promise.all([
        supabase.from('site_contact').select('*').eq('id', 1).maybeSingle(),
        supabase.from('service_rates').select('*').eq('id', 1).maybeSingle(),
        supabase.from('neighborhoods').select('*').order('sort_order', { ascending: true }),
        supabase.from('cats').select('*').order('sort_order', { ascending: true }),
        supabase.from('testimonials').select('*').order('sort_order', { ascending: true }),
        supabase.from('services').select('*').order('sort_order', { ascending: true }),
      ]);

    const contact = contactRes.data ? mapContact(contactRes.data) : DEFAULT_CONTENT.contact;
    const rates = ratesRes.data ? mapRates(ratesRes.data) : DEFAULT_CONTENT.rates;
    const neighborhoods =
      hoodsRes.data && hoodsRes.data.length > 0
        ? [...new Set([...hoodsRes.data.map((r) => String(r.name)), 'Villa Ortuzar'])].filter((name) => !['San Isidro', 'Acassuso', 'Martínez', 'Florida', 'Olivos', 'La Lucila', 'Munro'].includes(name))
        : DEFAULT_CONTENT.neighborhoods;

    const remoteCats =
      catsRes.data && catsRes.data.length > 0 ? catsRes.data.map(mapCat) : [];
    const remoteCatsWithImages = remoteCats.filter((c) => c.image);
    const hasCompleteRemoteGallery =
      remoteCatsWithImages.length >= DEFAULT_CONTENT.cats.length;
    const baseCats = hasCompleteRemoteGallery ? remoteCatsWithImages : DEFAULT_CONTENT.cats;
    const cats = mergeCats(baseCats, adminCats);

    const remoteTestimonials =
      testimonialsRes.data && testimonialsRes.data.length > 0
        ? testimonialsRes.data.map(mapTestimonial)
        : [];
    // Las reseñas nuevas de Instagram se mantienen visibles aunque ya existan
    // testimonios administrados en Supabase.
    const recentInstagramTestimonials = DEFAULT_CONTENT.testimonials.filter((item) =>
      item.id.startsWith('ig-'),
    );
    const testimonials =
      remoteTestimonials.length > 0
        ? [
            ...remoteTestimonials,
            ...recentInstagramTestimonials.filter(
              (local) => !remoteTestimonials.some((remote) => remote.id === local.id),
            ),
          ]
        : DEFAULT_CONTENT.testimonials;
    const services =
      servicesRes.data && servicesRes.data.length > 0
        ? servicesRes.data.map(mapService)
        : DEFAULT_CONTENT.services;

    return {
      contact,
      rates,
      neighborhoods,
      cats,
      testimonials,
      services,
      source: 'remote',
    };
  } catch {
    return { ...DEFAULT_CONTENT, cats: mergeCats(DEFAULT_CONTENT.cats, adminCats) };
  }
}
