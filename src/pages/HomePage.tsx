import React, { useMemo, useState } from 'react';
import {
  BadgeCheck,
  Package,
  MessageCircle,
  Search,
  LayoutGrid,
  Tag,
  Store,
  Truck,
  ArrowLeft,
  X,
} from 'lucide-react';
import {
  HILUX_MODELS,
  PRODUCTS,
  STORE_IMAGES,
  STORE_INFO,
  buildWhatsAppUrl,
} from '../data/storeData';
import { SafeImage } from '../components/SafeImage';
import { ProductCard } from '../components/ProductCard';

interface HomePageProps {
  onSelectProduct: (productId: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

const POPULAR_SEARCHES = ['فحمات فرامل', 'مساعدات أمامية', 'فلاتر زيت وهواء'];

export const HomePage: React.FC<HomePageProps> = ({
  onSelectProduct,
  onScrollToSection,
}) => {
  const [searchInput, setSearchInput] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [activeModelFilter, setActiveModelFilter] = useState<string | null>(null);

  const featuredProducts = useMemo(
    () => PRODUCTS.filter((p) => p.section === 'featured'),
    []
  );
  const latestProducts = useMemo(
    () => PRODUCTS.filter((p) => p.section === 'latest'),
    []
  );

  const filteredResults = useMemo(() => {
    const q = activeQuery.trim().toLowerCase();
    if (!q && !activeModelFilter) return null;

    return PRODUCTS.filter((product) => {
      const matchesModel = activeModelFilter
        ? product.modelEras.includes(activeModelFilter)
        : true;
      if (!q) return matchesModel;

      const haystack = [
        product.name,
        product.shortName,
        product.oem,
        product.oemAlt || '',
        product.category,
        product.description,
      ]
        .join(' ')
        .toLowerCase();

      return matchesModel && haystack.includes(q);
    });
  }, [activeQuery, activeModelFilter]);

  const activeModelMeta = activeModelFilter
    ? HILUX_MODELS.find((m) => m.id === activeModelFilter)
    : null;

  const runSearch = (value: string) => {
    setSearchInput(value);
    setActiveQuery(value);
    if (value.trim()) {
      setTimeout(() => onScrollToSection('featured-products'), 60);
    }
  };

  const handleModelClick = (modelId: string) => {
    setActiveModelFilter(modelId);
    setActiveQuery('');
    setSearchInput('');
    setTimeout(() => onScrollToSection('featured-products'), 60);
  };

  const clearFilters = () => {
    setSearchInput('');
    setActiveQuery('');
    setActiveModelFilter(null);
  };

  return (
    <>
      {/* Hero Section */}
      <section id="home" className="relative bg-brand-navy overflow-hidden">
        <SafeImage
          src={STORE_IMAGES.heroHilux}
          alt="سيارة تويوتا هايلوكس على الطريق"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
          fallbackClassName="absolute inset-0 w-full h-full bg-brand-navy opacity-0"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-brand-navy/95 via-brand-navy/85 to-brand-navy/40" />

        <div className="relative max-w-7xl mx-auto px-page-margin py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div>
              <span
                role="status"
                className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-secondary text-light-on-secondary"
              >
                <BadgeCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-label text-label-sm">
                  المتخصص الأول لقطع غيار تويوتا هايلوكس في السودان
                </span>
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              كل قطع غيار الهايلوكس في مكان واحد
            </h1>

            <p className="font-body text-body-lg text-dark-on-surface max-w-prose text-pretty">
              متخصصون في قطع غيار تويوتا هايلوكس للموديلات القديمة والحديثة، جملة وقطاعي، مع توفير
              القطع الأصلية والبديلة المعتمدة وشحن سريع لجميع الولايات.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              <button
                type="button"
                onClick={() => onScrollToSection('featured-products')}
                className="inline-flex items-center justify-center gap-2 px-gutter-xl py-3.5 rounded bg-light-secondary text-light-on-secondary hover:bg-brand-orange transition-colors cursor-pointer"
              >
                <Package className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="font-label text-label-lg">تصفح المنتجات</span>
              </button>

              <a
                href={buildWhatsAppUrl(
                  STORE_INFO.whatsappPrimary,
                  'السلام عليكم، أود الاستفسار عن قطع غيار تويوتا هايلوكس.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-gutter-xl py-3.5 rounded bg-whatsapp text-on-whatsapp hover:opacity-90 transition-opacity"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="font-label text-label-lg">تواصل معنا عبر واتساب</span>
              </a>
            </div>
          </div>

          {/* Quick Part Lookup Card */}
          <div className="lg:col-span-5">
            <div className="bg-light-surface rounded-md p-gutter-lg border border-light-outline-variant shadow-lg flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <Search className="w-6 h-6 text-light-secondary shrink-0" aria-hidden="true" />
                <h2 className="font-headline text-title-lg text-light-primary">
                  بحث سريع عن قطعة غيار
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                ابحث باسم القطعة أو برقم القطعة الأصلي (OEM) للوصول المباشر.
              </p>

              <form
                role="search"
                onSubmit={(e) => {
                  e.preventDefault();
                  runSearch(searchInput);
                }}
                className="flex items-center w-full rounded border border-light-outline-variant bg-light-surface overflow-hidden focus-within:border-light-primary"
              >
                <input
                  id="hero-search-input"
                  type="search"
                  value={searchInput}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    setActiveQuery(e.target.value);
                  }}
                  aria-label="ابحث باسم القطعة أو رقمها"
                  placeholder="مثال: فحمات فرامل أو 04465-0K240"
                  className="w-full px-gutter-md py-3 border-0 bg-transparent font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
                />
                <button
                  type="submit"
                  aria-label="بحث"
                  className="px-gutter-lg py-3 bg-light-primary text-light-on-primary hover:bg-brand-navy/90 transition-colors flex items-center justify-center cursor-pointer"
                >
                  <Search className="w-5 h-5" aria-hidden="true" />
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-gutter-sm pt-1">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  الأكثر طلباً:
                </span>
                {POPULAR_SEARCHES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => runSearch(term.replace('فلاتر', 'فلتر'))}
                    className="px-gutter-sm py-1 rounded bg-light-surface-container text-light-primary font-body text-label-sm hover:bg-light-primary-container transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store Advantages Section */}
      <section id="advantages" className="bg-light-surface border-b border-light-outline-variant py-12">
        <div className="max-w-7xl mx-auto px-page-margin">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            <article className="h-full bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="w-12 h-12 rounded bg-light-primary-container text-light-on-primary-container flex items-center justify-center">
                <LayoutGrid className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-title text-title-lg text-light-primary">تنوع الأصناف</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                تشكيلة شاملة من قطع المحرك، العفشة، البودي، والكهرباء لمختلف موديلات الهايلوكس.
              </p>
            </article>

            <article className="h-full bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="w-12 h-12 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                <Tag className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-title text-title-lg text-light-primary">أسعار منافسة</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                تسعير عادل ومباشر يضمن لك أعلى جودة بأفضل قيمة في السوق السوداني.
              </p>
            </article>

            <article className="h-full bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="w-12 h-12 rounded bg-light-primary-container text-light-on-primary-container flex items-center justify-center">
                <Store className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-title text-title-lg text-light-primary">بيع جملة وقطاعي</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                نلبي طلبات التجار والورش بكميات الجملة، وكذلك أصحاب السيارات بالقطاعي.
              </p>
            </article>

            <article className="h-full bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="w-12 h-12 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                <Truck className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-title text-title-lg text-light-primary">شحن لجميع الولايات</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                تجهيز وشحن يومي موثوق من عطبرة إلى كافة مدن وولايات السودان.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Featured Products OR Active Filter/Search Results */}
      <section id="featured-products" className="py-14">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          {filteredResults !== null ? (
            <>
              <div className="flex flex-wrap items-end justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
                    {activeModelMeta
                      ? `قطع غيار ${activeModelMeta.title}`
                      : `نتائج البحث: "${activeQuery}"`}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                    تم العثور على {filteredResults.length} صنف متوافق في مستودعاتنا.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded border border-light-outline-variant bg-light-surface text-light-primary hover:bg-light-surface-container-low transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span className="font-label text-label-lg">عرض جميع المنتجات</span>
                </button>
              </div>

              {filteredResults.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
                  {filteredResults.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onSelect={onSelectProduct}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-light-surface rounded-md border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
                  <Package className="w-10 h-10 text-light-on-surface-variant opacity-60" aria-hidden="true" />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-title-lg text-light-primary">
                      لم يتم العثور على هذه القطعة في البحث السريع
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                      يتوفر لدينا أكثر من 5,000 صنف في المخزن. أرسل اسم القطعة أو رقم الشاصيه عبر واتساب وسنوفرها لك فوراً.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
                    <a
                      href={buildWhatsAppUrl(
                        STORE_INFO.whatsappPrimary,
                        `السلام عليكم، أبحث عن قطعة غيار: ${activeQuery}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-gutter-lg py-2.5 rounded bg-whatsapp text-on-whatsapp hover:opacity-90 transition-opacity"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span className="font-label text-label-lg">اطلبها عبر واتساب</span>
                    </a>
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="px-gutter-lg py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-primary hover:bg-light-surface-container-low cursor-pointer"
                    >
                      <span className="font-label text-label-lg">إلغاء البحث</span>
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-end justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
                    المنتجات المميزة
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    الأكثر مبيعاً وثقة لدى ملاك تويوتا هايلوكس والورش المعتمدة.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onScrollToSection('latest-products')}
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-secondary hover:text-light-primary transition-colors cursor-pointer"
                >
                  <span>عرض كل المنتجات</span>
                  <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
                {featuredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={onSelectProduct}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Latest Products Section */}
      <section
        id="latest-products"
        className="bg-light-surface-container py-14 border-y border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
                أحدث المنتجات
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                أصناف وصلت حديثاً إلى مستودعاتنا في عطبرة وجاهزة للشحن الفوري.
              </p>
            </div>
            <span className="px-gutter-md py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
              تحديث يومي للمخزون
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {latestProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Hilux Models We Serve Section */}
      <section id="models" className="py-14 bg-light-surface">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
              الموديلات التي نخدمها
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              نوفر قطع غيار متكاملة لكافة أجيال تويوتا هايلوكس (دبل كابينة وسنجل، ديزل وبنزين، دفع
              رباعي وعادي).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {HILUX_MODELS.map((model) => (
              <button
                key={model.id}
                type="button"
                onClick={() => handleModelClick(model.id)}
                className="h-full bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-light-secondary transition-colors text-right cursor-pointer"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span
                    className="font-mono text-mono-md text-light-secondary tabular-nums text-right"
                    dir="ltr"
                  >
                    {model.years}
                  </span>
                  <h3 className="font-title text-title-lg text-light-primary">{model.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {model.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary">
                  <span>تصفح قطع الموديل</span>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
