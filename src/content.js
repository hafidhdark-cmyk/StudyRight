/**
 * StudyRight Website Content Source of Truth
 * All client-facing text, contact information, services, packages, and media paths.
 * Components must read strictly from this file.
 * Mark any pending client information with "// TODO client".
 */

export const content = {
  businessName: "StudyRight",
  legalName: "Study Right Global Web Limited",
  tagline: "Your Pathway to Study, Travel & Business Partnership",
  subheadline:
    "Study abroad, Hajj and Umrah, travel planning, business consulting, flexible tricycle ownership, and compassionate home care — all in one place.",

  // Contact details
  phones: ["07068474849", "09047220470", "08141828270", "08038231013"],
  whatsappNumber: "2347068474849", // international format, no plus sign
  email: "info@studyright.ng",
  emails: [
    { label: "StudyRight", address: "info@studyright.ng" },
    { label: "Easy Life Care", address: "care@studyright.ng" },
  ],

  // Visual branding
  logo: "/studyright-logo.png",
  partner: {
    name: "Toluwalase Multi Blitz",
    legalName: "Toluwalase Tricycle Multibliz Limited",
    regNumber: "9553810",
    logo: "/toluwalase-logo.png",
    description: "Transportation • Logistics • General Merchandise • Business Services",
    photos: [
      {
        src: "/media/toluwalase-bajaj.jpg",
        width: 1280,
        height: 960,
        alt: "Toluwalase Tricycle Multibliz Limited management team standing with a Bajaj sales representative around a conference room table",
        caption:
          "Toluwalase Tricycle Multibliz Limited management meeting with a Bajaj sales representative",
      },
      {
        src: "/media/toluwalase-bajaj-showroom.jpg",
        width: 768,
        height: 576,
        alt: "Toluwalase Tricycle Multibliz Limited team wearing blue branded caps at a Bajaj and DAG showroom display",
        caption:
          "Toluwalase Tricycle Multibliz Limited team during a showroom visit with Bajaj / DAG representatives",
      },
    ],
  },

  // Physical office address
  address: "10/11 Tagoe Street, Oke-Ilewo, Abeokuta, Ogun State",

  // TODO client: provide official social media handles/links
  socials: {
    instagram: "", // TODO client
    facebook: "", // TODO client
    tiktok: "", // TODO client
    youtube: "", // TODO client
  },

  // Corporate registrations & certifications
  licences: [
    { label: "CAC Registered", number: "RC 9315987" },
  ],

  // Key facts / metrics
  stats: [
    { label: "Services", value: "5" }, // TODO client
    { label: "CAC Registered", value: "Yes" }, // TODO client
  ],

  // 5 Core Colour-Blocked Services
  services: [
    {
      id: "study-abroad",
      title: "Study Abroad & Travel Advisory",
      category: "Education & Global Mobility",
      color: "charcoal", // #2B2B2B
      accentColor: "#2B2B2B",
      bgClass: "bg-[#2B2B2B] text-white",
      badgeClass: "bg-white/10 text-white border-white/20",
      icon: "GraduationCap",
      description:
        "Comprehensive support to help students secure international admissions and navigate visa requirements with confidence.",
      bullets: [
        "Visa Assistance",
        "School Admission",
        "Travel Planning",
      ],
      whatsappMessage:
        "Hello StudyRight, I would like to enquire about your Study Abroad & Travel Advisory services.",
    },
    {
      id: "hajj-umrah",
      title: "Hajj & Umrah",
      category: "Spiritual Pilgrimage",
      color: "orange", // #F27A2E
      accentColor: "#F27A2E",
      bgClass: "bg-[#F27A2E] text-white",
      badgeClass: "bg-white/20 text-white border-white/30",
      icon: "MoonStar",
      description:
        "Dignified, stress-free holy pilgrimage arrangements crafted with devotion, care, and dependable logistics.",
      bullets: [
        "Visa processing",
        "Flights and hotel arrangements",
        "Guided travel support",
      ],
      whatsappMessage:
        "Assalamu Alaikum StudyRight, I would like to enquire about your Hajj and Umrah pilgrimage packages.",
    },
    {
      id: "business-consultant",
      title: "Business Consultant",
      category: "Corporate & Enterprise",
      color: "blue", // #1E9BE0
      accentColor: "#1E9BE0",
      bgClass: "bg-[#1E9BE0] text-white",
      badgeClass: "bg-white/20 text-white border-white/30",
      icon: "Briefcase",
      description:
        "End-to-end corporate solutions to establish, document, and scale your commercial ventures legally in Nigeria.",
      bullets: [
        "Business Registration",
        "Proposal & Documentation",
        "Strategy & Growth Consulting",
      ],
      whatsappMessage:
        "Hello StudyRight, I need professional assistance with Business Registration and Corporate Consulting.",
    },
    {
      id: "tricycle-installment",
      title: "Tricycle Installment",
      category: "Empowerment & Asset Financing",
      color: "yellow", // #FFD92E
      accentColor: "#FFD92E",
      bgClass: "bg-[#FFD92E] text-[#2B2B2B]",
      badgeClass: "bg-black/10 text-[#2B2B2B] border-black/15",
      icon: "Truck",
      description:
        "Empowering transport operators and entrepreneurs through accessible, structured, and transparent hire-purchase plans.",
      bullets: [
        "Ride Now, Pay Small Small",
        "Flexible installment terms",
        "Low initial commitment",
      ],
      whatsappMessage:
        "Hello StudyRight, I would like to enquire about your Tricycle Installment ('Ride Now, Pay Small Small') plans.",
    },
    {
      id: "easy-life-care",
      title: "Easy Life Care",
      category: "Home Care & Daily Assistance",
      color: "teal", // #0F766E
      accentColor: "#0F766E",
      bgClass: "bg-[#0F766E] text-white",
      badgeClass: "bg-white/20 text-white border-white/30",
      icon: "HeartHandshake",
      description:
        "A StudyRight subsidiary providing compassionate caregivers who support elderly adults, people with disabilities, and individuals needing help with everyday living.",
      bullets: [
        "Daily Living Assistance",
        "Dedicated Caregivers",
        "Dignified Home Support",
      ],
      whatsappMessage:
        "Hello StudyRight, I would like to enquire about Easy Life Care caregiving and daily support services.",
    },
  ],

  // Hajj & Umrah Feature Content
  hajjUmrah: {
    title: "Hajj & Umrah Pilgrimage Services",
    subtitle:
      "A peaceful, spiritually fulfilling journey guided with utmost care from your initial visa application to your safe return home.",
    highlights: [
      {
        title: "Visa Processing",
        description:
          "Complete documentation support ensuring official clearance and hassle-free visa approvals.",
        icon: "FileCheck2",
      },
      {
        title: "Flights & Hotels Arrangements",
        description:
          "Convenient flight bookings and comfortable accommodation within easy proximity to the Holy Mosques in Makkah and Madinah.",
        icon: "Building2",
      },
      {
        title: "Guided Travel Support",
        description:
          "Dedicated on-ground guidance and spiritual leadership to assist you through every pillar of your pilgrimage.",
        icon: "Compass",
      },
    ],
    whatsappPrompt:
      "Assalamu Alaikum StudyRight, I would like to enquire about your upcoming Hajj and Umrah pilgrimage schedules and details.",
  },

  // TODO client: populate packages when released (name, duration, dates, price, hotels, airline, included, excluded)
  // When empty, component displays a graceful announcement card.
  packages: [], // TODO client

  // Tricycle Installment Feature Content
  tricycle: {
    headline: "Ride Now, Pay Small Small",
    subheadline:
      "In collaboration with Toluwalase Multi Blitz, StudyRight provides straightforward, reliable hire-purchase options so you can own your commercial tricycle while earning daily income.",
    benefits: [
      {
        title: "Flexible Installment Plans",
        description:
          "Repayment terms tailored to realistic daily or weekly transport earnings without crippling your cash flow.",
        icon: "CalendarCheck",
      },
      {
        title: "Low Initial Deposit",
        description:
          "Accessible down-payment threshold designed to get hard-working riders and operators on the road faster.",
        icon: "Coins",
      },
      {
        title: "Easy Monthly Payment",
        description:
          "Clear payment schedules, transparent accounting, and absolutely no hidden fees or surprise penalties.",
        icon: "Wallet",
      },
      {
        title: "Trusted & Reliable Ownership",
        description:
          "Full official documentation with genuine handover of vehicle papers upon completion of your plan.",
        icon: "ShieldCheck",
      },
    ],
    fleet: {
      title: "Tricycle Options Available Through Toluwalase Multi Blitz",
      passenger: {
        badge: "Passenger Fleet",
        title: "Commercial Passenger Tricycles",
        description:
          "Yellow passenger tricycles inspected and ready for daily commercial transit under structured hire-purchase terms.",
        videoSrc: "/media/toluwalase-passenger-fleet.mp4",
        posterSrc: "/media/toluwalase-passenger-poster.jpg",
        width: 360,
        height: 640,
        whatsappPrompt:
          "Hello StudyRight, I am interested in the Passenger Tricycle installment plan with Toluwalase Multi Blitz. Please share requirements and available units.",
      },
      cargo: {
        badge: "Cargo & Logistics",
        title: "Caged Load & Cargo Tricycles",
        description:
          "Heavy-duty cargo tricycles fitted with a steel bed and enclosed wire load cage for market haulage, farms, and delivery businesses.",
        whatsappPrompt:
          "Hello StudyRight, I am interested in the Caged Load / Cargo Tricycle installment plan with Toluwalase Multi Blitz. Please share requirements and available units.",
        angles: [
          {
            label: "Front 3/4",
            src: "/media/toluwalase-cargo-front-angle.jpg",
            width: 1024,
            height: 768,
            alt: "Front three-quarter view of orange commercial caged load tricycle in warehouse",
          },
          {
            label: "Side",
            src: "/media/toluwalase-cargo-side.jpg",
            width: 1024,
            height: 768,
            alt: "Right side elevation of commercial caged load tricycle showing cargo bed and cab",
          },
          {
            label: "Front",
            src: "/media/toluwalase-cargo-front.jpg",
            width: 768,
            height: 1024,
            alt: "Front cab view of commercial load tricycle showing windshield wiper and dual headlamps",
          },
          {
            label: "Rear 3/4",
            src: "/media/toluwalase-cargo-rear-angle.jpg",
            width: 1024,
            height: 768,
            alt: "Rear three-quarter view of commercial caged load tricycle showing rear mesh enclosure",
          },
          {
            label: "Rear",
            src: "/media/toluwalase-cargo-rear.jpg",
            width: 768,
            height: 1024,
            alt: "Direct rear view of double-door steel mesh cargo cage on load tricycle",
          },
        ],
      },
    },
    whatsappPrompt:
      "Hello StudyRight, I am interested in your Tricycle Installment ('Ride Now, Pay Small Small') plan. Please share the requirements and available units.",
  },

  // Easy Life Care (StudyRight Subsidiary) Feature Content
  easyLifeCare: {
    eyebrow: "A Subsidiary of StudyRight",
    title: "Easy Life Care",
    email: "care@studyright.ng",
    headline: "Compassionate Support for Everyday Living",
    subtitle:
      "Easy Life Care provides warm, trustworthy caregivers for elderly adults, individuals living with disabilities, and loved ones who can no longer carry out everyday tasks independently. Through attentive communication and hands-on support, we help make each day calmer, safer, and easier.",
    image: {
      src: "/media/easylifecare-caregiver.jpg",
      width: 1152,
      height: 864,
      alt: "A warm Easy Life Care caregiver in teal scrubs handing a mug of tea to a smiling seated older woman in a sunlit living room",
      caption:
        "Respectful, attentive daily assistance tailored to each individual's needs.",
    },
    highlights: [
      {
        title: "Daily Living Assistance",
        description:
          "Hands-on help with everyday routines, meals, personal care, and household tasks that have become difficult to manage alone.",
        icon: "Home",
      },
      {
        title: "Attentive Communication",
        description:
          "Caregivers who listen closely, communicate with patience, and understand each person's exact daily needs and preferences.",
        icon: "MessageSquare",
      },
      {
        title: "Trusted Caregivers",
        description:
          "Vetted, compassionate caretakers dedicated to preserving dignity, comfort, and peace of mind for clients and their families.",
        icon: "HeartHandshake",
      },
      {
        title: "Errands & Companionship",
        description:
          "Reliable assistance with essential errands, appointments, mobility around the home, and warm daily companionship.",
        icon: "Users",
      },
    ],
    testimonialsTitle: "What People Say About Easy Life Care",
    testimonials: [
      {
        quote:
          "We truly thank Easy Life Care for making my life easier. After I could no longer handle everyday tasks on my own, their caregiver stepped in with so much patience, kindness, and respect. I feel supported and cared for every single day.",
        author: "Alhaja S. Adeyemi",
        role: "Easy Life Care Recipient",
      },
      {
        quote:
          "When daily routines became too much for our father to manage by himself, Easy Life Care gave our whole family peace of mind. Their caretaker listens carefully, helps him with everything he needs, and treats him like family.",
        author: "Mr. O. Ogunleye",
        role: "Family Member of a Care Recipient",
      },
    ],
    whatsappPrompt:
      "Hello StudyRight, I would like to enquire about Easy Life Care caregiving services for a loved one.",
  },

  // How It Works - 3 Step Process
  howItWorks: [
    {
      step: "01",
      title: "Contact Us",
      description:
        "Reach out via WhatsApp, phone, or our online enquiry form with the service you need assistance with.",
      icon: "MessageSquare",
    },
    {
      step: "02",
      title: "We Guide You Through",
      description:
        "Our consultants review your profile, answer questions, verify documentation, and lay out the exact roadmap.",
      icon: "Compass",
    },
    {
      step: "03",
      title: "Get Started With Confidence",
      description:
        "Begin your study admission, holy journey, business filing, tricycle plan, or Easy Life Care arrangement with total clarity and dedicated support.",
      icon: "CheckCircle2",
    },
  ],

  // StudyRight Gallery - Meetings and recognition
  gallery: {
    eyebrow: "Institutional Milestones",
    title: "Meetings and recognition",
    items: [
      {
        src: "/media/studyright-award.jpg",
        width: 1080,
        height: 810,
        alt: "StudyRight management receiving a certificate on stage at the Admission Group Partner Excellence Summit in Nigeria",
        caption:
          "StudyRight management at the excellence award from Bloomsbury Institute London and Admission Group",
      },
      {
        src: "/media/studyright-universities.jpg",
        width: 1080,
        height: 810,
        alt: "StudyRight management on stage with educational representatives in front of a UK universities summit backdrop",
        caption:
          "StudyRight management meeting representatives of Hull University, Arden University and other UK universities",
      },
    ],
  },

  // Beneficiary video testimonials
  testimonialsSection: {
    eyebrow: "Verified Beneficiary Stories",
    title: "What beneficiaries say about Toluwalase Tricycle Multibliz",
  },
  testimonials: [
    {
      id: "testimonial-1",
      badge: "Beneficiary 01",
      videoSrc: "/media/testimonial-1.mp4",
      posterSrc: "/media/testimonial-1-poster.jpg",
      width: 720,
      height: 1280,
      caption: "Beneficiary of Toluwalase Tricycle Multibliz service",
    },
    {
      id: "testimonial-2",
      badge: "Beneficiary 02",
      videoSrc: "/media/testimonial-2.mp4",
      posterSrc: "/media/testimonial-2-poster.jpg",
      width: 720,
      height: 1280,
      caption: "Beneficiary of Toluwalase Tricycle Multibliz service",
    },
  ],

  faqs: [
    {
      question: "What visas do you help with?",
      answer:
        "We help with UK student, working and family visas, and working visas for Gulf countries. We also handle USA visas based on your request.",
    },
    {
      question: "How do I get started?",
      answer:
        "Contact us on WhatsApp or fill in the enquiry form. We'll ask about your goal, then tell you which route fits and what documents you need.",
    },
    {
      question: "What documents will I need?",
      answer:
        "It depends on the visa type and country. We'll give you a checklist for your case after the first consultation.",
    },
    {
      question: "Can you help me with a UK student visa?",
      answer:
        "Yes. Tell us what you want to study and where, and we'll guide you through the process.",
    },
    {
      question: "Do you offer work visas outside the UK?",
      answer:
        "Yes, for Gulf countries. Message us with the country and the kind of work.",
    },
    {
      question: "Can you help with a USA visa?",
      answer:
        "Yes, on request. Contact us with your plans and we'll tell you how we can help.",
    },
    {
      question: "How much do your services cost?",
      answer:
        "Fees depend on the visa type and your case. Contact us for a quote.",
    },
    {
      question: "How long does the process take?",
      answer:
        "Timelines vary by country, visa type and the authority handling your application. We'll give you an honest estimate once we know your case.",
    },
    {
      question: "Where is your office?",
      answer:
        "10/11 Tagoe Street, Oke-Ilewo, Abeokuta, Ogun State. You can also reach us on WhatsApp.",
    },
  ],

  // Navigation Links
  navigation: [
    { label: "Services", href: "#services" },
    { label: "Hajj & Umrah", href: "#hajj-umrah" },
    { label: "Tricycle Plans", href: "#tricycle" },
    { label: "Easy Life Care", href: "#easy-life-care" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
};
