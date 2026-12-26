import React, { useState } from 'react';
import {
  MapPin,
  Truck,
  Phone,
  MessageCircle,
  Menu,
  X,
} from 'lucide-react';
import {
  STORE_INFO,
  STORE_IMAGES,
  PageRoute,
  buildWhatsAppUrl,
} from '../data/storeData';
import { SafeImage } from './SafeImage';

interface LayoutProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { label: string; route: PageRoute; sectionId?: string }[] = [
  { label: 'الرئيسية', route: 'home' },
  { label: 'المنتجات', route: 'home', sectionId: 'featured-products' },
  { label: 'من نحن', route: 'about' },
  { label: 'فروعنا', route: 'branches' },
  { label: 'تواصل معنا', route: 'contact' },
];

export const Layout: React.FC<LayoutProps> = ({
  activeRoute,
  onNavigate,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (route: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, sectionId);
  };

  const isNavActive = (item: { label: string; route: PageRoute; sectionId?: string }) => {
    if (item.label === 'المنتجات') {
      return activeRoute === 'product';
    }
    return activeRoute === item.route && !item.sectionId;
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      {/* Top Utility Bar */}
      <div className="bg-brand-navy text-light-on-primary border-b border-light-tertiary/40">
        <div className="max-w-7xl mx-auto px-page-margin py-2 flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-lg">
            <span className="inline-flex items-center gap-1.5 font-body text-label-sm text-dark-on-surface-variant">
              <MapPin className="w-4 h-4 text-brand-orange shrink-0" aria-hidden="true" />
              <span>{STORE_INFO.address}</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 font-body text-label-sm text-dark-on-surface-variant">
              <Truck className="w-4 h-4 text-brand-orange shrink-0" aria-hidden="true" />
              <span>{STORE_INFO.shippingText}</span>
            </span>
          </div>
          <div className="flex items-center gap-gutter-md" dir="ltr">
            <a
              href={`tel:${STORE_INFO.primaryPhone}`}
              className="inline-flex items-center gap-1.5 font-mono text-mono-md text-light-on-primary hover:text-accent transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-brand-orange shrink-0" aria-hidden="true" />
              <span>{STORE_INFO.primaryPhone}</span>
            </a>
            <span className="text-light-outline-variant/60">|</span>
            <a
              href={`tel:${STORE_INFO.secondaryPhone}`}
              className="font-mono text-mono-md text-light-on-primary hover:text-accent transition-colors tabular-nums"
            >
              {STORE_INFO.secondaryPhone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Header & Navigation */}
      <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant shadow-sm">
        <div className="max-w-7xl mx-auto px-page-margin py-3 flex items-center justify-between gap-gutter-lg">
          {/* Brand Logo & Name */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-gutter-sm sm:gap-gutter-md min-w-0 text-right cursor-pointer"
          >
            <SafeImage
              src={STORE_IMAGES.logo}
              alt="شعار المنصوري عون الله لقطع غيار تويوتا هايلوكس"
              className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded object-contain border border-light-outline-variant bg-light-surface"
              fallbackLabel="م"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-title-lg text-light-primary leading-tight truncate">
                {STORE_INFO.nameAr}
              </span>
              <span className="font-body text-label-sm text-light-on-surface-variant truncate">
                <span className="hidden sm:inline">{STORE_INFO.nameEn} • </span>
                {STORE_INFO.tagline}
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-gutter-xl">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.route, item.sectionId)}
                  className={`font-label text-label-lg whitespace-nowrap shrink-0 pb-1 transition-colors cursor-pointer ${
                    active
                      ? 'text-light-secondary border-b-2 border-light-secondary'
                      : 'text-light-on-surface hover:text-light-secondary border-b-2 border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <a
              href={buildWhatsAppUrl(
                STORE_INFO.whatsappPrimary,
                'السلام عليكم، أود الاستفسار عن قطع غيار تويوتا هايلوكس.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center gap-2 px-gutter-md py-2.5 rounded bg-whatsapp text-on-whatsapp hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-label text-label-lg">واتساب مباشر</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface text-light-primary hover:bg-light-surface-container-low cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-light-outline-variant bg-light-surface px-page-margin py-gutter-md">
            <nav className="flex flex-col gap-gutter-xs" aria-label="قائمة الجوال">
              {NAV_ITEMS.map((item) => {
                const active = isNavActive(item);
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item.route, item.sectionId)}
                    className={`font-label text-label-lg py-2.5 text-right cursor-pointer ${
                      active ? 'text-light-secondary' : 'text-light-on-surface hover:text-light-secondary'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <a
                href={buildWhatsAppUrl(
                  STORE_INFO.whatsappPrimary,
                  'السلام عليكم، أود الاستفسار عن قطع غيار تويوتا هايلوكس.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 sm:hidden inline-flex items-center justify-center gap-2 px-gutter-md py-2.5 rounded bg-whatsapp text-on-whatsapp"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span className="font-label text-label-lg">واتساب مباشر</span>
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Professional Footer */}
      <footer
        id="footer-contact"
        className="bg-brand-navy text-light-on-primary pt-12 pb-8 border-t-4 border-brand-orange"
      >
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-10 border-b border-light-tertiary/40">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <SafeImage
                src={STORE_IMAGES.logo}
                alt="شعار المنصوري عون الله"
                className="w-14 h-14 rounded object-contain bg-light-surface p-1 shrink-0"
                fallbackLabel="م"
              />
              <div>
                <h3 className="font-headline text-title-lg text-light-on-primary">
                  {STORE_INFO.nameAr}
                </h3>
                <p className="font-body text-label-sm text-dark-on-surface-variant">
                  {STORE_INFO.nameEn}
                </p>
              </div>
            </div>
            <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose">
              وجهتك الموثوقة لقطع غيار سيارات تويوتا هايلوكس في السودان — خبرة ميدانية، أصناف
              أصلية وبديلة مضمونة، وخدمة جملة وقطاعي مع شحن لجميع الولايات.
            </p>
          </div>

          {/* Pages Links */}
          <div className="md:col-span-3 flex flex-col gap-gutter-sm items-start">
            <h4 className="font-headline text-title-md text-light-on-primary mb-1">
              روابط سريعة
            </h4>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.route, item.sectionId)}
                className="font-body text-body-md text-dark-on-surface-variant hover:text-accent transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 flex flex-col gap-gutter-sm">
            <h4 className="font-headline text-title-md text-light-on-primary mb-1">
              بيانات التواصل
            </h4>
            <div className="flex items-start gap-gutter-sm">
              <MapPin className="w-5 h-5 text-brand-orange mt-0.5 shrink-0" aria-hidden="true" />
              <p className="font-body text-body-md text-dark-on-surface-variant text-balance">
                {STORE_INFO.address}
              </p>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <Phone className="w-5 h-5 text-brand-orange shrink-0" aria-hidden="true" />
              <div
                className="flex items-center gap-gutter-sm font-mono text-mono-md text-light-on-primary tabular-nums"
                dir="ltr"
              >
                <a href={`tel:${STORE_INFO.primaryPhone}`} className="hover:text-accent">
                  {STORE_INFO.primaryPhone}
                </a>
                <span>–</span>
                <a href={`tel:${STORE_INFO.secondaryPhone}`} className="hover:text-accent">
                  {STORE_INFO.secondaryPhone}
                </a>
              </div>
            </div>
            <div className="pt-2">
              <a
                href={buildWhatsAppUrl(
                  STORE_INFO.whatsappPrimary,
                  'السلام عليكم، أرغب في التواصل مع فريق المنصوري عون الله.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-gutter-lg py-2.5 rounded bg-whatsapp text-on-whatsapp hover:opacity-90 transition-opacity"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span className="font-label text-label-lg">تواصل معنا عبر واتساب</span>
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-page-margin pt-6 flex flex-wrap items-center justify-between gap-gutter-sm">
          <p className="font-body text-label-sm text-dark-on-surface-variant">
            © 2026 المنصوري عون الله لقطع غيار تويوتا هايلوكس. جميع الحقوق محفوظة.
          </p>
          <p className="font-body text-label-sm text-dark-on-surface-variant">
            عطبرة، السودان
          </p>
        </div>
      </footer>
    </div>
  );
};
