import React from 'react';
import {
  Store,
  MapPin,
  MessageCircle,
  Navigation,
  Truck,
  User,
} from 'lucide-react';
import { BRANCHES, STORE_INFO, buildWhatsAppUrl } from '../data/storeData';
import { SafeImage } from '../components/SafeImage';

export const BranchesPage: React.FC = () => {
  return (
    <>
      {/* Page Banner */}
      <section className="bg-brand-navy text-light-on-primary py-12 md:py-16 border-b-4 border-brand-orange">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-sm">
          <div>
            <span
              role="status"
              className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-secondary text-light-on-secondary"
            >
              <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm">مواقعنا ومراكز الخدمة في السودان</span>
            </span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
            فروع المنصوري عون الله
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface max-w-2xl text-pretty">
            تفضل بزيارة أقرب فرع إليك للحصول على قطع غيار تويوتا هايلوكس الأصلية، أو تواصل مباشرة
            مع مسؤول الفرع لطلبات الجملة والقطاعي.
          </p>
        </div>
      </section>

      {/* Branches Grid */}
      <section id="branches-list" className="py-12 md:py-14">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-3 gap-gutter-xl items-stretch">
          {BRANCHES.map((branch) => (
            <article
              key={branch.id}
              className="h-full bg-light-surface rounded-md border border-light-outline-variant overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <div>
                <div className="relative h-56 bg-light-surface-container border-b border-light-outline-variant overflow-hidden">
                  <SafeImage
                    src={branch.image}
                    alt={branch.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackLabel={branch.name}
                  />
                  <span
                    className={`absolute top-3 right-3 px-gutter-md py-1 rounded-full font-label text-label-sm ${
                      branch.badgePrimary
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-secondary text-light-on-secondary'
                    }`}
                  >
                    {branch.badge}
                  </span>
                </div>

                <div className="p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <h2 className="font-headline text-title-lg text-light-primary">
                      {branch.name}
                    </h2>
                    <div className="flex items-start gap-1.5 text-light-on-surface-variant">
                      <MapPin
                        className="w-4 h-4 text-light-secondary mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <p className="font-body text-body-md text-balance">{branch.address}</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-gutter-xs py-3 border-y border-light-outline-variant">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-body text-label-sm text-light-on-surface-variant">
                        {branch.phones.length > 1 ? 'أرقام التواصل:' : 'رقم التواصل:'}
                      </span>
                      <div
                        className="flex items-center gap-1.5 font-mono text-mono-md text-light-primary tabular-nums"
                        dir="ltr"
                      >
                        {branch.phones.map((phone, idx) => (
                          <React.Fragment key={phone}>
                            {idx > 0 && <span>–</span>}
                            <a href={`tel:${phone}`} className="hover:text-light-secondary">
                              {phone}
                            </a>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-body text-label-sm text-light-on-surface-variant">
                        ساعات العمل:
                      </span>
                      <span className="font-body text-label-sm text-light-primary">
                        {branch.hours}
                      </span>
                    </div>
                  </div>

                  {/* Branch Manager Info */}
                  <div className="flex items-center gap-gutter-sm bg-light-surface-container-low rounded p-gutter-sm border border-light-outline-variant">
                    {branch.managerImage ? (
                      <SafeImage
                        src={branch.managerImage}
                        alt={branch.managerName}
                        className="w-12 h-12 rounded-full object-cover border border-light-outline-variant shrink-0"
                        fallbackClassName="w-12 h-12 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                        <User className="w-6 h-6" aria-hidden="true" />
                      </div>
                    )}
                    <div className="flex flex-col">
                      <span className="font-body text-label-sm text-light-on-surface-variant">
                        الموظف المسؤول
                      </span>
                      <span className="font-title text-title-md text-light-primary">
                        {branch.managerName}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-gutter-lg pb-gutter-lg flex flex-wrap items-center gap-gutter-sm">
                <a
                  href={buildWhatsAppUrl(
                    branch.whatsappNumber,
                    `السلام عليكم، أود التواصل مع ${branch.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-gutter-md rounded bg-whatsapp text-on-whatsapp hover:opacity-90 transition-opacity"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="font-label text-label-lg">تواصل واتساب</span>
                </a>
                <a
                  href={`tel:${branch.phones[0]}`}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-gutter-md rounded border border-light-outline-variant bg-light-surface text-light-primary hover:bg-light-surface-container-low transition-colors"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="font-label text-label-lg">الوصول للفرع</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Nationwide Shipping Callout */}
      <section className="py-10 bg-light-surface border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin">
          <div className="bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div className="flex items-start gap-gutter-md">
              <div className="w-12 h-12 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                <Truck className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-title-lg text-light-primary">
                  توصيل وشحن يومي لجميع ولايات السودان
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
                  لا يتوفر فرع في ولايتك؟ نقوم بتجهيز وشحن طلبات الجملة والقطاعي يومياً من فرع
                  عطبرة إلى كافة الولايات عبر شركات النقل المعتمدة.
                </p>
              </div>
            </div>
            <a
              href={buildWhatsAppUrl(
                STORE_INFO.whatsappPrimary,
                'السلام عليكم، أرغب في طلب شحن قطع غيار تويوتا هايلوكس إلى ولايتي.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-gutter-xl py-3 rounded bg-whatsapp text-on-whatsapp hover:opacity-90 transition-opacity shrink-0"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="font-label text-label-lg">اطلب الشحن عبر واتساب</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
