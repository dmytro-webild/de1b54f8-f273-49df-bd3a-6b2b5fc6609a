"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyNine from '@/components/sections/feature/featureCardTwentyNine/FeatureCardTwentyNine';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="small"
        sizing="largeSmallSizeLargeTitles"
        background="noise"
        cardStyle="gradient-radial"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        { name: "الرئيسية", id: "hero" },
        { name: "من نحن", id: "about" },
        { name: "أسطولنا", id: "fleet" },
        { name: "آراء العملاء", id: "testimonials" },
        { name: "اتصل بنا", id: "contact" },
      ]}
      brandName="القيادة الذهبية"
      button={{ text: "احجز الآن", href: "#contact" }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{ variant: "gradient-bars" }}
      title="القيادة الذهبية: رفيقك الفاخر في كل رحلة"
      description="تجربة استئجار سيارات لا مثيل لها في قلب عمّان. أسطول فاخر وخدمة سريعة تليق بتميزك."
      tag="تأجير سيارات فاخرة"
      buttons={[{ text: "احجز سيارتك الآن", href: "#contact" }]}
      mediaItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/luxury-architecture-exterior-design_23-2151920912.jpg", imageAlt: "luxury car rental amman premium" },
        { imageSrc: "http://img.b2bpic.net/free-photo/senior-business-man-talking-phone_1303-23561.jpg", imageAlt: "luxury car rental amman premium" }
      ]}
      mediaAnimation="slide-up"
      rating={5}
      ratingText="تقييم ٤.٧ بناءً على ١١٨ مراجعة"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="نحن نصنع التميز"
      description={[
        "في القيادة الذهبية، ندرك أن سيارتك هي جزء من حضورك. لذا نقدم أسطولاً مختاراً بعناية من أحدث الطرازات العالمية.",        "نلتزم بتقديم خدمة استثنائية تجعل رحلتك في الأردن سهلة ومريحة كما تتمنى."]}
    />
  </div>

  <div id="fleet" data-section="fleet">
      <FeatureCardTwentyNine
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={true}
      features={[
        { title: "صيانة دورية صارمة", description: "جميع سياراتنا تخضع لفحوصات تقنية شاملة قبل تسليمها.", imageSrc: "http://img.b2bpic.net/free-photo/mid-section-mechanic-preparing-check-list_1170-1309.jpg", titleImageSrc: "http://img.b2bpic.net/free-photo/person-preparing-get-driver-license_23-2150167598.jpg", buttonText: "اعرف المزيد" },
        { title: "حجز رقمي سريع", description: "نظام حجز وتوثيق إلكتروني يضمن اختصار الوقت.", imageSrc: "http://img.b2bpic.net/free-photo/couple-using-tablet-car_23-2148693736.jpg", titleImageSrc: "http://img.b2bpic.net/free-photo/distraught-man-making-phone-call-after-moving-into-new-home_637285-12434.jpg", buttonText: "احجز الآن" },
        { title: "خدمات توصيل مرنة", description: "نصل إليك حيثما كنت في عمّان بأسطول حديث ومجهز.", imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-valet-holding-key_23-2149901400.jpg", titleImageSrc: "http://img.b2bpic.net/free-photo/side-view-working-back-car-using-silver-colored-laptop-senior-businessman_146671-14477.jpg", buttonText: "تواصل معنا" }
      ]}
      title="لماذا تختار القيادة الذهبية؟"
      description="نقدم خدمات شاملة تضمن لك الراحة والسرعة في كل تفصيل."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      textboxLayout="split"
      gridVariant="asymmetric-60-wide-40-narrow"
      useInvertedBackground={false}
      animationType="slide-up"
      products={[
        { id: "1", name: "سيدان فاخرة (أبيض)", price: "يبدأ من ٤٥ دينار", variant: "فاخرة", imageSrc: "http://img.b2bpic.net/free-photo/full-length-photo-attractive-young-woman-with-long-hair-walking-street-city-while-looking-away-city-lifestyle_132075-9101.jpg" },
        { id: "2", name: "سيدان رياضية (فضي)", price: "يبدأ من ٥٥ دينار", variant: "رياضية", imageSrc: "http://img.b2bpic.net/free-photo/white-car-turning-city-street-modern-urban-motion_169016-69787.jpg" },
        { id: "3", name: "SUV دفع رباعي (أسود)", price: "يبدأ من ٧٠ دينار", variant: "عائلية", imageSrc: "http://img.b2bpic.net/free-photo/woman-getting-taxi-car_23-2149149625.jpg" }
      ]}
      title="أسطولنا الفاخر"
      description="اختر من بين مجموعة واسعة من السيارات التي تناسب أسلوب حياتك ورحلتك."
    />
  </div>

  <div id="proof" data-section="proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={["عمّان للخدمات", "شريك سفر دولي", "وكالات سياحية", "فنادق كبرى", "شركات مؤتمرات", "مكتب تنظيم رحلات", "شركاء نقل دولي"]}
      title="شركاء النجاح"
      description="نفخر بتعاوننا مع كبرى المؤسسات والجهات التي تثق بخدماتنا."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        { id: "1", title: "خدمة رائعة", quote: "تعامل راقٍ وأسعار ممتازة. شكراً للأخ محمود وفريق العمل.", name: "نور عمرو", role: "عميل متميز", imageSrc: "http://img.b2bpic.net/free-photo/man-is-giving-car-key-somebody_1150-6201.jpg" },
        { id: "2", title: "استقبال مميز", quote: "استقبال رائع، سيارات نظيفة وتعامُل احترافي جداً.", name: "خيري حدود", role: "عميل", imageSrc: "http://img.b2bpic.net/free-photo/happy-fashionable-man-with-stylish-hairstyle-black-shirt-beige-shirt-posing-with-sunglasses-looking-into-camera_197531-27513.jpg" }
      ]}
      title="آراء عملائنا"
      description="تجربتك هي مصدر إلهامنا، نسعد بما يشاركه عملاؤنا عن خدماتنا."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        { id: "1", title: "ما هي الأوراق المطلوبة؟", content: "رخصة قيادة سارية المفعول، بطاقة شخصية، وتأمين مؤقت." },
        { id: "2", title: "هل يتوفر توصيل للمطار؟", content: "نعم، نوفر خدمة التوصيل والاستلام من مطار الملكة علياء الدولي." }
      ]}
      title="أسئلة شائعة"
      description="نجيب على أهم استفساراتكم لضمان تجربة تأجير سلسة."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{ variant: "gradient-bars" }}
      tag="تواصل معنا"
      title="احجز رحلتك القادمة الآن"
      description="فريقنا بانتظار تواصلك لتلبية كافة احتياجاتك في تأجير السيارات."
      buttonText="أرسل طلب الحجز"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="القيادة الذهبية"
      leftLink={{ text: "سياسة الخصوصية", href: "#" }}
      rightLink={{ text: "اتصل بنا: 0793101414", href: "tel:0793101414" }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
