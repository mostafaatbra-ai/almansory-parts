import React, { useState } from 'react';
import {
  Headphones,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ArrowLeft,
  Send,
  CheckCircle2,
} from 'lucide-react';
import {
  HILUX_FORM_MODELS,
  STORE_IMAGES,
  STORE_INFO,
  SUDAN_STATES,
  buildWhatsAppUrl,
} from '../data/storeData';
import { SafeImage } from '../components/SafeImage';

interface ContactPageProps {
  onNavigateBranches: () => void;
}

interface SavedInquiry {
  id: string;
  name: string;
  phone: string;
  city: string;
  model: string;
  orderType: 'قطاعي' | 'جملة';
  details: string;
  createdAt: string;
}

const STORAGE_KEY = 'almansory_inquiries_v1';

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigateBranches }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(SUDAN_STATES[0]);
  const [model, setModel] = useState(HILUX_FORM_MODELS[0]);
  const [orderType, setOrderType] = useState<'قطاعي' | 'جملة'>('قطاعي');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const record: SavedInquiry = {
      id: `${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      city,
      model,
      orderType,
      details: details.trim(),
      createdAt: new Date().toLocaleDateString('ar-SD'),
    };
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as SavedInquiry[];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 20)));
    } catch {
      // Ignore storage quota issues
    }
    setSubmitted(true);
  };

  const getWhatsAppInquiryUrl = () => {
    const msg = `السلام عليكم، أنا ${name.trim() || 'عميل'} من ${city}.\nنوع الطلب: ${orderType}\nالموديل: ${model}\nالقطعة المطلوبة: ${details.trim() || 'استفسار عن قطعة غيار'}${phone.trim() ? `\nرقم التواصل: ${phone.trim()}` : ''}`;
    return buildWhatsAppUrl(STORE_INFO.whatsappPrimary, msg);
  };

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
              <Headphones className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm">خدمة سريعة للقطاعي والجملة</span>
            </span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
            تواصل معنا
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface max-w-2xl text-pretty">
            هل تبحث عن قطعة معينة لسيارتك الهايلوكس أو ترغب في تسعيرة جملة؟ تواصل معنا مباشرة عبر
            الهاتف أو واتساب أو أرسل استفسارك الآن.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section id="contact-section" className="py-12 md:py-14">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Right Column: Contact Details & Direct Channels (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            {/* Direct WhatsApp & Phone Card */}
            <div className="bg-light-surface rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
              <h2 className="font-headline text-title-lg text-light-primary">
                أرقام الهاتف والواتساب
              </h2>

              <div className="flex flex-col gap-gutter-sm">
                <a
                  href={`tel:${STORE_INFO.primaryPhone}`}
                  className="flex items-center justify-between p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary transition-colors"
                >
                  <div className="flex items-center gap-gutter-sm">
                    <div className="w-10 h-10 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-body text-label-sm text-light-on-surface-variant">
                        المبيعات وخدمة العملاء
                      </span>
                      <span
                        className="font-mono text-title-md text-light-primary tabular-nums text-right"
                        dir="ltr"
                      >
                        {STORE_INFO.primaryPhone}
                      </span>
                    </div>
                  </div>
                  <span className="font-label text-label-sm text-light-secondary">اتصال الآن</span>
                </a>

                <a
                  href={`tel:${STORE_INFO.secondaryPhone}`}
                  className="flex items-center justify-between p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary transition-colors"
                >
                  <div className="flex items-center gap-gutter-sm">
                    <div className="w-10 h-10 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-body text-label-sm text-light-on-surface-variant">
                        طلبات الجملة والشحن للولايات
                      </span>
                      <span
                        className="font-mono text-title-md text-light-primary tabular-nums text-right"
                        dir="ltr"
                      >
                        {STORE_INFO.secondaryPhone}
                      </span>
                    </div>
                  </div>
                  <span className="font-label text-label-sm text-light-secondary">اتصال الآن</span>
                </a>
              </div>

              <a
                href={buildWhatsAppUrl(
                  STORE_INFO.whatsappPrimary,
                  'السلام عليكم، أرغب في التواصل مع فريق المنصوري عون الله.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-gutter-xl py-3.5 rounded bg-whatsapp text-on-whatsapp hover:opacity-90 transition-opacity"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="font-label text-label-lg">تواصل معنا عبر واتساب مباشر</span>
              </a>
            </div>

            {/* Address & Location Card */}
            <div className="bg-light-surface rounded-md border border-light-outline-variant overflow-hidden shadow-sm">
              <div className="h-44 bg-light-surface-container border-b border-light-outline-variant">
                <SafeImage
                  src={STORE_IMAGES.storeFrontAtbara}
                  alt="موقع المنصوري عون الله في عطبرة المنطقة الصناعية الجديدة"
                  className="w-full h-full object-cover"
                  fallbackLabel="عطبرة — المنطقة الصناعية الجديدة"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-start gap-gutter-sm">
                  <MapPin
                    className="w-6 h-6 text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-title-md text-light-primary">
                      العنوان الرئيسي
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                      {STORE_INFO.address}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-gutter-sm pt-2 border-t border-light-outline-variant text-light-on-surface-variant">
                  <Clock className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                  <span className="font-body text-label-sm">{STORE_INFO.hours}</span>
                </div>
                <button
                  type="button"
                  onClick={onNavigateBranches}
                  className="mt-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-gutter-md rounded border border-light-outline-variant bg-light-surface-container-low text-light-primary hover:bg-light-surface-container transition-colors cursor-pointer"
                >
                  <span className="font-label text-label-lg">عرض جميع الفروع</span>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Left Column: Inquiry & Part Request Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-light-surface rounded-md border border-light-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg shadow-sm">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-light-primary">
                  استفسار أو طلب قطعة غيار
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  أدخل بياناتك ورقم أو اسم القطعة المطلوبة وسيرد عليك فريقنا بالتوفر والسعر فوراً.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="customer-name"
                      className="font-label text-label-lg text-light-primary"
                    >
                      الاسم الكامل
                    </label>
                    <input
                      id="customer-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setSubmitted(false);
                      }}
                      placeholder="مثال: محمد أحمد عثمان"
                      className="w-full rounded border border-light-outline-variant bg-light-surface px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-0"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="customer-phone"
                      className="font-label text-label-lg text-light-primary"
                    >
                      رقم الهاتف / واتساب
                    </label>
                    <input
                      id="customer-phone"
                      type="tel"
                      required
                      dir="ltr"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setSubmitted(false);
                      }}
                      placeholder="09xxxxxxxx / 01xxxxxxxx"
                      className="w-full rounded border border-light-outline-variant bg-light-surface px-gutter-md py-2.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums focus:border-light-primary focus:outline-none focus:ring-0"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="customer-city"
                      className="font-label text-label-lg text-light-primary"
                    >
                      الولاية / المدينة
                    </label>
                    <select
                      id="customer-city"
                      value={city}
                      onChange={(e) => {
                        setCity(e.target.value);
                        setSubmitted(false);
                      }}
                      className="w-full rounded border border-light-outline-variant bg-light-surface px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-0"
                    >
                      {SUDAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="hilux-model"
                      className="font-label text-label-lg text-light-primary"
                    >
                      موديل تويوتا هايلوكس
                    </label>
                    <select
                      id="hilux-model"
                      value={model}
                      onChange={(e) => {
                        setModel(e.target.value);
                        setSubmitted(false);
                      }}
                      className="w-full rounded border border-light-outline-variant bg-light-surface px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-0"
                    >
                      {HILUX_FORM_MODELS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-light-primary">نوع الطلب</span>
                  <div className="flex flex-wrap items-center gap-gutter-md">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="order_type"
                        value="قطاعي"
                        checked={orderType === 'قطاعي'}
                        onChange={() => {
                          setOrderType('قطاعي');
                          setSubmitted(false);
                        }}
                        className="accent-light-secondary w-4 h-4"
                      />
                      <span className="font-body text-body-md text-light-on-surface">
                        قطاعي (للسيارة الشخصية)
                      </span>
                    </label>
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="order_type"
                        value="جملة"
                        checked={orderType === 'جملة'}
                        onChange={() => {
                          setOrderType('جملة');
                          setSubmitted(false);
                        }}
                        className="accent-light-secondary w-4 h-4"
                      />
                      <span className="font-body text-body-md text-light-on-surface">
                        جملة (للتجار والورش)
                      </span>
                    </label>
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="part-details"
                    className="font-label text-label-lg text-light-primary"
                  >
                    اسم القطعة المطلوبة أو رقمها (OEM)
                  </label>
                  <textarea
                    id="part-details"
                    rows={4}
                    required
                    value={details}
                    onChange={(e) => {
                      setDetails(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="اكتب اسم القطعة أو رقمها الأصلي أو رقم الشاصيه للمطابقة الدقيقة..."
                    className="w-full rounded border border-light-outline-variant bg-light-surface px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-0"
                  />
                </div>

                {submitted && (
                  <div
                    role="status"
                    className="flex items-start gap-2 rounded p-gutter-md bg-light-primary-container text-light-on-primary-container font-body text-body-md"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-success" aria-hidden="true" />
                    <span>
                      تم استلام استفسارك بنجاح! سيتواصل معك فريق المنصوري عون الله في أقرب وقت.
                    </span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm pt-2">
                  <a
                    href={getWhatsAppInquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-gutter-xl py-3.5 rounded bg-whatsapp text-on-whatsapp hover:opacity-90 transition-opacity"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span className="font-label text-label-lg">إرسال الطلب عبر واتساب</span>
                  </a>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-gutter-xl py-3.5 rounded bg-light-primary text-light-on-primary hover:bg-brand-navy/90 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="font-label text-label-lg">إرسال الرسالة</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
