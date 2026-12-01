export type NavLink = { label: string; to: string }

export type NavColumn = { title?: string; links: NavLink[] }

export type NavItem = {
  label: string
  to?: string
  columns?: NavColumn[]
  feature?: {
    to: string
    kicker: string
    title: string
    image: string
  }
  featured?: boolean
}

export const img = (name: string) => `/media/${name}.jpg`

export const CONTACT = {
  address: 'Lalheri Road, Barhi–Ganaur Road, Ganaur, Sonipat, Haryana 131101',
  addressShort: 'Ganaur, Sonipat, Haryana 131101',
  email: 'umangharyana@gmail.com',
  emailAlt: 'contact@umangharyana.org',
  phone: '+91 94161 95588',
  phoneHref: 'tel:+919416195588',
  maps: 'https://maps.google.com/?q=4H5F%2B2C9+Ganaur+Sonipat+Haryana',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/umangharyana/' },
    { label: 'Facebook', href: 'https://www.facebook.com/UmangHaryana' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/umangharyana' },
    { label: 'YouTube', href: 'https://www.youtube.com/@umangharyana8035' },
  ],
  form: 'https://docs.google.com/forms/d/e/1FAIpQLSdu3byiQ3zgrokE_ASdfDiTE21A3uUH9Wp_ptjFSr5OdvXxzA/viewform',
}

export const NAV: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'Disha Trust',
    columns: [
      {
        title: 'The organisation',
        links: [
          { label: 'About Disha Trust', to: '/disha-trust' },
          { label: 'Vision & Mission', to: '/disha-trust/vision-mission' },
          { label: 'Theory of Change', to: '/disha-trust/theory-of-change' },
        ],
      },
      {
        title: 'People & practice',
        links: [
          { label: 'Board of Trustees', to: '/disha-trust/board-of-trustees' },
          { label: 'Advisory Board', to: '/disha-trust/advisory-board' },
          {
            label: 'Community-Level Interventions',
            to: '/disha-trust/community-interventions',
          },
        ],
      },
    ],
    feature: {
      to: '/generation-of-change-makers',
      kicker: 'Our newest chapter',
      title: 'A school taking root in Rakshera',
      image: img('campus-path'),
    },
  },
  {
    label: 'Umang',
    columns: [
      {
        title: 'The school',
        links: [
          { label: 'History & Our Journey', to: '/umang/history' },
          { label: 'Our Work', to: '/umang/our-work' },
          { label: 'Philosophy', to: '/umang/philosophy' },
          { label: 'Our Schools', to: '/umang/schools' },
        ],
      },
      {
        title: 'Learning in practice',
        links: [
          { label: 'Schooling Highlights', to: '/umang/schooling-highlights' },
          { label: 'Out-of-School Classes', to: '/umang/out-of-school-classes' },
          { label: 'Testimonials', to: '/umang/testimonials' },
          { label: 'Alumni', to: '/umang/alumni' },
          { label: 'Past Events', to: '/umang/past-events' },
          { label: 'Future Plans', to: '/umang/future-plans' },
        ],
      },
    ],
    feature: {
      to: '/umang/schooling-highlights',
      kicker: 'Democracy, practised daily',
      title: 'Children who vote, speak and lead',
      image: img('vote-girl'),
    },
  },
  {
    label: 'Change Makers',
    to: '/generation-of-change-makers',
    featured: true,
  },
  {
    label: 'Connect',
    columns: [
      {
        links: [
          { label: 'Contact Us', to: '/connect/contact' },
          { label: 'Join Us', to: '/connect/join-us' },
          { label: 'Volunteer / Collaborate', to: '/connect/volunteer' },
          { label: 'Getting to Umang', to: '/connect/getting-to-umang' },
        ],
      },
    ],
  },
]

export const FOOTER_LINKS: { title: string; links: NavLink[] }[] = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Disha Trust', to: '/disha-trust' },
      { label: 'Umang', to: '/umang/history' },
      { label: 'Generation of Change Makers', to: '/generation-of-change-makers' },
      { label: 'Support Us', to: '/support' },
    ],
  },
  {
    title: 'Take part',
    links: [
      { label: 'Donate', to: '/support' },
      { label: 'Volunteer / Collaborate', to: '/connect/volunteer' },
      { label: 'Join Us', to: '/connect/join-us' },
      { label: 'Past Events', to: '/umang/past-events' },
      { label: 'Contact Us', to: '/connect/contact' },
    ],
  },
]
