import { CLINIC_IMAGES } from './clinic';

export type GalleryCategory =
  | 'All'
  | 'Reception'
  | 'Consultation Rooms'
  | 'Treatment Rooms'
  | 'Dental Technology'
  | 'Clinic Interiors';

export type ArchitecturalPlateVariant =
  | 'lounge-study'
  | 'consultation-elevation'
  | 'suite-lighting'
  | 'cbct-optics'
  | 'sterilization-flow'
  | 'courtyard-corridor';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  architecturalNote: string;
  imageUrl?: string;
  plateVariant?: ArchitecturalPlateVariant;
  aspectClass: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Reception',
  'Consultation Rooms',
  'Treatment Rooms',
  'Dental Technology',
  'Clinic Interiors',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-reception-travertine',
    title: 'Travertine Arrival Hall',
    category: 'Reception',
    caption: 'Honed limestone reception desk, natural morning light, and acoustic lime plaster walls.',
    architecturalNote: 'Ground Floor · North Atrium',
    imageUrl: CLINIC_IMAGES.reception,
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-treatment-suite-one',
    title: 'Primary Clinical Suite 01',
    category: 'Treatment Rooms',
    caption: 'Ergonomic soft-ivory treatment chair overlooking a tranquil landscaped courtyard.',
    architecturalNote: 'Garden Wing · Acoustic Glass',
    imageUrl: CLINIC_IMAGES.treatmentSuite,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-consultation-oak',
    title: 'Private Treatment Planning Room',
    category: 'Consultation Rooms',
    caption: 'Unhurried dialogue around a solid European oak table with sage acoustic panelling.',
    architecturalNote: 'Suite A · Natural Daylight',
    imageUrl: CLINIC_IMAGES.consultation,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-digital-scanner',
    title: 'Optical 3D Intraoral Workstation',
    category: 'Dental Technology',
    caption: 'High-speed optical arch capture eliminating traditional impression trays.',
    architecturalNote: 'Digital Lab · Chairside Unit',
    imageUrl: CLINIC_IMAGES.dentalTech,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-plate-lounge',
    title: 'Quiet Waiting Alcove & Tea Service',
    category: 'Reception',
    caption: 'Deep forest green velvet seating paired with warm travertine side tables and botanical arrangements.',
    architecturalNote: 'Architectural Study 01 · Reception',
    plateVariant: 'lounge-study',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gal-plate-consult',
    title: 'Digital Review & Shade Lounge',
    category: 'Consultation Rooms',
    caption: 'Colour-calibrated 5500K daylight illumination for accurate porcelain and enamel shade matching.',
    architecturalNote: 'Architectural Study 02 · Suite B',
    plateVariant: 'consultation-elevation',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-plate-suite',
    title: 'Cove-Lit Restorative Suite 02',
    category: 'Treatment Rooms',
    caption: 'Concealed perimeter lighting eliminates overhead glare when reclined during longer restorative visits.',
    architecturalNote: 'Architectural Study 03 · Suite 02',
    plateVariant: 'suite-lighting',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gal-plate-cbct',
    title: 'Low-Dose 3D CBCT Diagnostic Alcove',
    category: 'Dental Technology',
    caption: 'Three-dimensional bone and root imaging dedicated to implant planning and endodontic precision.',
    architecturalNote: 'Architectural Study 04 · Imaging Room',
    plateVariant: 'cbct-optics',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-plate-sterilization',
    title: 'Hospital-Grade Sterilization Gallery',
    category: 'Dental Technology',
    caption: 'Glass-partitioned instrument reprocessing workflow visible along the central clinical spine.',
    architecturalNote: 'Architectural Study 05 · Central Core',
    plateVariant: 'sterilization-flow',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-plate-corridor',
    title: 'Sage & Limestone Gallery Corridor',
    category: 'Clinic Interiors',
    caption: 'Curved plaster thresholds and timber joinery connecting consultation rooms with clinical suites.',
    architecturalNote: 'Architectural Study 06 · East Corridor',
    plateVariant: 'courtyard-corridor',
    aspectClass: 'aspect-[16/10]',
  },
];
