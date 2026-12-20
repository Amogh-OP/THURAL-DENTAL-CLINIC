export interface TreatmentFaq {
  question: string;
  answer: string;
}

export interface Treatment {
  id: string;
  slug: "braces" | "invisalign" | "dental-implants" | "dental-laser-treatments";
  number: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  cardDescription: string;
  image: string;
  imageAlt: string;
  /** True when the image uses a refined editorial artwork framing rather than photography. */
  isEditorialGraphic?: boolean;
  heroCaption: string;
  overview: string[];
  consultationPoints: string[];
  considerations: {
    title: string;
    description: string;
  }[];
  faqs: TreatmentFaq[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface GalleryCase {
  id: string;
  title: string;
  category: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  /** Must be explicitly true before rendering any real patient case photo. */
  consentVerified: boolean;
  notes?: string;
}

export interface JourneyStep {
  step: string;
  title: string;
  description: string;
  detail: string;
  icon: "message" | "calendar" | "compass" | "sparkles";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Central Clinic Configuration
 * -------------------------------------------------------------------------
 * Update this single file to customize clinic details, unverified address/
 * hours fields, doctor portrait, and consented smile gallery photographs.
 *
 * IMPORTANT: Never add fabricated credentials, patient counts, reviews,
 * awards, certifications, or unverified street addresses.
 */
export const clinicConfig = {
  /** Production URL used for canonical links, sitemap, and Open Graph metadata. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://thukraldentalclinic.in",

  brand: {
    clinicName: "Thukral Dental Clinic",
    shortName: "Thukral Dental",
    tagline: "Orthodontics & Contemporary Dental Care",
    establishedYear: "2015",
    city: "Varanasi",
    region: "Uttar Pradesh",
    country: "India",
    locationLabel: "Varanasi, India",
  },

  doctor: {
    name: "Dr. Anchit Thukral",
    qualification: "MDS — Orthodontist",
    qualificationShort: "MDS Orthodontist",
    experienceLabel: "Practicing Since 2015",
    /**
     * Supply a verified portrait path inside /public/images/ (e.g. "/images/dr-anchit-thukral.jpg").
     * When null, the website displays a calm architectural consultation studio visual
     * with a subtle editorial caption instead of a fabricated portrait.
     */
    portraitUrl: null as string | null,
    portraitAlt: "Dr. Anchit Thukral, MDS Orthodontist at Thukral Dental Clinic, Varanasi",
    studioFallbackImage: "/images/studio-interior.jpg",
    studioFallbackAlt:
      "Serene architectural consultation room with warm ivory plaster, travertine table, and muted teal armchair",
    bioParagraphs: [
      "Led by Dr. Anchit Thukral, an MDS orthodontist practicing since 2015, Thukral Dental Clinic in Varanasi is built around unhurried, individualized dental care.",
      "Every consultation begins with listening to your concerns, examining your teeth and bite carefully, and explaining suitable treatment pathways in clear, plain language — without pressure or one-size-fits-all recommendations.",
      "Whether you are exploring braces, clear aligners, tooth replacement options, or laser dental care, your plan is shaped around your clinical needs, comfort, and long-term oral health.",
    ],
    /**
     * Editable biography slots — fill in only verified factual details when ready.
     */
    editableDetails: {
      educationNote: "Add verified college / university details in src/config/clinic.ts",
      registrationNumber: null as string | null,
      languagesSpoken: null as string | null,
      focusAreas: [
        "Orthodontic alignment for teens & adults",
        "Individualized bite & facial harmony assessments",
        "Transparent consultation-first treatment planning",
      ],
    },
  },

  contact: {
    /** Display phone number supplied by the clinic. */
    phoneDisplay: "+91 82997 19955",
    /** E.164 format for tel: links. */
    phoneHref: "+918299719955",
    /** Digits-only international number for wa.me links. */
    whatsappNumber: "918299719955",
    /** Exact Google Maps link supplied by the clinic. */
    googleMapsUrl: "https://maps.app.goo.gl/bpcVhxzGLykyx9dp8",
    /**
     * Optional verified email address (leave null until supplied).
     */
    email: null as string | null,
    /**
     * Optional verified street address details (leave null until confirmed by the clinic).
     * Never guess or hardcode an unverified address.
     */
    streetAddress: null as string | null,
    landmark: null as string | null,
    postalCode: null as string | null,
    /**
     * Editable opening hours (leave empty until confirmed by the clinic).
     * Example when ready: [{ days: "Monday – Saturday", hours: "10:00 AM – 7:00 PM" }]
     */
    openingHours: [] as { days: string; hours: string }[],
    hoursNote:
      "Clinic hours are shared directly when you confirm your consultation on WhatsApp or by phone.",
  },

  navigation: [
    { label: "Home", href: "/#home" },
    { label: "About Doctor", href: "/#about" },
    { label: "Treatments", href: "/#treatments" },
    { label: "Patient Journey", href: "/#journey" },
    { label: "FAQs", href: "/#faqs" },
    { label: "Contact", href: "/#contact" },
  ],

  hero: {
    eyebrow: "Varanasi · Orthodontic & Dental Studio",
    headline: "Your Smile, Reimagined.",
    supportingCopy:
      "Personalized orthodontic and dental care in Varanasi, led by an MDS orthodontist practicing since 2015.",
    primaryCta: "Book on WhatsApp",
    secondaryCta: "Explore Treatments",
    image: "/images/hero-aligner.jpg",
    imageAlt:
      "Sculptural translucent clear dental arch resting on a curved warm ivory travertine stone surface under soft editorial lighting",
    trustIndicators: [
      "MDS Orthodontist",
      "Practicing Since 2015",
      "Varanasi Clinic",
    ],
  },

  patientJourney: [
    {
      step: "01",
      title: "Connect on WhatsApp",
      description:
        "Share your name and preferred treatment to request an appointment window directly with the clinic.",
      detail: "Quick, direct coordination",
      icon: "message",
    },
    {
      step: "02",
      title: "Attend a consultation",
      description:
        "Meet Dr. Anchit Thukral in Varanasi for a calm clinical evaluation of your teeth, gums, and bite.",
      detail: "Individual assessment",
      icon: "calendar",
    },
    {
      step: "03",
      title: "Discuss treatment options",
      description:
        "Understand which options may be suitable, realistic considerations, approximate timelines, and fees.",
      detail: "Clear, informed choices",
      icon: "compass",
    },
    {
      step: "04",
      title: "Plan follow-up care",
      description:
        "Follow a structured review and maintenance schedule designed around your comfort and ongoing oral health.",
      detail: "Thoughtful continuity",
      icon: "sparkles",
    },
  ] satisfies JourneyStep[],

  /**
   * Smile Gallery Configuration
   * -----------------------------------------------------------------------
   * Strictly hidden on the public website until real, consented patient
   * photographs are added AND `enabled` is set to `true`.
   * Every item must also have `consentVerified: true`.
   */
  gallery: {
    enabled: false,
    eyebrow: "Clinical Portfolio",
    headline: "Documented Care, With Consent",
    subtitle:
      "Verified clinical case photographs are displayed only with explicit patient consent and clinical context.",
    items: [] as GalleryCase[],
  },

  faqs: [
    {
      id: "book-consultation",
      question: "How do I book a consultation?",
      answer:
        "You can tap any \"Book on WhatsApp\" or \"Book Appointment\" button to open our enquiry dialog, enter your name and preferred treatment, and send a pre-filled WhatsApp message directly to +91 82997 19955. You may also call the clinic directly. Please note that your appointment is confirmed only after the clinic responds with available timing.",
    },
    {
      id: "braces-vs-aligners",
      question: "What is the difference between braces and clear aligners?",
      answer:
        "Braces are fixed orthodontic appliances attached to the teeth and adjusted periodically during visits. Clear aligners are removable, custom-shaped transparent trays worn in a planned sequence. Each approach has distinct clinical considerations, comfort factors, and care routines — a consultation helps clarify which option fits your orthodontic needs.",
    },
    {
      id: "treatment-suitability",
      question: "How do I know which treatment is suitable for me?",
      answer:
        "Treatment suitability can only be determined after an in-person clinical examination by a qualified dentist or orthodontist. During your consultation, Dr. Anchit Thukral evaluates tooth alignment, bite relationship, gum and bone health, and your personal goals before recommending appropriate options.",
    },
    {
      id: "consultation-fees",
      question: "How can I ask about consultation fees and treatment timelines?",
      answer:
        "Because every smile and clinical case is unique, consultation fees, estimated costs, and expected treatment timelines vary from person to person. Please reach out via WhatsApp or phone to ask about current consultation fees, and detailed estimates will be discussed after your assessment.",
    },
    {
      id: "clinic-location",
      question: "Where is the clinic located?",
      answer:
        "Thukral Dental Clinic is located in Varanasi, India. You can open our exact pin using the Google Maps directions link in the Contact section or reach out on WhatsApp for directions and landmark guidance before your visit.",
    },
    {
      id: "contact-clinic",
      question: "How can I contact the clinic directly?",
      answer:
        "You can message us on WhatsApp or call us directly at +91 82997 19955. For appointment requests, using the quick enquiry form helps the clinic respond efficiently with available consultation slots.",
    },
  ] satisfies FaqItem[],

  treatments: [
    {
      id: "braces",
      slug: "braces",
      number: "01",
      title: "Braces",
      shortTitle: "Braces",
      eyebrow: "Orthodontic Alignment",
      summary:
        "Structured orthodontic care designed to guide tooth alignment and bite harmony through carefully planned adjustments.",
      cardDescription:
        "Thoughtfully planned orthodontic braces tailored to your bite and alignment needs following a detailed consultation.",
      image: "/images/studio-interior.jpg",
      imageAlt:
        "Warm ivory orthodontic consultation room representing individualized braces planning at Thukral Dental Clinic in Varanasi",
      isEditorialGraphic: true,
      heroCaption: "Fixed Orthodontic Appliances · Individualized Planning",
      overview: [
        "Orthodontic braces remain one of the most versatile and well-established methods for addressing tooth crowding, spacing, and bite irregularities in teenagers and adults.",
        "At Thukral Dental Clinic in Varanasi, orthodontic care is led by Dr. Anchit Thukral (MDS Orthodontist). Your consultation focuses on evaluating how your teeth meet, understanding your priorities, and discussing whether fixed braces — and which style of appliance — may suit your needs.",
        "Because each case moves differently, expected timelines, appointment intervals, and ongoing home-care instructions are always discussed individually after your clinical examination.",
      ],
      consultationPoints: [
        "Clinical assessment of tooth alignment, spacing, and bite relationship",
        "Review of gum health and oral hygiene readiness prior to starting",
        "Discussion of suitable fixed brace options and practical day-to-day care",
        "Clear explanation of follow-up review frequency and retention planning",
      ],
      considerations: [
        {
          title: "Personalized Selection",
          description:
            "The choice between conventional and more discreet bracket options depends on clinical requirements, comfort preferences, and assessment.",
        },
        {
          title: "Routine Reviews",
          description:
            "Fixed braces involve scheduled adjustment visits so tooth movement can be monitored safely and thoughtfully over time.",
        },
        {
          title: "Oral Hygiene & Comfort",
          description:
            "Dedicated brushing techniques and simple dietary guidance help keep teeth and gums healthy throughout orthodontic care.",
        },
      ],
      faqs: [
        {
          question: "Who can consider orthodontic braces?",
          answer:
            "Both teenagers and adults may be candidates for braces depending on the health of their teeth, gums, and supporting bone. An in-person orthodontic evaluation confirms suitability.",
        },
        {
          question: "How often are follow-up visits needed?",
          answer:
            "Visit intervals depend on the specific appliance and treatment plan discussed during your consultation. Your schedule will be mapped out before treatment begins.",
        },
        {
          question: "How long does braces treatment usually take?",
          answer:
            "Duration varies significantly based on the complexity of alignment and bite concerns. Dr. Anchit Thukral will share an individualized estimate following assessment.",
        },
      ],
      seo: {
        title: "Braces in Varanasi | Thukral Dental Clinic",
        description:
          "Explore orthodontic braces consultation in Varanasi with Dr. Anchit Thukral (MDS Orthodontist), practicing since 2015 at Thukral Dental Clinic.",
        keywords: [
          "braces in Varanasi",
          "orthodontist in Varanasi",
          "orthodontic consultation Varanasi",
          "Dr. Anchit Thukral",
        ],
      },
    },
    {
      id: "invisalign",
      slug: "invisalign",
      number: "02",
      title: "Invisalign",
      shortTitle: "Invisalign",
      eyebrow: "Clear Aligner Therapy",
      summary:
        "A discreet, removable approach to orthodontic alignment using sequences of custom-contoured transparent trays.",
      cardDescription:
        "Discreet clear aligner consultations exploring whether removable transparent trays fit your clinical needs and lifestyle.",
      image: "/images/hero-aligner.jpg",
      imageAlt:
        "Crystal-clear removable orthodontic aligner tray on a curved warm ivory travertine stone wave in soft sunlight",
      heroCaption: "Clear Aligners · Discreet & Removable Option",
      overview: [
        "Clear aligner therapy uses a series of smooth, transparent, removable trays designed to guide teeth gradually toward planned positions.",
        "If you are considering Invisalign or clear aligners in Varanasi, the first step is a thorough orthodontic consultation. Suitability depends on the type and complexity of your alignment and bite needs, as well as everyday wear consistency.",
        "During your appointment, Dr. Anchit Thukral reviews whether clear aligners or fixed braces may be more appropriate for your goals, explaining practical expectations clearly and objectively.",
      ],
      consultationPoints: [
        "Evaluation of whether your alignment concerns suit clear aligner therapy",
        "Honest comparison with fixed orthodontic braces for your specific case",
        "Guidance on daily wear commitment, removal for meals, and tray hygiene",
        "Overview of review appointments and post-treatment retainer planning",
      ],
      considerations: [
        {
          title: "Case-Dependent Suitability",
          description:
            "Clear aligners are well suited to many alignment concerns, while certain complex bite movements may respond better to alternative approaches.",
        },
        {
          title: "Removable Convenience",
          description:
            "Trays are removed for eating and brushing, making routine oral hygiene straightforward when worn consistently as advised.",
        },
        {
          title: "Consistent Wear Matters",
          description:
            "Progress relies closely on following the prescribed wear schedule and attending periodic check-ins with your orthodontist.",
        },
      ],
      faqs: [
        {
          question: "Is Invisalign suitable for every orthodontic concern?",
          answer:
            "Not every case is best addressed with clear aligners. Suitability depends on a detailed orthodontic examination of your teeth and bite.",
        },
        {
          question: "How do clear aligners compare with braces?",
          answer:
            "Aligners are removable and less visible, whereas braces remain fixed on the teeth. Both can be discussed side by side during your consultation in Varanasi.",
        },
        {
          question: "How can I enquire about clear aligner costs?",
          answer:
            "Costs depend on the complexity and length of your individualized plan. Contact the clinic on WhatsApp or phone to schedule an assessment and discuss fees.",
        },
      ],
      seo: {
        title: "Invisalign Consultation in Varanasi | Thukral Dental Clinic",
        description:
          "Book an Invisalign and clear aligner consultation in Varanasi with Dr. Anchit Thukral, MDS Orthodontist at Thukral Dental Clinic.",
        keywords: [
          "Invisalign consultation in Varanasi",
          "clear aligners Varanasi",
          "orthodontist in Varanasi",
          "Thukral Dental Clinic",
        ],
      },
    },
    {
      id: "dental-implants",
      slug: "dental-implants",
      number: "03",
      title: "Dental Implants",
      shortTitle: "Dental Implants",
      eyebrow: "Restorative Care",
      summary:
        "A modern, structured option for replacing missing teeth, carefully planned around individual oral health and bone support.",
      cardDescription:
        "Professional assessment for replacing missing teeth with thoughtfully planned dental implant restorations.",
      image: "/images/treatment-implants.jpg",
      imageAlt:
        "Matte-champagne precision titanium dental implant beside an ivory porcelain crown on honed slate-navy and travertine stone plinths",
      heroCaption: "Tooth Replacement · Assessment-Led Planning",
      overview: [
        "Dental implants are designed to replace the root portion of a missing tooth, providing a stable foundation for a custom restoration such as a crown.",
        "Determining whether a dental implant is an appropriate option requires a careful evaluation of your gums, jawbone quality, neighboring teeth, and overall health history.",
        "At Thukral Dental Clinic, we take the time to review restorative alternatives openly so you can make a comfortable, well-informed decision about replacing missing teeth.",
      ],
      consultationPoints: [
        "Assessment of the missing tooth space, bite alignment, and gum condition",
        "Review of bone support and diagnostic imaging requirements",
        "Comparison with other suitable tooth-replacement options where relevant",
        "Overview of staged timelines, healing phases, and long-term maintenance",
      ],
      considerations: [
        {
          title: "Professional Evaluation First",
          description:
            "Not every patient is an immediate candidate; bone volume, gum health, and general health factors are carefully reviewed first.",
        },
        {
          title: "Staged Care Process",
          description:
            "Implant treatment typically proceeds in planned stages with dedicated healing time between placement and final restoration.",
        },
        {
          title: "Ongoing Maintenance",
          description:
            "Consistent home hygiene and routine dental check-ups support the long-term health of surrounding gums and restored teeth.",
        },
      ],
      faqs: [
        {
          question: "How do I know if I am a candidate for dental implants?",
          answer:
            "Suitability depends on jawbone support, gum health, and overall medical considerations, all of which are assessed during your consultation.",
        },
        {
          question: "What happens during the first implant consultation?",
          answer:
            "Your dentist examines the area, discusses your goals and medical context, outlines any required diagnostic scans, and explains potential options and stages.",
        },
        {
          question: "How are fees and timelines estimated?",
          answer:
            "Implant plans vary based on the number of teeth involved and any preparatory care needed. Individual estimates are shared following clinical evaluation.",
        },
      ],
      seo: {
        title: "Dental Implants in Varanasi | Thukral Dental Clinic",
        description:
          "Learn about dental implant consultations in Varanasi for replacing missing teeth at Thukral Dental Clinic.",
        keywords: [
          "dental implants Varanasi",
          "tooth replacement Varanasi",
          "Thukral Dental Clinic",
          "dental clinic Varanasi",
        ],
      },
    },
    {
      id: "dental-laser-treatments",
      slug: "dental-laser-treatments",
      number: "04",
      title: "Dental Laser Treatments",
      shortTitle: "Dental Laser Treatments",
      eyebrow: "Modern Clinical Technology",
      summary:
        "An informational overview of laser-assisted dental care as a modern clinical category guided by professional assessment.",
      cardDescription:
        "Contemporary laser-assisted dental care explored thoughtfully when clinically suitable for your treatment plan.",
      image: "/images/treatment-laser.jpg",
      imageAlt:
        "Minimalist brushed satin-brass optical emitter projecting a delicate muted-teal light beam through a crystal prism across warm ivory travertine",
      heroCaption: "Laser-Assisted Care · Guided By Clinical Assessment",
      overview: [
        "Dental lasers represent a modern category of focused light-based technology that dentists may use to support selected soft-tissue or clinical applications where appropriate.",
        "Whether a laser-assisted approach is relevant to your care depends entirely on your specific diagnosis, oral anatomy, and clinical goals — not every concern requires or benefits from laser use.",
        "During your consultation at Thukral Dental Clinic in Varanasi, we discuss whether laser technology plays a useful role in your individualized plan alongside conventional approaches, without overstating outcomes.",
      ],
      consultationPoints: [
        "Calm clinical evaluation to understand your primary concern first",
        "Objective discussion of whether laser-assisted care is appropriate",
        "Explanation of conventional alternatives, comfort measures, and aftercare",
        "Realistic, transparent guidance on expectations and follow-up",
      ],
      considerations: [
        {
          title: "Indication-Led Use",
          description:
            "Dental laser tools are considered selectively when they suit the specific clinical situation rather than as a universal substitute.",
        },
        {
          title: "Informed Comfort",
          description:
            "Before any treatment is recommended, you will understand how it works, what to expect during the visit, and recommended aftercare.",
        },
        {
          title: "No One-Size-Fits-All Promises",
          description:
            "Healing and individual experiences vary from patient to patient and are always guided by clinical review.",
        },
      ],
      faqs: [
        {
          question: "When might a dental laser be considered?",
          answer:
            "A clinician may discuss laser-assisted options when focused light technology aligns with a specific diagnosis. A consultation is essential to confirm suitability.",
        },
        {
          question: "Do laser treatments replace conventional dental care?",
          answer:
            "No — laser technology complements established dental techniques and is used selectively when clinically appropriate.",
        },
        {
          question: "How can I ask if laser treatment applies to my concern?",
          answer:
            "Reach out on WhatsApp or call the clinic to book an evaluation so your specific dental concern can be reviewed directly.",
        },
      ],
      seo: {
        title: "Dental Laser Treatments in Varanasi | Thukral Dental Clinic",
        description:
          "Informational overview of dental laser treatment consultations in Varanasi at Thukral Dental Clinic, led by Dr. Anchit Thukral.",
        keywords: [
          "dental laser treatments Varanasi",
          "laser dentistry Varanasi",
          "Thukral Dental Clinic",
          "dental clinic Varanasi",
        ],
      },
    },
  ] satisfies Treatment[],
} as const;

export function getTreatmentBySlug(slug: string): Treatment | undefined {
  return clinicConfig.treatments.find((t) => t.slug === slug);
}

export function getVerifiedAddressLines(): string[] {
  const { streetAddress, landmark, postalCode } = clinicConfig.contact;
  const lines: string[] = [];
  if (streetAddress) lines.push(streetAddress);
  if (landmark) lines.push(landmark);
  const cityLine = [
    clinicConfig.brand.city,
    clinicConfig.brand.region,
    postalCode ?? undefined,
  ]
    .filter(Boolean)
    .join(", ");
  lines.push(cityLine);
  lines.push(clinicConfig.brand.country);
  return lines;
}
