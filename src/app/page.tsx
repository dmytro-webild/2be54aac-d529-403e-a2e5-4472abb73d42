"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="compact"
        sizing="largeSmallSizeMediumTitles"
        background="circleGradient"
        cardStyle="solid"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="iClean Nigeria"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "plain",
      }}
      title="A Spotless Space, Every Single Time"
      description="Professional residential and office cleaning services across Nigeria. We bring hygiene, reliability, and care to your doorstep."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/woman-talking-phone-while-man-cleaning_23-2147766965.jpg",
          alt: "Client",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-businesswoman-with-face-mask-disinfecting-her-desktop-pc-while-working-office-coronavirus-epidemic_637285-5416.jpg",
          alt: "Client",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-with-thumbs-up_1149-1163.jpg",
          alt: "Client",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-men-holding-thumbs-up_23-2148752021.jpg",
          alt: "Client",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-man-servant-cleaning-table_23-2149482298.jpg",
          alt: "Client",
        },
      ]}
      avatarText="Trusted by 500+ happy clients"
      buttons={[
        {
          text: "Book Your Service",
          href: "#contact",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Eco-Friendly Cleaning",
        },
        {
          type: "text",
          text: "24/7 Professional Support",
        },
        {
          type: "text",
          text: "Vetted & Trained Staff",
        },
        {
          type: "text",
          text: "100% Satisfaction Guaranteed",
        },
        {
          type: "text",
          text: "Customized Service Plans",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Experience Professional Hygiene"
      description={[
        "At iClean Nigeria, we don't just dust; we sanitize your environment for better productivity and health.",
        "Our team of trained professionals uses eco-friendly products and meticulous processes to transform your homes and offices.",
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Residential Deep Cleaning",
          description: "Full home sanitation ensuring every corner is spotless and germ-free.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/man-doing-professional-home-cleaning-service_23-2150358962.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/close-up-cleaning-sponge-induction-stove_23-2148224095.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-sitting-near-cleaning-cart_23-2149345542.jpg",
          imageAlt: "home deep cleaning residential",
        },
        {
          title: "Corporate Office Cleaning",
          description: "Maintain your professional image with pristine workspaces and common areas.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/people-taking-care-office-cleaning_23-2149374443.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/professional-cleaning-service-person-cleaning-office_23-2150520588.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/auto-service-salon-doign-car-wrapping_23-2149593846.jpg",
          imageAlt: "home deep cleaning residential",
        },
        {
          title: "Post-Construction Cleaning",
          description: "Expert cleaning for your new home or renovated office space.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/people-disinfecting-biohazard-area_23-2148848562.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/unrecognizable-person-white-protection-suit-disinfecting-public-areas-stop-spreading-highly-contagious-corona-virus_342744-918.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/woman-talking-phone-while-man-cleaning_23-2147766965.jpg",
          imageAlt: "home deep cleaning residential",
        },
      ]}
      showStepNumbers={false}
      title="Tailored Cleaning Solutions"
      description="Customized cleaning plans to suit your specific lifestyle and workspace requirements."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Our Impact in Numbers"
      tag="Trusted Quality"
      metrics={[
        {
          id: "1",
          value: "500+",
          description: "Happy Families Served",
        },
        {
          id: "2",
          value: "120+",
          description: "Office Spaces Cleaned",
        },
        {
          id: "3",
          value: "98%",
          description: "Client Satisfaction Rate",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Funmi Adeyemi",
          handle: "@funmi_a",
          testimonial: "The best cleaning service I have used in Lagos. Reliable and thorough.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/mother-daughter-working-kitchen_1170-2618.jpg",
        },
        {
          id: "2",
          name: "Dr. Emeka Okafor",
          handle: "@dr_emeka",
          testimonial: "My hospital office is always pristine thanks to their team.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/florist-woman-looking-camera-while-planting-flowers-kitchen-home-decoration_482257-8647.jpg",
        },
        {
          id: "3",
          name: "Sarah Balogun",
          handle: "@sarah_b",
          testimonial: "Professional, punctual, and very friendly cleaners. Highly recommend.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/mother-daughter-feeling-exhausted-after-cleaning-home-together_181624-59164.jpg",
        },
        {
          id: "4",
          name: "Tunde Alabi",
          handle: "@tunde_alabi",
          testimonial: "They turned my house into a palace after the renovation. Simply excellent.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-urban-environment-with-thumb-up_23-2147961614.jpg",
        },
        {
          id: "5",
          name: "Chioma Nwosu",
          handle: "@chioma_n",
          testimonial: "Finally a cleaning company that cares about detail. Fantastic job.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-businesswoman-her-coworkers-clapping-hands-meeting-office_637285-207.jpg",
        },
      ]}
      showRating={true}
      title="Client Success Stories"
      description="What our clients in Nigeria say about our service quality."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Do you provide cleaning supplies?",
          content: "Yes, we bring our own high-quality, eco-friendly cleaning supplies and equipment.",
        },
        {
          id: "2",
          title: "Are your cleaners vetted?",
          content: "Absolutely. All our staff undergo thorough background checks and professional training.",
        },
        {
          id: "3",
          title: "Can I book a one-time clean?",
          content: "Yes, we offer both one-time deep cleaning and regular maintenance contracts.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/people-taking-care-office-cleaning_23-2149374446.jpg"
      mediaAnimation="slide-up"
      title="Frequently Asked Questions"
      description="Have questions about our process? We have answers."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Ready for a Cleaner Space?"
      description="Send us a message and we'll be in touch within 24 hours."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Full Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell us about your cleaning needs",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/businesswoman-disinfecting-her-office-desk-due-coronavirus-pandemic_637285-11044.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Services",
              href: "#services",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="iClean Nigeria"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
