import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ZoomIn,
  PackageCheck,
  Car,
  Check,
  MessageCircle,
  Phone,
  ArrowLeft,
  X,
} from 'lucide-react';
import {
  PRODUCTS,
  Product,
  STORE_INFO,
  buildWhatsAppUrl,
} from '../data/storeData';
import { SafeImage } from '../components/SafeImage';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailsPageProps {
  product: Product;
  onSelectProduct: (productId: string) => void;
  onNavigateHome: (sectionId?: string) => void;
}

export const ProductDetailsPage: React.FC<ProductDetailsPageProps> = ({
  product,
  onSelectProduct,
  onNavigateHome,
}) => {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    setGalleryIndex(0);
    setZoomOpen(false);
  }, [product.id]);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen]);

  const gallery = product.gallery.length > 0
    ? product.gallery
    : [{ src: product.image, alt: product.imageAlt }];

  const currentImage = gallery[galleryIndex] || gallery[0];

  const stepGallery = (delta: number) => {
    setGalleryIndex((prev) => (prev + delta + gallery.length) % gallery.length);
  };

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const whatsappMessage = `السلام عليكم، أرغب في طلب ${product.shortName} (${product.oem})`;

  return (
    <>
      {/* Breadcrumb Bar */}
      <div className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin py-3 flex flex-wrap items-center gap-1.5 font-body text-label-sm text-light-on-surface-variant">
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="hover:text-light-primary transition-colors cursor-pointer"
          >
            الرئيسية
          </button>
          <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onNavigateHome('featured-products')}
            className="hover:text-light-primary transition-colors cursor-pointer"
          >
            المنتجات
          </button>
          <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{product.categoryShort}</span>
          <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="text-light-primary font-label">{product.shortName}</span>
        </div>
      </div>

      {/* Product Details Main Section */}
      <section id="product-overview" className="py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Product Image Gallery (6 columns) */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="relative bg-light-surface rounded-md border border-light-outline-variant p-gutter-lg aspect-square flex items-center justify-center overflow-hidden shadow-sm">
              <SafeImage
                src={currentImage.src}
                alt={currentImage.alt}
                className="w-full h-full object-contain transition-transform duration-200"
                fallbackLabel={product.shortName}
              />

              {/* Availability Badge */}
              <span
                role="status"
                className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-success text-on-success"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-body text-label-sm">متوفر في المخزن</span>
              </span>

              {/* Zoom Button */}
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="تكبير الصورة"
                className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-gutter-md py-2 rounded bg-light-primary text-light-on-primary hover:bg-brand-navy/90 transition-colors shadow-sm cursor-pointer"
              >
                <ZoomIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-label text-label-sm">تكبير الصورة</span>
              </button>

              {/* Previous / Next Gallery Arrows */}
              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepGallery(-1)}
                    aria-label="الصورة السابقة"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-light-surface-container border border-light-outline-variant text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepGallery(1)}
                    aria-label="الصورة التالية"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-light-surface-container border border-light-outline-variant text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails Row */}
            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-gutter-sm">
                {gallery.map((img, idx) => {
                  const isActive = idx === galleryIndex;
                  return (
                    <button
                      key={`${product.id}-thumb-${idx}`}
                      type="button"
                      onClick={() => setGalleryIndex(idx)}
                      aria-label={img.alt}
                      className={`bg-light-surface rounded p-2 aspect-square flex items-center justify-center overflow-hidden cursor-pointer transition-colors ${
                        isActive
                          ? 'border-2 border-light-secondary'
                          : 'border border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      <SafeImage
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-full object-contain"
                        fallbackLabel={product.shortName}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Product Information & Actions (6 columns) */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            {/* Header Info Card */}
            <div className="bg-light-surface rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="px-gutter-sm py-1 rounded bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                  {product.originTag}
                </span>
                <span
                  className="font-mono text-mono-md text-light-on-surface-variant bg-light-surface-container px-gutter-sm py-1 rounded tabular-nums"
                  dir="ltr"
                >
                  OEM: {product.oem}
                </span>
              </div>

              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
                {product.name}
              </h1>

              {/* Price & Wholesale/Retail Strip */}
              <div className="flex flex-wrap items-center justify-between gap-gutter-md py-3 border-y border-light-outline-variant">
                <div className="flex items-baseline gap-gutter-sm">
                  <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-secondary tabular-nums">
                    {product.priceFormatted}
                  </span>
                  <span className="font-body text-label-sm text-light-on-surface-variant">
                    سعر القطاعي
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-body text-label-sm text-light-primary">
                  <PackageCheck className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                  <span>متوفر أسعار خاصة للجملة والورش</span>
                </span>
              </div>

              {/* Short Description */}
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md text-light-primary">وصف القطعة</h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {product.description}
                </p>
              </div>

              {/* Compatible Models */}
              <div className="flex flex-col gap-gutter-sm bg-light-surface-container-low rounded p-gutter-md border border-light-outline-variant">
                <div className="flex items-center gap-1.5">
                  <Car className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                  <h2 className="font-title text-title-md text-light-primary">
                    الموديلات المتوافقة مع القطعة
                  </h2>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs font-body text-body-md text-light-on-surface">
                  {product.compatibleModels.map((item) => (
                    <li key={item} className="flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Primary WhatsApp Order CTA & Phone */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm pt-2">
                <a
                  href={buildWhatsAppUrl(STORE_INFO.whatsappPrimary, whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-gutter-xl py-3.5 rounded bg-whatsapp text-on-whatsapp hover:opacity-90 transition-opacity"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="font-label text-label-lg">طلب المنتج عبر واتساب</span>
                </a>

                <a
                  href={`tel:${STORE_INFO.primaryPhone}`}
                  className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3.5 rounded border border-light-outline-variant bg-light-surface text-light-primary hover:bg-light-surface-container-low transition-colors"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="font-label text-label-lg">اتصال مباشر</span>
                </a>
              </div>
            </div>

            {/* Additional Info & Specifications Card */}
            <div className="bg-light-surface rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
              <h2 className="font-headline text-title-lg text-light-primary">
                معلومات إضافية ومواصفات القطعة
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <div className="flex flex-col p-gutter-sm rounded bg-light-surface-container-low">
                  <dt className="font-body text-label-sm text-light-on-surface-variant">
                    رقم القطعة (OEM)
                  </dt>
                  <dd className="font-mono text-mono-md text-light-primary text-right tabular-nums" dir="ltr">
                    {product.oemAlt || product.oem}
                  </dd>
                </div>
                <div className="flex flex-col p-gutter-sm rounded bg-light-surface-container-low">
                  <dt className="font-body text-label-sm text-light-on-surface-variant">
                    بلد المنشأ
                  </dt>
                  <dd className="font-title text-title-md text-light-primary">{product.origin}</dd>
                </div>
                <div className="flex flex-col p-gutter-sm rounded bg-light-surface-container-low">
                  <dt className="font-body text-label-sm text-light-on-surface-variant">
                    نوع البيع
                  </dt>
                  <dd className="font-title text-title-md text-light-primary">{product.saleType}</dd>
                </div>
                <div className="flex flex-col p-gutter-sm rounded bg-light-surface-container-low">
                  <dt className="font-body text-label-sm text-light-on-surface-variant">
                    الشحن والتوصيل
                  </dt>
                  <dd className="font-title text-title-md text-light-primary">{product.shipping}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Related Parts Section */}
      <section className="bg-light-surface-container py-12 border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-light-primary">
                قطع غيار قد تهمك
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                أصناف أخرى متوافقة مع تويوتا هايلوكس في مخازننا.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateHome('featured-products')}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors cursor-pointer"
            >
              <span>العودة للمنتجات</span>
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {relatedProducts.map((related) => (
              <ProductCard
                key={related.id}
                product={related}
                onSelect={onSelectProduct}
                compact
              />
            ))}
          </div>
        </div>
      </section>

      {/* Zoom Lightbox Modal */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-brand-navy/90 flex items-center justify-center p-gutter-lg"
          role="dialog"
          aria-modal="true"
          aria-label="عرض مكبر لصورة القطعة"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative bg-light-surface rounded-md max-w-2xl w-full p-gutter-lg flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
              <h3 className="font-headline text-title-lg text-light-primary">
                معاينة مكبرة للقطعة
              </h3>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="إغلاق"
                className="w-9 h-9 rounded border border-light-outline-variant flex items-center justify-center text-light-primary hover:bg-light-surface-container cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="aspect-square bg-light-surface flex items-center justify-center overflow-hidden">
              <SafeImage
                src={currentImage.src}
                alt={currentImage.alt}
                className="w-full h-full object-contain scale-105"
                fallbackLabel={product.shortName}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
