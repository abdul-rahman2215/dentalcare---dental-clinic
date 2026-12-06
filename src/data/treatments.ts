export type TreatmentCategory =
  | 'All'
  | 'Preventive & Hygiene'
  | 'Restorative & Implants'
  | 'Orthodontics'
  | 'Cosmetic'
  | 'Specialist & Paediatric';

export interface TreatmentFaq {
  question: string;
  answer: string;
}

export interface Treatment {
  id: string;
  indexNumber: string;
  name: string;
  category: Exclude<TreatmentCategory, 'All'>;
  shortSummary: string;
  typicalVisitTime: string;
  overview: string;
  purpose: string;
  procedureSteps: string[];
  suitabilityConsiderations: string[];
  aftercareGuidance: string[];
  faqs: TreatmentFaq[];
  relatedIds: string[];
  featured?: boolean;
  hasInteractiveImplant3D?: boolean;
}

export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  'All',
  'Preventive & Hygiene',
  'Restorative & Implants',
  'Orthodontics',
  'Cosmetic',
  'Specialist & Paediatric',
];

export const TREATMENTS: Treatment[] = [
  {
    id: 'general-dental-consultation',
    indexNumber: '01',
    name: 'General Dental Consultation',
    category: 'Preventive & Hygiene',
    shortSummary:
      'Comprehensive oral examination, gum charting, digital imaging review, and individualized preventive planning.',
    typicalVisitTime: '45 – 60 minutes',
    overview:
      'A foundational diagnostic appointment designed to establish a clear, unhurried picture of your teeth, gums, bite harmony, and soft tissues.',
    purpose:
      'Early detection of enamel wear, caries, periodontal inflammation, or bite imbalance allows conservative, gentle care before concerns escalate.',
    procedureSteps: [
      'Review of medical history, current medications, dental sensitivities, and personal priorities.',
      'Gentle tooth-by-tooth visual and tactile examination, paired with periodontal pocket charting.',
      'Low-dose digital radiographs or 3D optical surface scanning when clinically indicated.',
      'Collaborative walkthrough of findings on screen, followed by a written preventive roadmap.',
    ],
    suitabilityConsiderations: [
      'Recommended for new visitors, routine six-to-twelve-month check-ins, or anyone seeking a second opinion.',
      'Radiograph frequency is individualized based on clinical findings rather than a fixed schedule.',
      'Patients with dental anxiety may request staged appointments or extended dialogue time.',
    ],
    aftercareGuidance: [
      'Continue gentle twice-daily brushing with fluoride toothpaste and daily interdental cleaning.',
      'Review your written care summary and schedule any follow-up hygiene or restorative sessions at your preferred pace.',
    ],
    faqs: [
      {
        question: 'Are X-rays always taken during a first consultation?',
        answer:
          'Only when clinically appropriate or if recent diagnostic radiographs are unavailable. We prioritize low-dose digital sensors and review existing records whenever possible.',
      },
      {
        question: 'Can I bring recent dental records from another clinic?',
        answer:
          'Yes. Recent radiographs and treatment summaries help avoid duplicate imaging and give your clinician helpful baseline context.',
      },
      {
        question: 'Will any treatment happen on the same day?',
        answer:
          'Unless urgent relief is needed, a general consultation focuses on examination, clarity, and comfort so you can make unhurried decisions.',
      },
    ],
    relatedIds: ['teeth-cleaning-and-scaling', 'gum-care', 'dental-fillings'],
    featured: true,
  },
  {
    id: 'teeth-cleaning-and-scaling',
    indexNumber: '02',
    name: 'Teeth Cleaning and Scaling',
    category: 'Preventive & Hygiene',
    shortSummary:
      'Gentle ultrasonic biofilm removal, fine hand scaling, and warm-water polishing to support lasting gum health.',
    typicalVisitTime: '45 minutes',
    overview:
      'Professional hygiene care using temperature-warmed water and fine erythritol air-polishing to remove plaque biofilm and hardened tartar without harsh abrasion.',
    purpose:
      'Maintains healthy gingival attachment, reduces surface staining from tea or coffee, and supports fresher breath and enamel longevity.',
    procedureSteps: [
      'Baseline gum assessment and plaque disclosure to guide targeted cleaning.',
      'Warm-water air polishing to gently lift soft biofilm and extrinsic surface stains.',
      'Piezo-ultrasonic and fine hand scaling around the gumline to clear mineralized calculus.',
      'Optional remineralizing fluoride or hydroxyapatite varnish application.',
    ],
    suitabilityConsiderations: [
      'Appropriate for most adults and adolescents on a 3-, 6-, or 12-month preventive rhythm.',
      'Topical numbing gel is available for sensitive root surfaces or exposed tooth necks.',
      'Safe around porcelain veneers, crowns, and dental implants using specialized non-metallic tips.',
    ],
    aftercareGuidance: [
      'Avoid dark-staining beverages (espresso, red wine, turmeric) for two hours if polishing or varnish was applied.',
      'Mild gum tenderness settles quickly with warm saltwater rinses and a soft-bristled brush.',
    ],
    faqs: [
      {
        question: 'Does scaling wear down natural tooth enamel?',
        answer:
          'No. Ultrasonic instruments vibrate at controlled frequencies to dislodge mineralized tartar while preserving intact enamel and root cementum.',
      },
      {
        question: 'Why does my hygiene visit use warm water?',
        answer:
          'Warmed water dramatically reduces thermal sensitivity along the gumline, making thorough cleaning far more comfortable.',
      },
      {
        question: 'How often should I schedule a cleaning?',
        answer:
          'Intervals vary by individual gum health and tartar build-up—commonly every six months, or every three to four months for periodontal maintenance.',
      },
    ],
    relatedIds: ['general-dental-consultation', 'gum-care', 'teeth-whitening'],
    featured: true,
  },
  {
    id: 'teeth-whitening',
    indexNumber: '03',
    name: 'Teeth Whitening',
    category: 'Cosmetic',
    shortSummary:
      'Dentist-supervised shade brightening using calibrated peroxide gels and desensitizing mineral conditioners.',
    typicalVisitTime: '60 – 75 minutes (in-clinic) or custom home trays',
    overview:
      'Controlled brightening protocols designed to lift deep extrinsic and age-related tooth discoloration while protecting enamel hydration and gum comfort.',
    purpose:
      'Gently brightens natural tooth shade by several tones while preserving natural translucency rather than an opaque artificial white.',
    procedureSteps: [
      'Baseline shade evaluation and assessment of existing fillings, veneers, or crowns.',
      'Protective gingival barrier placement and lip conditioning for in-clinic sessions, or digital scanning for custom home trays.',
      'Controlled whitening gel application in calibrated cycles with sensitivity monitoring.',
      'Post-treatment potassium nitrate and nano-hydroxyapatite soothing serum.',
    ],
    suitabilityConsiderations: [
      'Best suited after a recent check-up and cleaning so gums are calm and surfaces are plaque-free.',
      'Existing composite bonding, crowns, and porcelain veneers do not lighten with whitening gel and may require colour matching afterward.',
      'Not recommended during pregnancy, active untreated decay, or severe enamel erosion.',
    ],
    aftercareGuidance: [
      'Follow a light-coloured diet for 48 hours while enamel pores rehydrate.',
      'Use desensitizing toothpaste if brief temperature sensitivity occurs over the first 24–48 hours.',
    ],
    faqs: [
      {
        question: 'How bright will my teeth become?',
        answer:
          'Individual response varies based on enamel thickness and baseline shade. During consultation we discuss realistic natural shade ranges without promising identical outcomes.',
      },
      {
        question: 'Will whitening cause permanent sensitivity?',
        answer:
          'Temporary sensitivity to cold air or drinks can occur for a day or two, and desensitizing mineral gels are used before and after care to minimize discomfort.',
      },
      {
        question: 'Is in-clinic or take-home whitening better?',
        answer:
          'In-clinic care offers immediate lifting in a single visit, whereas custom take-home trays brighten gradually over two weeks and are ideal for sensitive teeth.',
      },
    ],
    relatedIds: ['cosmetic-dentistry', 'teeth-cleaning-and-scaling', 'clear-aligners'],
    featured: true,
  },
  {
    id: 'dental-implants',
    indexNumber: '04',
    name: 'Dental Implants',
    category: 'Restorative & Implants',
    shortSummary:
      'Biocompatible titanium or zirconia root replacements paired with custom-shaded ceramic crowns.',
    typicalVisitTime: 'Staged across diagnostic, surgical, and restorative visits',
    overview:
      'A three-part restorative solution consisting of a biocompatible implant fixture, a precision-milled abutment, and a natural-looking ceramic crown designed to restore chewing function.',
    purpose:
      'Replaces missing teeth independently without altering neighbouring healthy teeth, while helping preserve local jawbone volume.',
    procedureSteps: [
      '3D cone-beam imaging and digital arch scanning to evaluate bone density, nerve pathways, and bite spacing.',
      'Guided placement of the biocompatible implant fixture under local anaesthesia.',
      'Healing and osseointegration phase during which the bone stabilizes around the fixture.',
      'Digital impression of the healed site to craft the custom abutment and translucent ceramic crown.',
    ],
    suitabilityConsiderations: [
      'Requires healthy surrounding gums, adequate bone volume (or preparatory bone grafting), and balanced systemic health.',
      'Healing timelines differ between individuals and typically span several months before final crown placement.',
      'Consistent daily hygiene and scheduled maintenance visits are essential for long-term tissue stability.',
    ],
    aftercareGuidance: [
      'Follow soft-food recommendations and gentle oral hygiene around the surgical site during initial healing.',
      'Use implant-safe interdental brushes or water flossers once restored to keep the collar clean.',
    ],
    faqs: [
      {
        question: 'What are the three main parts of a dental implant?',
        answer:
          'An implant system consists of the root-form implant fixture placed in bone, the connecting abutment collar, and the visible ceramic crown.',
      },
      {
        question: 'Is the placement procedure painful?',
        answer:
          'Local anaesthesia keeps the area numb throughout placement, and most patients report mild post-visit soreness manageable with standard pain relief.',
      },
      {
        question: 'How long does the full implant timeline take?',
        answer:
          'Depending on bone quality and whether grafting is needed, total healing before the final crown typically ranges from three to six months.',
      },
    ],
    relatedIds: ['dental-crowns-and-bridges', 'gum-care', 'general-dental-consultation'],
    featured: true,
    hasInteractiveImplant3D: true,
  },
  {
    id: 'clear-aligners',
    indexNumber: '05',
    name: 'Clear Aligners',
    category: 'Orthodontics',
    shortSummary:
      'Removable, virtually invisible custom orthodontic trays engineered from 3D digital arch scans.',
    typicalVisitTime: 'Check-ins every 6 – 8 weeks',
    overview:
      'A series of clear, medical-grade polymer trays calibrated to apply gentle, staged forces that guide teeth toward balanced alignment and bite contact.',
    purpose:
      'Addresses crowding, spacing, and select bite discrepancies discreetly while allowing normal brushing, flossing, and mealtimes.',
    procedureSteps: [
      'Digital 3D intraoral scanning and clinical photographs—no messy putty impressions.',
      'Clinician-led digital tooth movement staging and review of projected milestones.',
      'Delivery of your initial aligner sets, plus subtle tooth-coloured attachments if required.',
      'Periodic progress reviews and transition into custom retainers once alignment completes.',
    ],
    suitabilityConsiderations: [
      'Requires wearing trays 20 to 22 hours daily, removing them only for meals and oral hygiene.',
      'Complex skeletal bite discrepancies may respond better to fixed orthodontic braces or combined care.',
      'Long-term retention with nighttime retainers is necessary to maintain tooth position.',
    ],
    aftercareGuidance: [
      'Rinse aligners with cool water and clean gently with mild soap or approved crystals—never hot water.',
      'Brush after meals before reinserting trays to keep enamel clean and clear.',
    ],
    faqs: [
      {
        question: 'Will clear aligners affect how I speak?',
        answer:
          'A slight lisp may be noticeable during the first two or three days as your tongue adapts to the thin tray edges, after which speech normally settles.',
      },
      {
        question: 'Can I drink coffee or tea while wearing aligners?',
        answer:
          'Only cool water should be consumed with trays in place; hot drinks can warp the polymer and dark beverages can stain them.',
      },
      {
        question: 'Why are retainers needed after aligner therapy?',
        answer:
          'Teeth naturally shift subtly throughout life; wearing nighttime retainers preserves the alignment achieved.',
      },
    ],
    relatedIds: ['orthodontic-braces', 'teeth-whitening', 'cosmetic-dentistry'],
    featured: true,
  },
  {
    id: 'orthodontic-braces',
    indexNumber: '06',
    name: 'Orthodontic Braces',
    category: 'Orthodontics',
    shortSummary:
      'Precision ceramic and low-profile metal bracket systems for comprehensive tooth and bite alignment.',
    typicalVisitTime: 'Adjustment visits every 5 – 8 weeks',
    overview:
      'Fixed orthodontic appliances utilizing tooth-coloured ceramic or refined stainless brackets with light memory-alloy archwires for dependable three-dimensional tooth movement.',
    purpose:
      'Provides continuous, clinician-controlled force ideal for rotated teeth, significant crowding, deep bites, or vertical root movements.',
    procedureSteps: [
      'Orthodontic diagnostic records including facial proportions, panoramic X-ray, and 3D digital models.',
      'Gentle bonding of brackets to clean enamel surfaces and insertion of an initial light archwire.',
      'Scheduled adjustment visits to refine wire progression and elastic mechanics.',
      'Bracket removal, enamel polishing, and fitting of fixed or removable retainers.',
    ],
    suitabilityConsiderations: [
      'Suitable for adolescents and adults with healthy gums and cavity-free teeth.',
      'Meticulous brushing around brackets and interdental cleaning are essential to avoid white-spot enamel marks.',
      'Hard, sticky, or crunchy foods should be cut into small pieces or avoided to protect brackets.',
    ],
    aftercareGuidance: [
      'Use orthodontic floss threaders or interdental brushes nightly around brackets and wires.',
      'Apply orthodontic wax over any bracket causing initial lip or cheek irritation.',
    ],
    faqs: [
      {
        question: 'Are tooth-coloured ceramic braces available?',
        answer:
          'Yes. Ceramic brackets blend closely with natural enamel tone and offer a low-profile alternative to traditional metal brackets.',
      },
      {
        question: 'How long do braces typically stay on?',
        answer:
          'Comprehensive orthodontic care commonly spans 12 to 24 months depending on tooth movement complexity and biological response.',
      },
      {
        question: 'Do adjustments hurt?',
        answer:
          'Mild pressure or tenderness for two to three days after wire changes is normal and usually eases with soft foods.',
      },
    ],
    relatedIds: ['clear-aligners', 'childrens-dentistry', 'teeth-cleaning-and-scaling'],
  },
  {
    id: 'root-canal-treatment',
    indexNumber: '07',
    name: 'Root Canal Treatment',
    category: 'Restorative & Implants',
    shortSummary:
      'Magnification-guided endodontic care to resolve internal tooth inflammation and preserve natural teeth.',
    typicalVisitTime: '60 – 90 minutes',
    overview:
      'Microscopic endodontic therapy that gently removes inflamed or infected pulp tissue inside the root canal system, disinfects the space, and seals it against re-entry.',
    purpose:
      'Relieves deep toothache and saves a natural tooth that would otherwise require extraction.',
    procedureSteps: [
      'Diagnostic pulp vitality testing and focused digital radiography to map root anatomy.',
      'Profound local anaesthesia and placement of a protective rubber dam sheet to isolate the tooth cleanly.',
      'Gentle shaping and antimicrobial irrigation of the root canals under optical magnification.',
      'Biocompatible sealing of the canals and placement of a protective temporary or definitive restoration.',
    ],
    suitabilityConsiderations: [
      'Indicated when deep decay, cracks, or trauma reach the dental pulp.',
      'Back molars undergoing root canal care frequently benefit from a protective crown afterward to reduce fracture risk.',
      'Teeth with severe vertical root fractures may not be predictable candidates for preservation.',
    ],
    aftercareGuidance: [
      'Avoid chewing hard foods on the treated tooth until the final permanent restoration or crown is placed.',
      'Mild biting sensitivity for several days is common and gradually subsides.',
    ],
    faqs: [
      {
        question: 'Does root canal treatment hurt?',
        answer:
          'With modern local anaesthesia and calm pacing, the procedure feels similar to having a standard dental filling placed.',
      },
      {
        question: 'Can it be completed in one visit?',
        answer:
          'Many uncomplicated cases finish in a single visit, though complex curved roots or acute infections may be dressed and completed across two sessions.',
      },
      {
        question: 'Why might a crown be recommended afterward?',
        answer:
          'Teeth needing endodontic care often have large prior fillings or cracks; a crown distributes chewing forces evenly to prevent splitting.',
      },
    ],
    relatedIds: ['dental-crowns-and-bridges', 'dental-fillings', 'general-dental-consultation'],
  },
  {
    id: 'dental-crowns-and-bridges',
    indexNumber: '08',
    name: 'Dental Crowns and Bridges',
    category: 'Restorative & Implants',
    shortSummary:
      'Custom porcelain and lithium disilicate restorations crafted to reinforce fractured teeth or bridge gaps.',
    typicalVisitTime: 'Two visits (digital scan & final bonding)',
    overview:
      'Precision laboratory-crafted ceramic restorations engineered to match neighbouring enamel translucency, surface texture, and natural bite contacts.',
    purpose:
      'Protects structurally weakened teeth from fracture and restores continuous chewing support across single missing-tooth spans.',
    procedureSteps: [
      'Assessment of remaining tooth structure, bite forces, and optical shade mapping under natural daylight.',
      'Conservative tooth preparation under local anaesthesia and high-precision 3D digital scanning.',
      'Placement of a smooth aesthetic provisional restoration while our ceramist crafts the final piece.',
      'Try-in check for margin fit, contact tightness, and bite balance before adhesive bonding.',
    ],
    suitabilityConsiderations: [
      'All-ceramic and zirconia options eliminate dark metal margins near the gumline.',
      'Dental bridges rely on healthy, supportive adjacent teeth; dental implants may be discussed as an alternative.',
      'Nighttime occlusal guards may be recommended if teeth grinding is present.',
    ],
    aftercareGuidance: [
      'Brush and floss daily around crown margins; for bridges, use superfloss or small brushes beneath the span.',
      'Avoid using restored front teeth to tear packaging or bite hard shells.',
    ],
    faqs: [
      {
        question: 'How long can ceramic crowns and bridges last?',
        answer:
          'With diligent oral hygiene, balanced bite forces, and regular check-ups, well-fitted restorations frequently serve reliably for 10 to 15 years or longer.',
      },
      {
        question: 'Will my crown look different from surrounding teeth?',
        answer:
          'Custom shade photography and layered porcelain allow our ceramist to mirror subtle natural enamel characterization.',
      },
      {
        question: 'Do you use messy impression putty?',
        answer:
          'We primarily capture digital 3D optical scans, which are fast, comfortable, and highly accurate.',
      },
    ],
    relatedIds: ['dental-implants', 'root-canal-treatment', 'cosmetic-dentistry'],
  },
  {
    id: 'cosmetic-dentistry',
    indexNumber: '09',
    name: 'Cosmetic Dentistry',
    category: 'Cosmetic',
    shortSummary:
      'Minimally invasive composite bonding, bespoke porcelain veneers, and conservative smile proportion refinement.',
    typicalVisitTime: '1 – 3 visits depending on scope',
    overview:
      'Thoughtful aesthetic dentistry guided by facial harmony, conservative enamel preservation, and natural tooth morphology rather than uniform artificial symmetry.',
    purpose:
      'Refines chipped edges, developmental spacing, mild shape asymmetry, or deep intrinsic discolouration with respect for natural tooth structure.',
    procedureSteps: [
      'Portrait and smile-line photography paired with a conversation about what feels natural to you.',
      'Digital or physical wax-up preview allowing you to evaluate proportions before altering enamel.',
      'Additive composite edge bonding or ultra-thin porcelain veneer preparation where indicated.',
      'Micro-polishing and bite calibration for seamless comfort and natural light reflection.',
    ],
    suitabilityConsiderations: [
      'Healthy gums and stable decay-free teeth are required prior to aesthetic work.',
      'Additive composite bonding preserves intact enamel and is easily repairable; porcelain offers high stain stability.',
      'We discuss conservative sequencing such as whitening or aligners before any irreversible preparation.',
    ],
    aftercareGuidance: [
      'Attend routine hygiene visits using gentle polishing pastes suited for resin or porcelain surfaces.',
      'Wear a protective nightguard if clenching or grinding habits are noted.',
    ],
    faqs: [
      {
        question: 'What is the difference between composite bonding and porcelain veneers?',
        answer:
          'Composite bonding sculpts tooth-coloured resin directly onto enamel in one visit, often without drilling. Porcelain veneers are lab-crafted ceramic shells offering superior stain resistance and translucency.',
      },
      {
        question: 'Can I preview changes before committing?',
        answer:
          'Yes. We use digital simulations and temporary trial mock-ups so you can see and feel proposed proportions beforehand.',
      },
      {
        question: 'Does cosmetic work always require shaving down teeth?',
        answer:
          'No. Whenever anatomy allows, we prioritize whitening, aligner positioning, and additive micro-bonding to keep natural enamel intact.',
      },
    ],
    relatedIds: ['teeth-whitening', 'clear-aligners', 'dental-crowns-and-bridges'],
    featured: true,
  },
  {
    id: 'dental-fillings',
    indexNumber: '10',
    name: 'Dental Fillings',
    category: 'Restorative & Implants',
    shortSummary:
      'Tooth-coloured, BPA-free composite resin restorations that repair decay and minor enamel wear seamlessly.',
    typicalVisitTime: '30 – 45 minutes',
    overview:
      'Layered aesthetic composite restorations bonded directly to tooth structure, replacing decayed enamel or worn fillings with natural shade and anatomical contour.',
    purpose:
      'Halts cavity progression, reinforces chipped biting surfaces, and seals sensitive exposed dentine.',
    procedureSteps: [
      'Gentle numbing of the area and isolation to keep the bonding surface completely dry.',
      'Conservative removal of softened decay while preserving healthy surrounding enamel.',
      'Incremental layering and light-curing of custom-matched composite resin.',
      'Anatomical sculpting, bite height check, and silky surface polishing.',
    ],
    suitabilityConsiderations: [
      'Ideal for small-to-moderate cavities, cervical wear notches, and minor edge chips.',
      'Very large cavities spanning multiple cusps may be better supported by a ceramic onlay or crown.',
    ],
    aftercareGuidance: [
      'Wait until local anaesthesia wears off completely before eating hot foods or chewing.',
      'Brief mild sensitivity to cold can settle over one to two weeks.',
    ],
    faqs: [
      {
        question: 'Can I eat right after a tooth-coloured filling?',
        answer:
          'The resin cures completely in the chair, so once numbness fades you may eat normally.',
      },
      {
        question: 'Do you replace older silver amalgam fillings?',
        answer:
          'We evaluate older restorations individually. If margins are leaking, cracked, or causing sensitivity, we discuss tooth-coloured replacement options safely.',
      },
      {
        question: 'How long do composite fillings last?',
        answer:
          'Longevity depends on cavity size, hygiene, and bite habits, commonly lasting many years with routine monitoring.',
      },
    ],
    relatedIds: ['general-dental-consultation', 'root-canal-treatment', 'dental-crowns-and-bridges'],
  },
  {
    id: 'childrens-dentistry',
    indexNumber: '11',
    name: "Children's Dentistry",
    category: 'Specialist & Paediatric',
    shortSummary:
      'Calm, age-paced oral check-ups, fissure sealants, and growth monitoring designed to build lifelong confidence.',
    typicalVisitTime: '30 – 45 minutes',
    overview:
      'Supportive paediatric visits introducing children to dental instruments through gentle tell-show-do communication, fostering positive early experiences.',
    purpose:
      'Guides healthy eruption of baby and permanent teeth, shields deep molar grooves with sealants, and empowers families with practical brushing routines.',
    procedureSteps: [
      'Warm introduction to the suite, chair ride, and friendly instrument demonstration at the child’s pace.',
      'Gentle counting and inspection of teeth, gum health, and jaw growth patterns.',
      'Soft polishing, preventive fluoride varnish, or protective molar sealants when appropriate.',
      'Parent-friendly guidance on brushing technique, snacking intervals, and developmental milestones.',
    ],
    suitabilityConsiderations: [
      'Recommended from the eruption of the first tooth or around age one, and every six months thereafter.',
      'Parents are welcome in the consultation and treatment suite throughout the visit.',
    ],
    aftercareGuidance: [
      'Supervise brushing twice daily with an age-appropriate pea- or smear-sized fluoride toothpaste.',
      'Encourage water between meals and limit sticky snacks close to bedtime.',
    ],
    faqs: [
      {
        question: 'When should a child have their first dental visit?',
        answer:
          'Early familiarity around age one or within six months of the first tooth appearing helps keep check-ups relaxed and preventive.',
      },
      {
        question: 'Why treat baby teeth if they eventually fall out?',
        answer:
          'Primary teeth hold critical space for developing permanent teeth, support clear speech, and allow comfortable nutrition.',
      },
      {
        question: 'What are dental sealants?',
        answer:
          'A thin, painless resin coating brushed into the deep chewing grooves of permanent back molars to keep food and bacteria out.',
      },
    ],
    relatedIds: ['general-dental-consultation', 'teeth-cleaning-and-scaling', 'orthodontic-braces'],
  },
  {
    id: 'gum-care',
    indexNumber: '12',
    name: 'Gum Care',
    category: 'Specialist & Paediatric',
    shortSummary:
      'Targeted periodontal diagnostics, deep root-surface debridement, and supportive gingival maintenance.',
    typicalVisitTime: '45 – 75 minutes',
    overview:
      'Focused periodontal care addressing bleeding gums, pocket inflammation, and supporting bone health through precise root-surface debridement and tailored home protocols.',
    purpose:
      'Calms chronic gingival inflammation, stabilizes tooth support, and helps protect the foundation beneath natural teeth and restorations.',
    procedureSteps: [
      'Detailed six-point periodontal charting to measure gum attachment, bleeding sites, and recession.',
      'Gentle local numbing when deeper pocket cleaning (root planing) is indicated.',
      'Micro-ultrasonic and fine curette smoothing of root surfaces to disrupt sub-gingival biofilm.',
      'Re-evaluation appointment after six to eight weeks to assess healing and tailor ongoing maintenance.',
    ],
    suitabilityConsiderations: [
      'Recommended if you notice bleeding while brushing, persistent bad breath, gum tenderness, or shifting teeth.',
      'Systemic factors such as diabetes, smoking, and stress influence gum healing and are reviewed considerately.',
    ],
    aftercareGuidance: [
      'Use tailored interdental brush sizes recommended by your clinician daily.',
      'Attend scheduled three-to-four-month periodontal maintenance visits to sustain calm tissues.',
    ],
    faqs: [
      {
        question: 'Are bleeding gums normal when flossing?',
        answer:
          'Bleeding is typically a sign of localized gingival inflammation rather than brushing too hard, and usually improves with gentle, consistent daily care and professional cleaning.',
      },
      {
        question: 'Can gum recession grow back on its own?',
        answer:
          'Receded gum tissue rarely regenerates spontaneously, though stopping inflammation prevents further progression and soft-tissue grafting can be discussed where appropriate.',
      },
      {
        question: 'Is deep gum cleaning uncomfortable?',
        answer:
          'We use effective topical and local anaesthesia so deep root-surface cleaning remains comfortable throughout.',
      },
    ],
    relatedIds: ['teeth-cleaning-and-scaling', 'dental-implants', 'general-dental-consultation'],
  },
];

export function getTreatmentById(id: string): Treatment | undefined {
  return TREATMENTS.find((t) => t.id === id);
}
