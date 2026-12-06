export const CLINIC_IMAGES = {
  reception: '/src/assets/images/clinic_reception_lounge_1796445660210.jpg',
  consultation: '/src/assets/images/clinic_consultation_room_1796445660911.jpg',
  treatmentSuite: '/src/assets/images/clinic_treatment_suite_1796445661450.jpg',
  dentalTech: '/src/assets/images/clinic_dental_tech_1796445663261.jpg',
  dentistFemale: '/src/assets/images/dentist_portrait_one_1796445661683.jpg',
  dentistMale: '/src/assets/images/dentist_portrait_two_1796445663104.jpg',
} as const;

export const CLINIC_INFO = {
  name: 'DentalCare',
  tagline: 'A calm architectural setting for preventive, restorative, and aesthetic oral health.',
  addressLine1: '420 Linden Terrace, Suite 200',
  addressLine2: 'Brookline District, MA 02445',
  phone: '+1 (555) 014-8920',
  email: 'concierge@dentalcare-clinic.example',
  appointmentsEmail: 'appointments@dentalcare-clinic.example',
  hours: [
    { days: 'Monday – Thursday', time: '08:00 – 18:30' },
    { days: 'Friday', time: '08:00 – 16:30' },
    { days: 'Saturday', time: '09:00 – 14:00' },
    { days: 'Sunday', time: 'Closed' },
  ],
  visitJourney: [
    {
      step: '01',
      title: 'Private Arrival & Welcome',
      description:
        'You are greeted in our travertine reception lounge with warm herbal tea and unhurried check-in, leaving clinical rush behind.',
    },
    {
      step: '02',
      title: 'Digital Diagnostics & Dialogue',
      description:
        'Low-radiation imaging and optical 3D intraoral scanning map your dentition while your clinician listens to your comfort preferences and goals.',
    },
    {
      step: '03',
      title: 'Transparent Care Plan',
      description:
        'We review imagery together in plain language, outlining preventive priorities, material options, timelines, and clear fee estimates.',
    },
    {
      step: '04',
      title: 'Gentle Clinical Care',
      description:
        'Performed in sunlit acoustic suites with ergonomic support, warm water irrigation, and paced comfort breaks throughout your visit.',
    },
    {
      step: '05',
      title: 'Guided Maintenance',
      description:
        'You depart with written home-care guidance, tailored hygiene intervals, and direct contact access for post-visit questions.',
    },
  ],
} as const;
