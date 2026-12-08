import { es, type Dict } from './es';
import { en } from './en';

export type Lang = 'es' | 'en';
export type PageKey = 'home' | 'intro' | 'products' | 'stores' | 'contact';

const dicts: Record<Lang, Dict> = { es, en };

/** URL của từng trang theo ngôn ngữ — đổi slug ở đây là đổi URL toàn site. */
export const routes: Record<PageKey, Record<Lang, string>> = {
  home: { es: '/', en: '/en/' },
  intro: { es: '/introduccion', en: '/en/introduction' },
  products: { es: '/productos', en: '/en/products' },
  stores: { es: '/nuestras-tiendas', en: '/en/our-stores' },
  contact: { es: '/contacto', en: '/en/contact' },
};

export const navOrder: PageKey[] = ['home', 'intro', 'products', 'stores', 'contact'];

export const LEAD_ID = 'formulario';

export function getLang(locale: string | undefined): Lang {
  return locale === 'en' ? 'en' : 'es';
}

export function t(lang: Lang): Dict {
  return dicts[lang];
}

export function path(page: PageKey, lang: Lang): string {
  return routes[page][lang];
}

export const whatsappUrl = (phone: string) => `https://wa.me/${phone.replace(/\D/g, '')}`;
export const telUrl = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;
