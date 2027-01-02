// To add an app, copy one entry.
// c is its accent colour, on is the text colour on top of it.
// shots: [label, localImagePath] pairs.
// wipe (optional): [beforeImagePath, afterImagePath].

export const SITE_URL = 'https://obliquesuite.com';

export const APPS = [
  {
    id: 'docs',
    name: 'Docs',
    c: '#e8825f',
    on: '#161222',
    logo: '/images/logos/docs.svg',
    tag: 'PDF and Office tools',
    heroTag: 'Work on documents privately',
    seoTitle: 'Oblique Docs - Free Offline PDF & Office Tools · Oblique Suite',
    seoDescription:
      'Merge, compress, convert, edit, sign, watermark, and compare PDF and Office files privately on Windows and Linux. Free and offline desktop app from Oblique Suite.',
    category: 'BusinessApplication',
    operatingSystem: 'Windows, Linux',
    ogImage: '/images/docs/home.png',
    text: 'Merge, compress, convert, edit, sign and compare documents. Free and offline on Windows and Linux.',
    get: [
      [
        'Download for Windows',
        'https://github.com/sedegah/Oblique-Docs/releases/download/v0.1.1/ObliqueDocs-Setup-0.1.1.exe',
      ],
      [
        'Linux and other options',
        'https://github.com/sedegah/Oblique-Docs/releases/latest',
      ],
    ],
    site: 'https://docs.obliquesuite.com/',
    repo: 'https://github.com/sedegah/Oblique-Docs',
    feats: [
      [
        'Organise',
        'Merge, split, remove, extract and reorder pages, or turn scans into a PDF.',
        '#e8825f',
      ],
      [
        'Optimise',
        'Compress PDFs, images and Office files, repair damaged PDFs and make scans searchable.',
        '#a9d160',
      ],
      [
        'Convert',
        'Move between PDF, Word, Excel, PowerPoint, JPG and more. Office conversions use your installed Microsoft Office.',
        '#edc24f',
      ],
      [
        'Edit',
        'Rotate, crop, number pages, add watermarks and place text or images.',
        '#5cb8e0',
      ],
      [
        'Secure',
        'Add or remove a known password, sign, and compare two documents word by word.',
        '#e486bd',
      ],
    ],
    facts: [
      ['Runs on', 'Windows and Linux'],
      [
        'Where files go',
        'New copies in Downloads\\Oblique. Originals are never overwritten.',
      ],
      ['Shortcuts', 'Ctrl+O opens files. Ctrl+K searches tools.'],
      [
        'Install from a terminal',
        '<code>winget install KimathiSedegah.ObliqueDocs</code>',
      ],
    ],
    shots: [
      ['Home', '/images/docs/home.png'],
      ['Merge', '/images/docs/merge.webp'],
      ['Watermark', '/images/docs/watermark.webp'],
      ['Compare', '/images/docs/compare.webp'],
    ],
  },
  {
    id: 'acadience',
    name: 'Acadience',
    full: 'Acadience',
    c: '#6f9bff',
    on: '#0f0c1a',
    logo: '/images/logos/acadience.svg',
    tag: 'University attendance',
    heroTag: 'Take verified attendance',
    seoTitle: 'Acadience - Verified University Attendance · Oblique Suite',
    seoDescription:
      'Verified lecture attendance for universities with rotating QR codes, venue and device checks, live lecturer review, and PDF/Excel/CSV reports. Runs in any mobile browser.',
    category: 'EducationalApplication',
    operatingSystem: 'Web, iOS, Android',
    ogImage: '/images/acadience/dashboard.webp',
    text: 'Verified lecture attendance for universities. Students check in from their phones with no app to install.',
    get: [['Open Acadience', 'https://acadience.obliquesuite.com/']],
    site: 'https://acadience.obliquesuite.com/',
    repo: 'https://github.com/sedegah/acadience-system',
    feats: [
      [
        'Rotating QR check-in',
        'The code keeps changing, so screenshots and forwarded codes quickly go stale.',
        '#6f9bff',
      ],
      [
        'Venue and device checks',
        'Check-ins are tested against the lecture venue, the student’s enrolment and their device.',
        '#6f9bff',
      ],
      [
        'Lecturer review',
        'Watch check-ins arrive live and decide on the uncertain ones yourself.',
        '#6f9bff',
      ],
      [
        'Reports',
        'Export attendance as PDF, Excel or CSV, and alert students before they fall below the threshold.',
        '#6f9bff',
      ],
    ],
    facts: [
      ['Runs on', 'The web, including students’ phones'],
      ['For', 'Universities, lecturers and students'],
      [
        'Location',
        'Used to confirm a student is at the venue when they check in.',
      ],
    ],
    shots: [
      ['Dashboard', '/images/acadience/dashboard.webp'],
      ['Report', '/images/acadience/report.webp'],
    ],
  },
  {
    id: 'tempest',
    name: 'Tempest',
    full: 'Tempest',
    c: '#ffb000',
    on: '#141418',
    logo: '/images/logos/tempest.svg',
    tag: 'Self-destructing files',
    heroTag: 'Share files that vanish',
    seoTitle: 'Tempest - Self-Destructing Encrypted File Sharing · Oblique Suite',
    seoDescription:
      'Share files with expiring links, one-time downloads, password locks, and optional AES-256 encryption. No account needed, up to 100 MB per file.',
    category: 'SecurityApplication',
    operatingSystem: 'Web',
    ogImage: '/images/tempest/home.png',
    text: 'Share files through links that expire, lock with a password, or delete themselves after one download. Optional AES-256 encryption, no account needed.',
    get: [['Open Tempest', 'https://tempest.obliquesuite.com/']],
    site: 'https://tempest.obliquesuite.com/',
    repo: 'https://github.com/sedegah/Tempest',
    feats: [
      [
        'Self-destruct links',
        'Set links to expire in 10 minutes up to 7 days, or vanish right after a single download.',
        '#ffb000',
      ],
      [
        'AES-256 encryption',
        'Optional file encryption with a unique key per upload so sensitive files stay sealed.',
        '#ffb000',
      ],
      [
        'Password lock',
        'Require a password to unlock a link, with automatic lockout after repeated wrong attempts.',
        '#ffb000',
      ],
      [
        'Deleted for real',
        'Once a link expires or hits its download limit, the file is permanently removed.',
        '#ffb000',
      ],
    ],
    facts: [
      ['Runs on', 'The web, on phones and computers'],
      ['Account', 'None needed'],
      ['File limit', 'Any file type up to 100 MB (executables blocked)'],
    ],
    shots: [
      ['Overview', '/images/tempest/home.png'],
      ['Upload & rules', '/images/tempest/upload.png'],
    ],
  },
  {
    id: 'studio',
    name: 'Studio',
    c: '#4b3bff',
    on: '#fff',
    logo: '/images/logos/studio.svg',
    tag: 'Photo editing',
    heroTag: 'Edit photos on your computer',
    seoTitle: 'Oblique Studio - Offline Photo Editor for Windows · Oblique Suite',
    seoDescription:
      'Sharpen faces, remove backgrounds, apply studio looks, and develop RAW camera files privately on your computer. Free photo editor for Windows 10 and 11.',
    category: 'MultimediaApplication',
    operatingSystem: 'Windows 10, Windows 11',
    ogImage: '/images/studio/editor.png',
    text: 'Sharpen faces, remove backgrounds and develop camera files. Free for Windows 10 and 11.',
    get: [
      [
        'Download for Windows',
        'https://studio.obliquesuite.com/downloads/ObliqueSetup-v1.0.0.exe',
      ],
    ],
    site: 'https://studio.obliquesuite.com/',
    repo: 'https://github.com/sedegah/Oblique-Studio',
    feats: [
      [
        'One-click polish',
        'Clearer faces, eyes, hair and detail that still look natural.',
        '#4b3bff',
      ],
      [
        'Background removal',
        'Keep the cutout see-through or set it on white, black or dark.',
        '#4b3bff',
      ],
      [
        'Looks and sliders',
        'Five ready-made looks, your own saved looks, plus light, colour, crop and blemish tools.',
        '#4b3bff',
      ],
      [
        'Camera files',
        'Open Canon, Sony, Nikon and Fujifilm photos directly.',
        '#4b3bff',
      ],
    ],
    facts: [
      ['Runs on', 'Windows 10 and 11 (64-bit)'],
      [
        'Hardware',
        '8 GB RAM recommended. A graphics card with 2 GB or more of video memory is required to run the full system.',
      ],
      ['Where files go', 'Pictures\\Oblique, as PNG, JPEG, WebP or TIFF.'],
      ['Shortcuts', 'Ctrl+U polishes. Hold Space to see the original.'],
    ],
    float: '/images/studio/editor.png',
    wipe: ['/images/studio/before.webp', '/images/studio/after.webp'],
    shots: [
      ['Portrait', '/images/studio/look-portrait.webp'],
      ['Studio', '/images/studio/look-studio.webp'],
      ['Editorial', '/images/studio/look-editorial.webp'],
      ['Cinema', '/images/studio/look-cinema.webp'],
      ['Night', '/images/studio/look-night.webp'],
    ],
  },
  {
    id: 'orchestra',
    name: 'Orchestra',
    full: 'Orchestra',
    c: '#4fb3c6',
    on: '#0f0c1a',
    logo: '/images/logos/orchestra.svg',
    tag: 'Exam timetables',
    heroTag: 'Plan your exams',
    seoTitle: 'Orchestra - University of Ghana Exam Timetables · Oblique Suite',
    seoDescription:
      'Turn the University of Ghana examination timetable into your personal exam schedule with venue hall matching, clash alerts, countdowns, and PDF/calendar export.',
    category: 'EducationalApplication',
    operatingSystem: 'Web',
    ogImage: '/images/orchestra/timetable.webp',
    text: 'Turns the University of Ghana examination timetable into your own schedule, with venues, clash alerts and countdowns.',
    get: [['Open Orchestra', 'https://orchstra.obliquesuite.com/']],
    site: 'https://orchstra.obliquesuite.com/',
    repo: 'https://github.com/sedegah/Orchstra',
    feats: [
      [
        'Your papers in order',
        'Pick your registered courses and see each exam by date and time.',
        '#4fb3c6',
      ],
      [
        'Venue matching',
        'Add your index number to match the exact hall range where the timetable allows it.',
        '#4fb3c6',
      ],
      [
        'Clash alerts',
        'Spot overlapping papers and tight gaps, with a countdown to the next one.',
        '#4fb3c6',
      ],
      [
        'Take it with you',
        'Download a PDF, add exams to your calendar or copy a link.',
        '#4fb3c6',
      ],
    ],
    facts: [
      ['Runs on', 'The web, on phones and computers'],
      ['Account', 'None needed'],
      [
        'Please note',
        'Not an official University of Ghana service. Confirm dates, times and venues with STS.',
      ],
    ],
    shots: [
      ['Your timetable', '/images/orchestra/timetable.webp'],
      ['Pick courses', '/images/orchestra/pick-courses.webp'],
    ],
  },
];
