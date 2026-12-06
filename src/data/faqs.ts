export type FaqCategory =
  | 'All'
  | 'General Dentistry'
  | 'Hygiene & Prevention'
  | 'Cosmetic Dentistry'
  | 'Orthodontics'
  | 'Procedures'
  | 'Appointments';

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
  featuredOnHome?: boolean;
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  'All',
  'General Dentistry',
  'Hygiene & Prevention',
  'Cosmetic Dentistry',
  'Orthodontics',
  'Procedures',
  'Appointments',
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'General Dentistry',
    question: 'How often should I schedule a routine dental check-up?',
    answer:
      'Most adults benefit from a check-up every six to twelve months depending on cavity risk, existing restorations, and gum stability. Your dentist recommends an individualized interval after examining your oral health.',
    featuredOnHome: true,
  },
  {
    id: 'faq-2',
    category: 'General Dentistry',
    question: 'What happens during a first visit at DentalCare?',
    answer:
      'We begin with an unhurried conversation about your goals and sensitivities, followed by a gentle examination, gum health charting, and digital imaging when clinically appropriate. Afterward, we review everything together and outline clear options.',
    featuredOnHome: true,
  },
  {
    id: 'faq-3',
    category: 'General Dentistry',
    question: 'Are digital dental X-rays safe?',
    answer:
      'Modern digital X-ray sensors use a fraction of traditional film radiation and are only taken when needed to inspect areas between teeth or beneath existing fillings that cannot be seen visually.',
  },
  {
    id: 'faq-4',
    category: 'Hygiene & Prevention',
    question: 'What is the difference between a standard cleaning and deep gum care?',
    answer:
      'Routine cleaning and scaling removes plaque biofilm and tartar above and just along the gumline. Deep gum care (scaling and root planing) gently cleans deeper periodontal pockets beneath numbing gel to help inflamed gums reattach.',
  },
  {
    id: 'faq-5',
    category: 'Hygiene & Prevention',
    question: 'Why do my gums sometimes bleed when I floss?',
    answer:
      'Occasional bleeding usually signals localized inflammation from plaque sitting along the gumline. Gentle daily flossing or interdental brushing combined with professional scaling typically calms bleeding within one to two weeks.',
  },
  {
    id: 'faq-6',
    category: 'Hygiene & Prevention',
    question: 'Should I use an electric or manual toothbrush?',
    answer:
      'Both can clean effectively when used gently for two minutes twice daily. Soft-bristled electric brushes with pressure sensors are particularly helpful if you tend to scrub too firmly near the gums.',
  },
  {
    id: 'faq-7',
    category: 'Hygiene & Prevention',
    question: 'Do fluoride toothpastes and varnishes still help adults?',
    answer:
      'Yes. Low-concentration daily fluoride and clinical mineral varnishes strengthen outer enamel crystals, reduce root surface sensitivity, and help reverse very early microscopic mineral loss.',
  },
  {
    id: 'faq-8',
    category: 'Cosmetic Dentistry',
    question: 'Will teeth whitening damage my enamel?',
    answer:
      'Dentist-supervised whitening products use buffered pH formulas that lift organic stains without etching enamel structure. Temporary sensitivity can occur for a day or two and is managed with soothing mineral gels.',
    featuredOnHome: true,
  },
  {
    id: 'faq-9',
    category: 'Cosmetic Dentistry',
    question: 'How do I choose between composite bonding and porcelain veneers?',
    answer:
      'Composite bonding repairs edges and closes small gaps additively in a single visit with little or no tooth alteration. Porcelain veneers require laboratory fabrication and offer higher resistance to long-term staining for broader aesthetic changes.',
  },
  {
    id: 'faq-10',
    category: 'Cosmetic Dentistry',
    question: 'Do existing white fillings or crowns lighten during teeth whitening?',
    answer:
      'No. Whitening gels only lighten natural tooth enamel. If you have visible fillings or crowns on front teeth, we plan whitening first and match any replacement restorations to your settled shade afterward.',
  },
  {
    id: 'faq-11',
    category: 'Orthodontics',
    question: 'Am I too old for clear aligners or braces?',
    answer:
      'Healthy teeth can be guided gently at almost any adult age, provided the supporting gums and bone are stable and free of active periodontal disease.',
    featuredOnHome: true,
  },
  {
    id: 'faq-12',
    category: 'Orthodontics',
    question: 'How many hours a day must clear aligners be worn?',
    answer:
      'Clear aligners should remain in place for 20 to 22 hours each day, removed only for meals, hot or staining drinks, and brushing or flossing.',
  },
  {
    id: 'faq-13',
    category: 'Orthodontics',
    question: 'Do I need a retainer after orthodontic care?',
    answer:
      'Yes. Teeth naturally drift subtly over time due to chewing forces and lip pressure. Nighttime retainers hold teeth steadily in their aligned positions.',
  },
  {
    id: 'faq-14',
    category: 'Procedures',
    question: 'How long does a dental implant process take from start to crown?',
    answer:
      'After the titanium or zirconia fixture is placed, bone typically integrates with it over three to six months before the custom abutment and final ceramic crown are secured.',
    featuredOnHome: true,
  },
  {
    id: 'faq-15',
    category: 'Procedures',
    question: 'Is root canal treatment painful?',
    answer:
      'Effective local anaesthesia ensures the tooth is thoroughly numb before treatment begins. Most patients describe the experience as quiet and similar to having a routine filling.',
  },
  {
    id: 'faq-16',
    category: 'Procedures',
    question: 'When does a tooth need a crown instead of a filling?',
    answer:
      'When decay or fractures remove a large proportion of natural tooth structure, a filling alone may not withstand biting forces. A full-coverage crown reinforces the remaining tooth against splitting.',
  },
  {
    id: 'faq-17',
    category: 'Procedures',
    question: 'What if I experience sudden tooth sensitivity or a chipped tooth?',
    answer:
      'Avoid biting hard items on that side, keep the area clean with gentle warm rinses, and request a prompt assessment so we can examine whether a small smoothing, filling, or nerve check is needed.',
  },
  {
    id: 'faq-18',
    category: 'Appointments',
    question: 'How can I prepare if I feel anxious about dental visits?',
    answer:
      'Please note any sensitivities or preferences when requesting an appointment. We schedule extra dialogue time, agree on hand-raise pause signals, and proceed only when you feel ready.',
    featuredOnHome: true,
  },
  {
    id: 'faq-19',
    category: 'Appointments',
    question: 'Can I request a specific clinician or language preference?',
    answer:
      'Yes. On our appointment request page you can select a preferred dentist, and our team works across English, French, Spanish, German, Japanese, Hindi, and Malayalam.',
  },
  {
    id: 'faq-20',
    category: 'Appointments',
    question: 'Does submitting the online appointment form immediately confirm a slot?',
    answer:
      'Our online form prepares your appointment request details cleanly on your device for your review; no personal information is transmitted or stored externally, and no live booking is finalized online.',
  },
];
