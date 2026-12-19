export interface ProgrammeItem {
  time: string;
  title: string;
  subtitle?: string;
}

export interface RSVPContact {
  name: string;
  phoneDisplay: string;
  phoneE164: string;
  whatsappNumber: string;
}

export interface SectionMeta {
  id: string;
  label: string;
  shortLabel: string;
}


export const ASSETS = {
  background: '/assets/Blush Ramadan Wedding Invitation Background.png',
  envelope: '/assets/envelop.png',
  coupleStanding: '/assets/couple%202.png',
  coupleSeated: '/assets/couple.png',
  floral: '/assets/floral.png',
  hangingLanterns: '/assets/decorations.png',
  urnFlowers: '/assets/decoration.png',
  songMp3: '/assets/song.mp3',
} as const;


export const INVITATION_SECTIONS: SectionMeta[] = [
  { id: 'islamic-verse', label: 'Sacred Opening', shortLabel: 'Opening' },
  { id: 'couple-cover', label: 'Ayesha & Taha', shortLabel: 'Couple' },
  { id: 'our-invitation', label: 'Our Invitation', shortLabel: 'Our invitation' },
  { id: 'save-the-date', label: 'Save the Date', shortLabel: 'Save the date' },
  { id: 'the-celebration', label: 'The Celebration', shortLabel: 'Programme' },
  { id: 'venue-rsvp', label: 'Venue & R.S.V.P', shortLabel: 'Venue & RSVP' },
  { id: 'wishes', label: 'A Wish for the Couple', shortLabel: 'Wishes' },
];

export const INVITATION_DATA = {
  couple: {
    bride: 'AYESHA',
    groom: 'TAHA',
    brideTitle: 'Ayesha',
    groomTitle: 'Taha',
    hostedBy: 'Hosted by Mr. and Mrs. Irfan Malik',
    eventsBanner: 'NIKAH • ENGAGEMENT • QAWWALI NIGHT',
    brideParentLine: 'Daughter of Muhammad Irfan Malik',
    groomParentLine: 'Son of Muhammad Awais Butt',
  },
  islamicOpening: {
    arabicVerse: 'سُبْحَانَ الَّذِي خَلَقَ الْأَزْوَاجَ كُلَّهَا',
    reference: 'Surah Ya-Sin | 36:36',
    translation: '"Glory be to the One who created all pairs."',
  },
  formalInvitation: {
    heading: 'OUR INVITATION',
    bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    openingLine: 'With the blessings of Almighty Allah,',
    hostsLine: 'Mr. and Mrs. Irfan Malik',
    inviteLine:
      'cordially invite you to celebrate the joyous festivities of their beloved daughter',
    connectorWord: 'WITH',
    closingLine: 'Together in prayers, united in love, blessed by Allah',
  },
  saveTheDate: {
    heading: 'SAVE THE DATE',
    subtitle:
      'Your gracious presence will make these beautiful moments even more special.',
    dayName: 'SUNDAY',
    dayNumber: '03',
    monthName: 'JANUARY',
    year: '2027',
    venueShort: 'Venue: Riaz Farm House',
    calendarEvent: {
      title: 'Ayesha & Taha — Nikah & Engagement Ceremony',
      dateISOStart: '20270103T153000',
      timezone: 'Asia/Karachi',
      location:
        'Riaz Farm House, Opposite Sapphire Palace Event Complex, Nasheman-e-Iqbal Phase 2, Lahore',
      description:
        'With the blessings of Almighty Allah, Mr. and Mrs. Irfan Malik cordially invite you to celebrate the Nikah & Engagement of Ayesha & Taha.\\n\\nProgramme:\\n• 3:30 PM — Nikah & Engagement Ceremony, InshaAllah\\n• 4:00 PM — Dinner\\n• 6:00 PM — Qawwali Night\\n\\nVenue: Riaz Farm House, Opposite Sapphire Palace Event Complex, Nasheman-e-Iqbal Phase 2, Lahore\\nGoogle Maps: https://maps.app.goo.gl/yz9BPNJSUUNPg2EW6',
    },
  },
  celebrationProgramme: {
    heading: 'THE CELEBRATION',
    subtitle: 'Wedding Programme • Sunday, 3 January 2027',
    closingNote: 'We look forward to celebrating these precious moments with you.',
    programme: [
      {
        time: '3:30 PM',
        title: 'Nikah & Engagement Ceremony',
        subtitle: 'InshaAllah',
      },
      {
        time: '4:00 PM',
        title: 'Dinner',
      },
      {
        time: '6:00 PM',
        title: 'Qawwali Night',
      },
    ] as ProgrammeItem[],
  },
  venue: {
    heading: 'MEET US AT THE VENUE',
    name: 'Riaz Farm House',
    addressLine1: 'Opposite Sapphire Palace Event Complex',
    addressLine2: 'Nasheman-e-Iqbal Phase 2',
    cityLine: 'Lahore',
    mapsUrl: 'https://maps.app.goo.gl/yz9BPNJSUUNPg2EW6',
    buttonLabel: 'GET DIRECTIONS',
  },
  guestInfo: {
    heading: 'YOUR PRESENCE MATTERS',
    salutation: 'Dear Guest Mr & Mrs',
    allowanceLabel: 'Guest Allowance:',
    allowanceText: '2 Seats have been reserved in your honour.',
    welcomeNote: 'We look forward to welcoming you!',
    rsvpHeading: 'R.S.V.P',
    contacts: [
      {
        name: 'Fahad Malik',
        phoneDisplay: '03244094758',
        phoneE164: '+923244094758',
        whatsappNumber: '923244094758',
      },
      {
        name: 'Faizan Malik',
        phoneDisplay: '03097326052',
        phoneE164: '+923097326052',
        whatsappNumber: '923097326052',
      },
    ] as RSVPContact[],
  },
  wishes: {
    heading: 'A WISH FOR THE COUPLE',
    paragraph1:
      'May Allah bless Ayesha and Taha with a lifetime of love, happiness, understanding and barakah.',
    paragraph2:
      'May their journey together be filled with endless mercy, beautiful memories and countless blessings.',
    ameen: 'Ameen.',
    signOffLabel: 'WITH LOVE & DUAS',
    signOffNames: 'Ayesha & Taha',
    buttonLabel: 'SEND YOUR WISHES',
  },
  audio: {

    trackPath: '/assets/song.mp3',
    trackTitle: 'Mere Murshid Mere Yaara',
  },
};
