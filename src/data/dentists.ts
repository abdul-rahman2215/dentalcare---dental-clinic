import { CLINIC_IMAGES } from './clinic';

export type SpecializationFilter =
  | 'All'
  | 'Restorative & Cosmetic'
  | 'Implantology & Surgery'
  | 'Orthodontics'
  | 'Endodontics'
  | 'Periodontics & Hygiene'
  | 'Paediatric Care';

export type PortraitVariant = 'nair' | 'mercer' | 'beaumont' | 'takahashi';

export interface DentistProfile {
  id: string;
  name: string;
  title: string;
  specialization: Exclude<SpecializationFilter, 'All'>;
  qualifications: string;
  languages: string[];
  biography: string;
  areasOfExpertise: string[];
  preferredTreatmentIds: string[];
  portraitUrl?: string;
  portraitVariant?: PortraitVariant;
  featured?: boolean;
}

export const SPECIALIZATION_FILTERS: SpecializationFilter[] = [
  'All',
  'Restorative & Cosmetic',
  'Implantology & Surgery',
  'Orthodontics',
  'Endodontics',
  'Periodontics & Hygiene',
  'Paediatric Care',
];

export const DENTISTS: DentistProfile[] = [
  {
    id: 'dr-elena-vance',
    name: 'Dr. Elena Vance',
    title: 'Lead Restorative & Cosmetic Clinician',
    specialization: 'Restorative & Cosmetic',
    qualifications: 'DDS, MSc Restorative & Aesthetic Dentistry (Illustrative)',
    languages: ['English', 'French'],
    biography:
      'Dr. Vance focuses on minimally invasive adhesive dentistry, ceramic restorations, and calm diagnostic consultations. Her approach prioritizes preserving healthy tooth structure while achieving balanced, natural-looking aesthetics.',
    areasOfExpertise: [
      'Minimally Invasive Porcelain Veneers',
      'Composite Edge Bonding',
      'Full-Mouth Enamel Wear Rehabilitation',
      'Digital Smile Planning',
    ],
    preferredTreatmentIds: [
      'cosmetic-dentistry',
      'dental-crowns-and-bridges',
      'teeth-whitening',
      'general-dental-consultation',
    ],
    portraitUrl: CLINIC_IMAGES.dentistFemale,
    featured: true,
  },
  {
    id: 'dr-alistair-finch',
    name: 'Dr. Alistair Finch',
    title: 'Senior Implant & Reconstructive Clinician',
    specialization: 'Implantology & Surgery',
    qualifications: 'BDS, Diploma in Implant Dentistry (Illustrative)',
    languages: ['English', 'German'],
    biography:
      'Dr. Finch leads 3D-guided dental implant placement and complex single- and multi-tooth reconstruction. Known for unhurried clarity, he walks patients through CBCT imaging step by step so every stage feels transparent.',
    areasOfExpertise: [
      '3D-Guided Implant Placement',
      'Custom Ceramic Implant Crowns',
      'Socket & Ridge Preservation',
      'Complex Crown & Bridge Rehabilitation',
    ],
    preferredTreatmentIds: [
      'dental-implants',
      'dental-crowns-and-bridges',
      'general-dental-consultation',
    ],
    portraitUrl: CLINIC_IMAGES.dentistMale,
    featured: true,
  },
  {
    id: 'dr-priya-nair',
    name: 'Dr. Priya Nair',
    title: 'Orthodontic Clinician',
    specialization: 'Orthodontics',
    qualifications: 'DMD, MClinDent Orthodontics (Illustrative)',
    languages: ['English', 'Malayalam', 'Hindi'],
    biography:
      'Dr. Nair provides both discreet clear aligner therapy and refined ceramic bracket orthodontics for adults and teens, emphasizing stable long-term bite harmony and balanced facial proportions.',
    areasOfExpertise: [
      'Digital Clear Aligner Staging',
      'Adult & Teen Ceramic Braces',
      'Interceptive Arch Guidance',
      'Fixed & Removable Retention',
    ],
    preferredTreatmentIds: ['clear-aligners', 'orthodontic-braces', 'general-dental-consultation'],
    portraitVariant: 'nair',
    featured: true,
  },
  {
    id: 'dr-julian-mercer',
    name: 'Dr. Julian Mercer',
    title: 'Micro-Endodontic Clinician',
    specialization: 'Endodontics',
    qualifications: 'DDS, Certificate in Endodontics (Illustrative)',
    languages: ['English', 'Spanish'],
    biography:
      'Working under high-magnification dental microscopy, Dr. Mercer is dedicated to saving compromised natural teeth through gentle root canal therapy and internal crack diagnostics.',
    areasOfExpertise: [
      'Microscopic Root Canal Therapy',
      'Endodontic Retreatment',
      'Cracked Tooth Diagnostics',
      'Conservative Core Build-Ups',
    ],
    preferredTreatmentIds: ['root-canal-treatment', 'dental-fillings', 'general-dental-consultation'],
    portraitVariant: 'mercer',
  },
  {
    id: 'dr-claire-beaumont',
    name: 'Dr. Claire Beaumont',
    title: 'Periodontal & Preventive Clinician',
    specialization: 'Periodontics & Hygiene',
    qualifications: 'BDS, MSc Periodontology (Illustrative)',
    languages: ['English', 'French'],
    biography:
      'Dr. Beaumont oversees comprehensive gum health, gentle biofilm management, and supportive implant maintenance, helping patients establish calm, sustainable periodontal stability.',
    areasOfExpertise: [
      'Non-Surgical Periodontal Therapy',
      'Warm-Water Biofilm Protocol',
      'Peri-Implant Tissue Maintenance',
      'Sensitivity & Recession Care',
    ],
    preferredTreatmentIds: ['gum-care', 'teeth-cleaning-and-scaling', 'general-dental-consultation'],
    portraitVariant: 'beaumont',
  },
  {
    id: 'dr-kenji-takahashi',
    name: 'Dr. Kenji Takahashi',
    title: 'Paediatric & Family Clinician',
    specialization: 'Paediatric Care',
    qualifications: 'DMD, Fellowship in Paediatric Oral Health (Illustrative)',
    languages: ['English', 'Japanese'],
    biography:
      'Dr. Takahashi brings patience and gentle humour to children’s visits, preventive fissure sealants, and whole-family check-ups, ensuring younger visitors feel respected and curious rather than rushed.',
    areasOfExpertise: [
      'First-Visit Confidence Building',
      'Preventive Molar Sealants',
      'Eruption & Growth Monitoring',
      'Conservative Paediatric Fillings',
    ],
    preferredTreatmentIds: ["childrens-dentistry", 'teeth-cleaning-and-scaling', 'dental-fillings'],
    portraitVariant: 'takahashi',
  },
];
