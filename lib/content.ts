import { asset } from "@/lib/asset";

/**
 * Every fact here is sourced from the clinic itself — the treatment list,
 * team, device inventory, MOH licence and the two Oman CX Forum awards
 * from azura-clinic.com; the rating, review count and quotes from the
 * clinic's public Google Business listing. Nothing is invented.
 *
 * Reviews were captured on 2026-08-23 (4.8 from 1,052). They're public,
 * but they're real named patients — confirm the clinic is happy to
 * feature these specific people before launch, and re-pull the numbers,
 * since the count climbs.
 */

export const clinic = {
  name: "Azura Clinic",
  legal: "Healing Touch Clinics LLC",
  tagline: "Elevating Beauty & Wellness",
  positioning: "Dermatology, laser & aesthetic medicine in Muscat",
  district: "Sarooj",
  city: "Muscat",
  country: "Oman",
  address: "Sarooj, Muscat, Sultanate of Oman",
  phone: "+968 24 690 690",
  phoneHref: "tel:+96824690690",
  mobile: "+968 9096 9096",
  whatsapp: "https://wa.me/96824690690",
  email: "info@azura-clinic.com",
  hours: "Saturday – Friday · 09:00 – 21:00",
  licence: "MOH Licence No. 5087",
  mapsQuery: "Azura Clinic Sarooj Muscat Oman",
  social: {
    instagram: "https://www.instagram.com/azura_clinic",
    snapchat: "https://www.snapchat.com/add/azura_clinic",
    youtube: "https://www.youtube.com/@Azura_Clinic",
    linkedin: "https://www.linkedin.com/company/azura-clinic",
    x: "https://x.com/azura_clinic",
  },
  dental: "https://azura-dental.com",
} as const;

/* ------------------------------------------------------------------ *
 * Concerns
 *
 * Patients arrive describing a problem, not a device. The live site
 * lists 28 treatments alphabetically, which asks the visitor to already
 * know that "Endolift" is what they want. This layer maps the same 28
 * into the five things people actually walk in saying.
 * ------------------------------------------------------------------ */

export type Treatment = {
  name: string;
  slug: string;
  image: string;
  blurb: string;
  /** Device or protocol used, where the clinic names one. */
  modality?: string;
};

export type Concern = {
  id: string;
  label: string;
  question: string;
  answer: string;
  treatments: Treatment[];
};

export const concerns: Concern[] = [
  {
    id: "skin",
    label: "Skin & complexion",
    question: "My skin looks tired, uneven or breaks out.",
    answer:
      "Congestion, pigmentation and texture are the three things we assess first. Most complexion plans start medical — the glow follows the health of the skin, not the other way round.",
    treatments: [
      {
        name: "Active Acne",
        slug: "active-acne",
        image: asset("/assets/svc-acne.webp"),
        modality: "Medical therapy · Roaccutane · Fotona",
        blurb: "Breakouts calmed at the cause, then the marks they leave behind.",
      },
      {
        name: "Melasma",
        slug: "melasma",
        image: asset("/assets/svc-melasma.webp"),
        modality: "Q-Switched · topical protocol",
        blurb: "Pigment lifted patiently — the wrong laser makes melasma worse.",
      },
      {
        name: "Face Glowing",
        slug: "face-brightening",
        image: asset("/assets/svc-face-glow.webp"),
        modality: "Meladeep · mesotherapy · exosomes",
        blurb: "Brightening from the dermis up, not a surface polish.",
      },
      {
        name: "Skin Care",
        slug: "skincare",
        image: asset("/assets/svc-skincare.webp"),
        modality: "HydraFacial · microdermabrasion",
        blurb: "The maintenance layer. Cleansed, hydrated, resurfaced.",
      },
      {
        name: "Reduce Scars",
        slug: "scar-reduction",
        image: asset("/assets/svc-scars.webp"),
        modality: "Fotona · RF fractional",
        blurb: "Acne, surgical and traumatic scars remodelled over a course.",
      },
      {
        name: "Stretch Marks",
        slug: "stretch-marks",
        image: asset("/assets/svc-stretch-marks.webp"),
        modality: "RF fractional · Fotona",
        blurb: "Post-pregnancy and post-weight-change striae, softened.",
      },
      {
        name: "Body Whitening",
        slug: "body-whitening",
        image: asset("/assets/svc-body-whitening.png"),
        modality: "Professional exfoliation",
        blurb: "Even tone across underarms, elbows, knees and back.",
      },
      {
        name: "Private Area Whitening",
        slug: "private-area-whitening",
        image: asset("/assets/svc-hyaluronic.webp"),
        modality: "Discreet, clinician-led",
        blurb: "Handled with the privacy the request deserves.",
      },
    ],
  },
  {
    id: "ageing",
    label: "Lines & lifting",
    question: "I want to look rested — not done.",
    answer:
      "Restraint is the whole skill here. We read the face at rest and in movement, then use the smallest intervention that holds. Structure first, surface second.",
    treatments: [
      {
        name: "Botox",
        slug: "botox",
        image: asset("/assets/svc-botox.jpg"),
        modality: "Wrinkles · migraine · hyperhidrosis",
        blurb: "Dosed to soften movement, not erase it.",
      },
      {
        name: "Gel Filler",
        slug: "gel-filler",
        image: asset("/assets/svc-filler.webp"),
        modality: "Lip · cheek · jawline · under-eye",
        blurb: "Volume returned where the face has lost it.",
      },
      {
        name: "Thread Lift",
        slug: "thread-lift",
        image: asset("/assets/svc-thread-lift.webp"),
        modality: "PDO threads",
        blurb: "A lift without surgery, with a real recovery window.",
      },
      {
        name: "RF Microneedling",
        slug: "rf-microneedling-vivace",
        image: asset("/assets/svc-vivace.webp"),
        modality: "Vivace",
        blurb: "Tightening and texture in one pass. The workhorse.",
      },
      {
        name: "Lifting & Collagen",
        slug: "lift-collagen",
        image: asset("/assets/svc-lift-collagen.jpg"),
        modality: "Fotona 4D · RF",
        blurb: "Your own collagen, stimulated on a schedule.",
      },
      {
        name: "Rejuvenation",
        slug: "rejuvenation",
        image: asset("/assets/svc-rejuvenation.webp"),
        modality: "Sculptra · PRP · Fotona 4D",
        blurb: "The long game — biostimulation across months.",
      },
      {
        name: "Skin Booster",
        slug: "skin-booster",
        image: asset("/assets/svc-skin-booster.webp"),
        modality: "Injectable hydration",
        blurb: "Hydration placed in the dermis, where cream cannot reach.",
      },
      {
        name: "Endolift",
        slug: "endolift",
        image: asset("/assets/svc-endolift.webp"),
        modality: "Laser fibre",
        blurb: "Non-surgical contouring for stubborn pockets.",
      },
      {
        name: "Double Chin",
        slug: "double-chin-tightening",
        image: asset("/assets/svc-double-chin.webp"),
        modality: "Lipolysis · Fotona",
        blurb: "Profile definition without a scalpel.",
      },
    ],
  },
  {
    id: "hair",
    label: "Hair",
    question: "Too much hair — or not enough.",
    answer:
      "Both directions are dermatology. Removal is a laser and skin-type question; loss is a diagnostic one, and we look for the cause before we treat the symptom.",
    treatments: [
      {
        name: "Laser Hair Removal",
        slug: "hair-removal",
        image: asset("/assets/svc-hair-removal.webp"),
        modality: "Splendor X",
        blurb: "Safe across every Fitzpatrick type, including deeper skin.",
      },
      {
        name: "Hair Loss Treatment",
        slug: "hair-loss",
        image: asset("/assets/svc-hair-loss.webp"),
        modality: "PRP · exosome therapy",
        blurb: "Cause first — thyroid, iron, hormones — then restoration.",
      },
      {
        name: "Hair Bleaching",
        slug: "hair-bleaching",
        image: asset("/assets/svc-hair-bleach.webp"),
        modality: "Q-Switched",
        blurb: "For fine hair that a removal laser cannot see.",
      },
    ],
  },
  {
    id: "laser",
    label: "Laser & removal",
    question: "There's something on my skin I want gone.",
    answer:
      "Lesions get looked at before they get lasered. Anything suspicious is assessed by a dermatologist first — that order is not negotiable.",
    treatments: [
      {
        name: "Carbon Laser",
        slug: "carbon-laser",
        image: asset("/assets/svc-carbon-laser.webp"),
        modality: "Q-Switched Nd:YAG",
        blurb: "Pore refinement and instant clarity. Zero downtime.",
      },
      {
        name: "Tattoo Removal",
        slug: "tattoo-removal",
        image: asset("/assets/svc-tattoo.webp"),
        modality: "Q-Switched Nd:YAG",
        blurb: "Ink fragmented across sessions, cleared by your own system.",
      },
      {
        name: "Wart, Mole & Skin Tag",
        slug: "wart-mole-skin-tag-removal",
        image: asset("/assets/svc-mole.webp"),
        modality: "Assessed, then removed",
        blurb: "Precise removal — after a dermatologist has cleared it.",
      },
      {
        name: "Vascular Treatment",
        slug: "vascular-treatment",
        image: asset("/assets/svc-vascular.webp"),
        modality: "Fotona",
        blurb: "Spider veins, thread veins and redness closed off.",
      },
      {
        name: "Nail Fungus",
        slug: "nail-fungus",
        image: asset("/assets/svc-nail.webp"),
        modality: "Laser onychomycosis protocol",
        blurb: "The infection treated, not just the appearance.",
      },
    ],
  },
  {
    id: "detail",
    label: "Eyes & lips",
    question: "It's the small areas that give me away.",
    answer:
      "The periorbital and perioral zones have the thinnest skin on the body. They need their own settings, their own products and a lighter hand.",
    treatments: [
      {
        name: "Under Eye Glowing",
        slug: "under-eye-brightening",
        image: asset("/assets/svc-under-eye.webp"),
        modality: "Fotona 4D Eye · PDRN",
        blurb: "Dark circles, crepe and hollowing, read separately.",
      },
      {
        name: "Lip Glowing",
        slug: "lip-brightening",
        image: asset("/assets/svc-lip-glow.webp"),
        modality: "Q-Switched · Fotona LipLase",
        blurb: "Tone and definition without adding volume.",
      },
      {
        name: "Intradermal Injection",
        slug: "intradermal-injection",
        image: asset("/assets/svc-intradermal.webp"),
        modality: "Triamcinolone · targeted",
        blurb: "Pinpoint treatment for keloids and stubborn lesions.",
      },
    ],
  },
];

/* ------------------------------------------------------------------ *
 * Technology — the device inventory, verbatim from the clinic
 * ------------------------------------------------------------------ */

export const devices = [
  {
    name: "Fotona SP Dynamis",
    origin: "Slovenia",
    role: "Er:YAG + Nd:YAG dual platform",
    detail:
      "The clinic's most versatile laser. Runs the 4D lift, LipLase, vascular work, onychomycosis and scar resurfacing from one console — which is why it appears under so many treatments.",
  },
  {
    name: "Splendor X",
    origin: "Italy",
    role: "Blend X hair removal",
    detail:
      "Alexandrite and Nd:YAG fired simultaneously in an adjustable blend, with a square spot. That combination is what makes hair removal safe on deeper Fitzpatrick types, not just fair skin.",
  },
  {
    name: "Vivace RF Microneedling",
    origin: "USA",
    role: "Fractional radiofrequency",
    detail:
      "Insulated needles deliver RF at a set depth, so the energy lands in the dermis and the surface stays intact. Tightening with a recovery measured in hours.",
  },
  {
    name: "Q-Switched Nd:YAG",
    origin: "Nanosecond pulse",
    role: "Pigment & ink",
    detail:
      "Photoacoustic rather than photothermal — it shatters pigment without cooking surrounding tissue. Carries tattoo removal, carbon laser, melasma and hair bleaching.",
  },
  {
    name: "AmieaMed Exceed",
    origin: "Germany",
    role: "Medical microneedling",
    detail: "Motorised, depth-calibrated needling for controlled collagen induction.",
  },
  {
    name: "Black Pearl HydraFacial",
    origin: "Multi-step resurfacing",
    role: "Cleanse · extract · infuse",
    detail: "The zero-downtime facial. Vortex extraction followed by serum infusion.",
  },
  {
    name: "Pollogen",
    origin: "Israel",
    role: "TriLipo RF",
    detail: "Radiofrequency with muscle activation for contouring and skin tightening.",
  },
  {
    name: "Skin Analyzer",
    origin: "Diagnostic",
    role: "Multi-spectral imaging",
    detail:
      "Photographs what the eye cannot — sub-surface pigment, vascularity, porphyrins and UV damage. Every consultation starts here.",
  },
];

/* ------------------------------------------------------------------ *
 * The visit — reducing pre-appointment anxiety is a conversion feature
 * ------------------------------------------------------------------ */

export const journey = [
  {
    step: "01",
    title: "Consultation",
    duration: "30–45 min",
    body: "You meet a specialist dermatologist, not a salesperson. History, medications and skin type are taken before anything is recommended.",
  },
  {
    step: "02",
    title: "Skin analysis",
    duration: "10 min",
    body: "Multi-spectral imaging maps pigment, vascularity and sun damage below the surface — so the plan is built on data, not a guess.",
  },
  {
    step: "03",
    title: "Your plan",
    duration: "Written",
    body: "Sessions, intervals, realistic outcomes and total cost, in writing. You leave knowing what happens and what it comes to.",
  },
  {
    step: "04",
    title: "Treatment",
    duration: "Varies",
    body: "Delivered by the clinician trained on that device. Numbing, cooling and aftercare are part of the appointment, not extras.",
  },
  {
    step: "05",
    title: "Follow-up",
    duration: "Included",
    body: "We photograph progress on the same imaging system and adjust. Reviews are booked before you leave.",
  },
];

/* ------------------------------------------------------------------ *
 * Team
 * ------------------------------------------------------------------ */

export const doctors = [
  {
    name: "Dr. Mona Negm",
    role: "Specialist Dermatologist",
    focus: "Anti-ageing & aesthetic dermatology",
    image: asset("/assets/team-mona.png"),
  },
  {
    name: "Dr. Mehri Maghsoodi",
    role: "Specialist Dermatologist",
    focus: "Advanced rejuvenation & laser",
    image: asset("/assets/team-mehri.png"),
  },
  {
    name: "Dr. Zahra Ghodsi",
    role: "Specialist Dermatologist",
    focus: "Complex skin conditions & cosmetic dermatology",
    image: asset("/assets/team-zahra.webp"),
  },
];

export const clinicalTeam = [
  { name: "Ms. Fatemeh", role: "Supervisor & Head Nurse", image: asset("/assets/team-fatemeh.png") },
  { name: "Ms. Kimia", role: "Nurse", image: asset("/assets/team-kimia.png") },
  { name: "Ms. Sadaf", role: "Laser & Aesthetic Therapist", image: asset("/assets/team-sadaf.png") },
  { name: "Ms. Sima", role: "Laser & Aesthetic Therapist", image: asset("/assets/team-sima.webp") },
  { name: "Ms. Tina", role: "Laser & Aesthetic Therapist", image: asset("/assets/team-tina.webp") },
  { name: "Ms. Dania", role: "Laser & Aesthetic Therapist", image: asset("/assets/team-dania.webp") },
  { name: "Ms. Zahra", role: "Medical Coordinator", image: asset("/assets/team-zahra-coord.webp") },
];

/* ------------------------------------------------------------------ *
 * Proof
 * ------------------------------------------------------------------ */

export const google = {
  rating: 4.8,
  count: 1052,
  url: "https://share.google/ol9mujBUbqOcDAMum",
  /** Snapshot date — the count climbs, so re-pull before launch. */
  captured: "August 2026",
};

export const stats = [
  { value: 1052, suffix: "", label: "Google reviews, rated 4.8" },
  { value: 28, suffix: "", label: "Treatments under one licence" },
  { value: 2, suffix: "×", label: "Oman CX Best Brand, 2025 & 2026" },
  { value: 8, suffix: "", label: "Medical-grade device platforms" },
];

/**
 * Verbatim from the clinic's public Google reviews, trimmed only where
 * marked with an ellipsis — never reworded. `treatment` is the thing the
 * reviewer actually names, so the quotes can be read against the
 * treatment list rather than floating free.
 */
export const testimonials = [
  {
    quote:
      "I had consultations with two different doctors, and both experiences were excellent. They were knowledgeable, attentive, and took the time to answer all my questions… I also really loved the clinic's atmosphere — it has such a calming and pleasant vibe.",
    name: "Maryam Al Lawati",
    treatment: "Consultation",
    when: "3 weeks ago",
    stars: 5,
  },
  {
    quote:
      "I recently had a hydra facial with Dr. Sima, and the experience was absolutely incredible! She took the time to explain exactly what my skin needed, making me feel truly cared for. Just 2–3 days later, I was thrilled to see my skin looking fresh and glowing.",
    name: "Marwa Zadjali",
    treatment: "HydraFacial",
    when: "9 months ago",
    stars: 5,
  },
  {
    quote:
      "The clinic was clean, well-organized, and the treatment was explained clearly before it started. The results have been excellent, and I highly recommend this clinic to anyone looking for high-quality laser treatments.",
    name: "Alnasser Albusaidi",
    treatment: "Laser",
    when: "3 weeks ago",
    stars: 5,
  },
  {
    quote:
      "She listened carefully to my concerns and recommended a treatment plan that actually works — I've already started noticing visible results. Highly recommend her and Azura Clinic.",
    name: "Somaia Darwish",
    treatment: "Dermatology consultation",
    when: "3 months ago",
    stars: 5,
  },
  {
    quote:
      "I had laser treatment with Tina and it was great — she did a very great job and took her time. Shoutout to Zahraa for helping me find a last minute appointment and making sure everything went smoothly. The clinic is also very beautiful and clean.",
    name: "Dana",
    treatment: "Laser hair removal",
    when: "2 months ago",
    stars: 5,
  },
  {
    quote:
      "First session was with Tina. Second was with Sadaf. They both did a great job. I am totally satisfied… I love the interior of the whole space. It's so warm and welcoming. Receptionists, laser technician, all are so nice and professional.",
    name: "Khoulah Saleem",
    treatment: "Laser hair removal",
    when: "1 month ago",
    stars: 5,
  },
];

export const faqs = [
  {
    q: "Do I need a consultation before treatment?",
    a: "For anything medical, injectable or laser — yes. It protects you: skin type, medication and history all change what is safe. Facials and maintenance skincare can usually be booked directly.",
  },
  {
    q: "Is laser hair removal safe on darker skin?",
    a: "Yes, with the right platform. Splendor X blends Alexandrite and Nd:YAG wavelengths, and the Nd:YAG component is what makes deeper Fitzpatrick types safe to treat. Settings are chosen per patient after a patch test.",
  },
  {
    q: "How much does it cost?",
    a: "Pricing depends on the area, the device and the number of sessions, so a figure without an assessment would be a guess. You receive the full course cost in writing at consultation, before anything is booked. An EPP instalment plan is available.",
  },
  {
    q: "Will I need time off?",
    a: "Most treatments here are zero or low downtime — HydraFacial, carbon laser and hair removal you can walk out of and back to work. RF microneedling, resurfacing and threads carry a genuine recovery window, and we tell you exactly how long at consultation.",
  },
  {
    q: "Who actually performs the treatment?",
    a: "A specialist dermatologist for medical and injectable work; a trained laser and aesthetic therapist, working to the dermatologist's plan, for device treatments. The clinic operates under MOH Licence No. 5087.",
  },
  {
    q: "Do you treat men?",
    a: "Yes. Hair removal, hair loss, acne, scarring and tattoo removal are among the most-booked treatments by male patients here.",
  },
  {
    q: "What languages does the team speak?",
    a: "Arabic, English and Farsi are all spoken at the clinic, across reception and the clinical team.",
  },
];

export const nav = [
  { label: "Treatments", href: "#concerns" },
  { label: "Technology", href: "#technology" },
  { label: "Your visit", href: "#visit" },
  { label: "The clinic", href: "#clinic" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#book" },
];
