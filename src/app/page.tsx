"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Shield, Sparkles, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSmallSizeMediumTitles"
        background="fluid"
        cardStyle="solid"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="PK Motors"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Precision Car Care You Can Trust"
      description="Luxurylevel service, honest repairs, and highly skilled workmanship—delivered with the personal touch PK Motors is known for."
      testimonials={[
        {
          name: "Sarah J.",
          handle: "@sarahj",
          testimonial: "PK Motors treated my luxury sedan with such care. Truly the premium alternative to dealerships.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/mechanic-holding-tire-tire-repair-garage-replacement-winter-summer-tires_146671-18338.jpg?_wi=1",
          imageAlt: "luxury car garage interior",
        },
        {
          name: "David M.",
          handle: "@davidm",
          testimonial: "Fast turnaround, clear pricing, and no intimidation. My new regular mechanic.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/mid-adult-manager-using-digital-tablet-while-talking-car-mechanics-auto-repair-shop_637285-4225.jpg?_wi=1",
          imageAlt: "luxury car garage interior",
        },
        {
          name: "Emily R.",
          handle: "@emilyr",
          testimonial: "Excellent workmanship and honest advice. I recommend them to everyone in the community.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/mechanic-using-laptop-while-servicing-car-engine_1170-1295.jpg?_wi=1",
          imageAlt: "luxury car garage interior",
        },
        {
          name: "Michael T.",
          handle: "@michaelt",
          testimonial: "The attention to detail here is unmatched. My car feels brand new again.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/blurred-background-man-s-hand-glove-holds-wrench-front-broken-automobile_146671-16168.jpg?_wi=1",
          imageAlt: "luxury car garage interior",
        },
        {
          name: "Jessica L.",
          handle: "@jessical",
          testimonial: "Professional, clean, and reliable. Finally, a shop I can trust with my exotic car.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/terms-service-conditions-rule-policy-regulation-concept_53876-124149.jpg?_wi=1",
          imageAlt: "luxury car garage interior",
        },
      ]}
      buttons={[
        {
          text: "Book Your Service",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/mechanic-holding-tire-tire-repair-garage-replacement-winter-summer-tires_146671-18338.jpg?_wi=2"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/cheerful-businesswomen-relaxing-cafe_53876-30774.jpg",
          alt: "Customer portrait 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-businesswoman-prepared-meeting_1098-2188.jpg",
          alt: "Customer portrait 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-work_23-2149097924.jpg",
          alt: "Customer portrait 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-business-woman-looking-up-copy-space_1262-3088.jpg",
          alt: "Customer portrait 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/car-dealer-signing-papers_23-2148332939.jpg",
          alt: "Customer portrait 5",
        },
      ]}
      avatarText="Trusted by 500+ happy clients"
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Honest Care, Proven Expertise"
      description="At PK Motors, we combine dealership-level expertise with a transparent, relationship-focused approach to luxury car maintenance."
      metrics={[
        {
          value: "15+",
          title: "Years Experience",
        },
        {
          value: "500+",
          title: "Happy Clients",
        },
        {
          value: "100%",
          title: "Service Guarantee",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/mid-adult-manager-using-digital-tablet-while-talking-car-mechanics-auto-repair-shop_637285-4225.jpg?_wi=2"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Advanced Diagnostics",
          description: "State-of-the-art computer diagnostic systems to identify issues with pinpoint accuracy.",
          icon: Zap,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/mechanic-using-laptop-while-servicing-car-engine_1170-1295.jpg?_wi=2",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-vector/black-white-car-repair-icons_1284-727.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/mechanic-holding-tire-tire-repair-garage-replacement-winter-summer-tires_146671-18338.jpg?_wi=3",
          imageAlt: "engine diagnostic service",
        },
        {
          title: "Luxury Detailing",
          description: "Comprehensive cleaning and restoration services to maintain your vehicle's aesthetic beauty.",
          icon: Sparkles,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/blurred-background-man-s-hand-glove-holds-wrench-front-broken-automobile_146671-16168.jpg?_wi=2",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-car-interior-clean-up-service_23-2149212260.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/mid-adult-manager-using-digital-tablet-while-talking-car-mechanics-auto-repair-shop_637285-4225.jpg?_wi=3",
          imageAlt: "engine diagnostic service",
        },
        {
          title: "Transparent Quotes",
          description: "Clear, detailed breakdown of all services and parts required before any work begins.",
          icon: Shield,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/terms-service-conditions-rule-policy-regulation-concept_53876-124149.jpg?_wi=2",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/white-blank-paper-with-stationeries-smartphone-wooden-table_23-2147885757.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/happy-businesswoman_1098-14872.jpg?_wi=1",
          imageAlt: "engine diagnostic service",
        },
      ]}
      title="Our Specialized Services"
      description="We offer premium maintenance services designed to protect your investment and keep your vehicle in peak condition."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          title: "Routine Maintenance",
          price: "$120",
          period: "/per service",
          features: [
            "Oil Change",
            "Fluid Checks",
            "Tire Pressure",
            "Comprehensive Report",
          ],
          button: {
            text: "Book Now",
            href: "#contact",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=k8rnjg",
          imageAlt: "automotive brand partner logo",
        },
        {
          id: "standard",
          title: "Full Performance",
          price: "$295",
          period: "/per service",
          features: [
            "Routine + Brake Inspection",
            "Battery Test",
            "A/C Performance Check",
            "Premium Wash",
          ],
          button: {
            text: "Book Now",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/mechanic-holding-tire-tire-repair-garage-replacement-winter-summer-tires_146671-18338.jpg?_wi=4",
          imageAlt: "automotive brand partner logo",
        },
        {
          id: "premium",
          title: "Luxury Care Package",
          price: "$450",
          period: "/per service",
          features: [
            "Full Performance + Detailing",
            "Engine Cleaning",
            "Leather Condition",
            "Free Loaner Car",
          ],
          button: {
            text: "Book Now",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/mid-adult-manager-using-digital-tablet-while-talking-car-mechanics-auto-repair-shop_637285-4225.jpg?_wi=4",
          imageAlt: "automotive brand partner logo",
        },
      ]}
      title="Transparent Pricing"
      description="Fair and competitive pricing models that provide exceptional value without compromising on quality."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "James B.",
          role: "Architect",
          company: "DesignCo",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-businesswoman_1098-14872.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Maria L.",
          role: "Physician",
          company: "MedClinic",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-enjoying-her-financially-independence-while-buying-car_23-2149434339.jpg",
        },
        {
          id: "3",
          name: "Thomas K.",
          role: "Executive",
          company: "TechGlobal",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-bald-call-center-man-wearing-headset-sitting-desk-with-work-tools-gesturing-hi-front-isolated-white-wall_141793-94401.jpg",
        },
        {
          id: "4",
          name: "Anita P.",
          role: "Business Owner",
          company: "RetailPlus",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-sitting-cafe-table-gesturing_1262-1141.jpg",
        },
        {
          id: "5",
          name: "Robert S.",
          role: "Consultant",
          company: "StrategyInc",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-businesswoman-smiling-looking-camera-successful-confident-grey-haired-manager-sitting-office-room-workplace-business-management-concept_74855-7343.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "4.9/5",
          label: "Avg. Rating",
        },
        {
          value: "100+",
          label: "Google Reviews",
        },
        {
          value: "90%",
          label: "Referral Rate",
        },
      ]}
      title="Proven Reputation"
      description="Hear directly from the community members who trust PK Motors with their premium vehicles."
    />
  </div>

  <div id="socialproof" data-section="socialproof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Microsoft",
        "Google",
        "Apple",
        "Amazon",
        "Tesla",
        "Toyota",
        "Honda",
      ]}
      title="Trusted By Professionals"
      description="PK Motors is the preferred service partner for local professionals and business owners."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq-1",
          title: "Do you service all luxury brands?",
          content: "Yes, we specialize in high-end vehicle maintenance across major luxury marques.",
        },
        {
          id: "faq-2",
          title: "How long does a typical service take?",
          content: "Most routine services are completed within 2-4 hours, with loaner cars available for more complex repairs.",
        },
        {
          id: "faq-3",
          title: "Do you provide warranties?",
          content: "Absolutely, all our workmanship and parts come with a 12-month or 12,000-mile warranty.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/front-view-male-worker-uniform-holding-sale-nameplate-white-wall_140725-146665.jpg"
      title="Common Questions"
      description="Find answers to the most frequent inquiries about our automotive services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Booking"
      title="Book Your Service"
      description="Schedule your appointment today for premium, honest car care. Please provide your email, and our concierge will reach out to confirm your slot."
      imageSrc="http://img.b2bpic.net/free-photo/man-using-pc-customer-support-job-workplace_482257-125150.jpg"
      inputPlaceholder="Enter your email address"
      buttonText="Request Booking"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="PK Motors"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
