import React from 'react';
import {
  Award,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Headphones,
} from 'lucide-react';
import { STORE_IMAGES, STORE_INFO, buildWhatsAppUrl } from '../data/storeData';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigateHome: (sectionId?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigateHome }) => {
  return (
    <>
      {/* Page Banner */}
      <section className="relative bg-brand-navy overflow-hidden">
        <SafeImage
          src={STORE_IMAGES.storeFrontAtbara}
          alt="الواجهة الخارجية لمتجر المنصوري عون الله في عطبرة"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
          fallbackClassName="absolute inset-0 w-full h-full bg-brand-navy opacity-0"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-brand-navy/95 via-brand-navy/85 to-brand-navy/60" />

        <div className="relative max-w-7xl mx-auto px-page-margin py-14 md:py-20 flex flex-col gap-gutter-md">
          <div>
            <span
              role="status"
              className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-secondary text-light-on-secondary"
            >
              <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm">
                خبرة وثقة في قطع غيار تويوتا هايلوكس
              </span>
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary max-w-3xl text-balance">
            قصة المنصوري عون الله
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface max-w-2xl text-pretty">
            شريككم الموثوق في توفير قطع غيار تويوتا هايلوكس الأصلية والبديلة المعتمدة في السودان،
            بخبرة ميدانية تمتد لسنوات في خدمة الأفراد، الورش، وتجار الجملة.
          </p>
        </div>
      </section>

      {/* Our Story & Experience */}
      <section id="about-story" className="py-14 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
              تخصص دقيق في كل تفاصيل الهايلوكس
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              انطلق متجر <strong className="text-light-primary">المنصوري عون الله</strong> من قلب
              المنطقة الصناعية الجديدة بمدينة عطبرة برؤية واضحة: أن يجد مالك سيارة تويوتا هايلوكس أو
              الفني المختص كل قطعة غيار يحتاجها في مكان واحد وبضمان حقيقي.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              ندرك تماماً طبيعة الطرق والعمل الشاق في السودان، لذلك نركز على توفير القطع التي تتحمل
              الظروف القاسية لمختلف أجيال الهايلوكس — بدءاً من الموديلات الكلاسيكية في التسعينات
              وحتى أحدث موديلات ريفو وروكو، مع التزام تام بمطابقة أرقام القطع الأصلية (OEM).
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              <button
                type="button"
                onClick={() => onNavigateHome('featured-products')}
                className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary hover:bg-brand-navy/90 transition-colors cursor-pointer"
              >
                <span className="font-label text-label-lg">تصفح كتالوج القطع</span>
              </button>
              <a
                href={buildWhatsAppUrl(
                  STORE_INFO.whatsappPrimary,
                  'السلام عليكم، أود استشارة فنية حول قطعة غيار لتويوتا هايلوكس.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded border border-light-outline-variant bg-light-surface text-light-primary hover:bg-light-surface-container-low transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-whatsapp shrink-0" aria-hidden="true" />
                <span className="font-label text-label-lg">استشارة فنية عبر واتساب</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-md overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container-low">
              <SafeImage
                src={STORE_IMAGES.warehouseShelves}
                alt="رفوف ومخزن قطع غيار تويوتا هايلوكس في المنصوري عون الله"
                className="w-full h-auto object-cover aspect-[4/3]"
                fallbackLabel="مخزن المنصوري عون الله"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Metrics Strip */}
      <section className="py-12 bg-light-surface-container border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          <div className="bg-light-surface rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-xs text-center">
            <span className="font-display text-headline-lg-mobile md:text-headline-lg text-light-secondary tabular-nums">
              +15 سنة
            </span>
            <span className="font-title text-title-md text-light-primary">
              خبرة في السوق السوداني
            </span>
            <span className="font-body text-label-sm text-light-on-surface-variant">
              تخصص مستمر في تويوتا هايلوكس
            </span>
          </div>
          <div className="bg-light-surface rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-xs text-center">
            <span className="font-display text-headline-lg-mobile md:text-headline-lg text-light-secondary tabular-nums">
              +5,000
            </span>
            <span className="font-title text-title-md text-light-primary">
              صنف وقطعة متوفرة
            </span>
            <span className="font-body text-label-sm text-light-on-surface-variant">
              ميكانيكا، عفشة، كهرباء وبودي
            </span>
          </div>
          <div className="bg-light-surface rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-xs text-center">
            <span className="font-display text-headline-lg-mobile md:text-headline-lg text-light-secondary tabular-nums">
              18 ولاية
            </span>
            <span className="font-title text-title-md text-light-primary">
              شحن وتوصيل يومي
            </span>
            <span className="font-body text-label-sm text-light-on-surface-variant">
              تغليف آمن وسريع من عطبرة
            </span>
          </div>
          <div className="bg-light-surface rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-xs text-center">
            <span className="font-display text-headline-lg-mobile md:text-headline-lg text-light-secondary tabular-nums">
              جملة وقطاعي
            </span>
            <span className="font-title text-title-md text-light-primary">
              مرونة في الطلبات
            </span>
            <span className="font-body text-label-sm text-light-on-surface-variant">
              أسعار خاصة للتجار والورش
            </span>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-14 bg-light-surface">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
              ركائز عملنا في المنصوري عون الله
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              نلتزم بثلاثة مبادئ أساسية في كل قطعة تخرج من متجرنا إلى سيارتك أو ورشتك.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="h-full bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="w-12 h-12 rounded bg-light-primary-container text-light-on-primary-container flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-title text-title-lg text-light-primary">الثقة والمصداقية</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                نوضح للعميل بدقة نوع القطعة (أصلية وكالة أو بديل معتمد) مع مطابقة رقم الهيكل أو رقم
                القطعة قبل الشراء أو الشحن.
              </p>
            </article>

            <article className="h-full bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="w-12 h-12 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                <Sparkles className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-title text-title-lg text-light-primary">الجودة والأداء</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                ننتقي قطع الغيار من مصادر موثوقة تضمن عمر خدمة أطول وأداءً مستقراً في الطرق الوعرة
                ودرجات الحرارة العالية.
              </p>
            </article>

            <article className="h-full bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="w-12 h-12 rounded bg-light-primary-container text-light-on-primary-container flex items-center justify-center">
                <Headphones className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-title text-title-lg text-light-primary">خدمة العملاء السريعة</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                فريقنا متاح عبر الهاتف وواتساب لتحديد القطعة المناسبة لموديل سيارتك وتجهيزها للشحن في
                أسرع وقت ممكن.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Real Store & Products Showcase */}
      <section className="py-14 bg-light-surface-container border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-light-primary">
              لقطات من المتجر والمنتجات
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              نظرة على مقرنا في عطبرة وتنظيم مخزون قطع الغيار الأصلية.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <figure className="bg-light-surface rounded-md border border-light-outline-variant overflow-hidden shadow-sm">
              <SafeImage
                src={STORE_IMAGES.storeFrontAtbara}
                alt="واجهة متجر المنصوري عون الله في عطبرة"
                className="w-full h-56 object-cover"
                fallbackLabel="المقر الرئيسي — عطبرة الصناعية"
              />
              <figcaption className="p-gutter-md font-title text-title-md text-light-primary">
                المقر الرئيسي — عطبرة الصناعية
              </figcaption>
            </figure>

            <figure className="bg-light-surface rounded-md border border-light-outline-variant overflow-hidden shadow-sm">
              <SafeImage
                src={STORE_IMAGES.warehouseShelves}
                alt="مخزون قطع غيار تويوتا هايلوكس"
                className="w-full h-56 object-cover"
                fallbackLabel="تنظيم وتخزين الأصناف الأصلية"
              />
              <figcaption className="p-gutter-md font-title text-title-md text-light-primary">
                تنظيم وتخزين الأصناف الأصلية
              </figcaption>
            </figure>

            <figure className="bg-light-surface rounded-md border border-light-outline-variant overflow-hidden shadow-sm">
              <SafeImage
                src={STORE_IMAGES.brakePadsBox}
                alt="قطع غيار تويوتا أصلية في عبواتها"
                className="w-full h-56 object-contain bg-light-surface p-gutter-sm"
                fallbackLabel="فحص ومطابقة أرقام OEM"
              />
              <figcaption className="p-gutter-md font-title text-title-md text-light-primary">
                فحص ومطابقة أرقام OEM
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
};
