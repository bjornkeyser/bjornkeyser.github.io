/**
 * Single source of truth for everything CV-like on the site.
 * The home page and /cv/ both render from this file, so update it here
 * (and replace public/cv-bjorn-keyser.pdf) when the CV changes.
 */

export const person = {
  name: 'Björn Keyser',
  degree: 'MSc',
  /** Home page, under the name. One line per part around the " · ". */
  tagline: 'Researcher and maker · human perception, in the lab and outside it',
  /** The line under the name on the CV; keep it the same as in the PDF. */
  cvTagline: 'Cognitive neuroscience & perception · spatial and multisensory processing',
  location: 'Arnhem, the Netherlands',
  email: 'bjornkeyser@gmail.com',
  cvPdf: '/cv-bjorn-keyser.pdf',
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/bjornkeyser/' },
    { label: 'GitHub', url: 'https://github.com/bjornkeyser' },
  ],
};

/** Shown under "Research" on the home page. `href` is optional. */
export const researchHighlights = [
  {
    title: 'A covert magnetic field deflects imagined heading',
    when: '2025–26',
    where: 'Shimojo Lab, Caltech · Fulbright',
    text: 'A new paradigm probing egocentric spatial orientation under geomagnetic manipulations (n = 46). A covert change in the surrounding magnetic field deflects imagined heading, the internally represented orientation of the body in space. First behavioural evidence of its kind.',
    href: '/work/magnetoreception/',
  },
  {
    title: 'The Portal Illusion',
    when: '2026',
    where: 'Shimojo Lab, Caltech · VSS Demo Night',
    text: "A novel visual illusion, found within the lab's work on interactivity-induced illusions and presented at the Vision Sciences Society Demo Night in May 2026.",
  },
  {
    title: 'Making a nonconscious magnetic signal felt',
    when: '2023–24',
    where: 'Shimojo Lab, Caltech · MSc thesis',
    text: "A wearable tactile device, hardware and control software, that vibrates on the body in closed loop with the wearer's orientation, and a pilot testing whether it can bring a nonconscious spatial magnetic signal into awareness. Null result.",
    href: '/work/magnetoreception/',
  },
  {
    title: 'What is ‘now’?',
    when: '2023',
    where: 'Leiden University',
    text: 'Five days of living with delayed hearing, and what it did to the binding of sight and sound.',
    href: '/work/delay/',
  },
];

export interface Position {
  role: string;
  org: string;
  when: string;
  points?: string[];
  note?: string;
}

export const research: Position[] = [
  {
    role: 'Visiting Researcher, Fulbright Scholar',
    org: 'California Institute of Technology · Cognitive & Perceptual Neuroscience Laboratory (Shimojo Lab), Pasadena, USA',
    when: 'Sept 2025 – Aug 2026',
    points: [
      'Designed, implemented, and ran a new paradigm probing egocentric spatial orientation under geomagnetic manipulations (n = 46), finding that a covert change in the surrounding magnetic field deflects imagined heading, i.e. the internally represented orientation of the body in space. First behavioural evidence of its kind; first-author manuscript in preparation.',
      "Discovered a novel visual illusion, the Portal Illusion, within the lab's work on interactivity-induced illusions; presented at the VSS Demo Night, May 2026.",
    ],
  },
  {
    role: 'Visiting Researcher',
    org: 'California Institute of Technology · Shimojo Lab, Pasadena, USA',
    when: 'Feb 2024 – June 2024',
    points: [
      "Built a wearable tactile stimulation device, hardware and control software, delivering vibrotactile feedback to the body surface in closed loop with participants' orientation.",
      'Piloted a sensory substitution experiment using it, testing whether tactile feedback can make a nonconscious spatial magnetic signal available to awareness (null result).',
      'Contributed theoretical interpretation and analysis strategy, on data collected by others, for a study showing an interaction between human magnetoreception and visual motion perception: identified confounds in the design, proposed analyses to mitigate them, and reviewed the manuscript (in preparation).',
    ],
  },
  {
    role: 'Research Assistant',
    org: 'Leiden University · Prof. dr. Bas Haring; research for his book on science communication',
    when: 'Sept 2023 – Sept 2024',
  },
];

export const education: Position[] = [
  {
    role: 'MSc Creative Intelligence & Technology, cum laude',
    org: 'Leiden University · programme at the time “Media Technology” · GPA 8.1, thesis 9.0',
    when: 'Feb 2022 – Sept 2024',
    note: 'Thesis at the Shimojo Lab, Caltech (Feb 2023 – Aug 2024): “Finding Our Way Back: Pilot Experiments on the Cross-Modal Plasticity of Magnetoreception”. Supervisors: Dr. Maarten H. Lamers, Prof. Shinsuke Shimojo.',
  },
  {
    role: 'BSc Computer Science',
    org: 'Vrije Universiteit Amsterdam · minor in Bioinformatics & Systems Biology · GPA 7.9, thesis 8.5',
    when: 'Aug 2018 – Aug 2021',
  },
];

export interface Publication {
  authors: string[];
  title: string;
  venue: string;
  year?: number;
  doi?: string;
  href?: string;
}

export const publications: Publication[] = [
  {
    authors: ['B. Keyser', 'D.-A. Wu', 'L. C. Krisst', 'I. H. Hilburn', 'S. Shimojo', 'J. L. Kirschvink'],
    title: 'Human imagined heading is deflected by a covert magnetic field manipulation',
    venue: 'Working title, in preparation.',
  },
  {
    authors: ['L. C. Krisst', 'M. Torres', 'B. Keyser', 'D.-A. Wu', 'I. H. Hilburn', 'S. Shimojo', 'J. L. Kirschvink'],
    title: 'Evidence for Integration of Geomagnetic and Visual Signals in the Human Geomagnetic Compass',
    venue: 'In preparation.',
  },
  {
    authors: ['C. G. Allaart', 'B. Keyser', 'H. Bal', 'A. van Halteren'],
    title: 'Vertical Split Learning: an exploration of predictive performance in medical and other use cases',
    venue: '2022 International Joint Conference on Neural Networks (IJCNN), Padua, Italy.',
    year: 2022,
    doi: '10.1109/IJCNN55064.2022.9891964',
    href: '/work/vertical-split-learning/',
  },
];

export const talks = [
  {
    title: '“In Search of the Human Magnetic Sense”',
    where: 'Public talk · Nacht van Ontdekkingen',
    when: 'Sept 2026',
  },
  {
    title: 'The Portal Illusion',
    where: 'Demo Night, Vision Sciences Society (VSS), Florida, USA · part of Action and attention: Illusion of interactivity',
    when: 'May 2026',
  },
  {
    title: '“Finding Our Way Back: Cross-Modal Plasticity of Magnetoreception”',
    where: 'Invited talk · Research Fundamentals, Leiden University',
    when: 'Oct 2024',
  },
  {
    title: '“What is ‘now’? Long-term effects of delayed auditory feedback on temporal binding”',
    where: 'Invited talk · Playful & Creative Science, Leiden University',
    when: 'Nov 2023',
  },
];

export const otherExperience: Position[] = [
  {
    role: 'Junior Developer',
    org: 'DIRECT Klantcontact, Arnhem',
    when: 'Jan 2025 – Sept 2025',
    note: "Led an overhaul of the company's software stack and pioneered its first AI-based solutions.",
  },
  {
    role: 'Creative Technologist',
    org: 'Superposition, Arnhem',
    when: 'Feb 2023 – June 2024',
    note: 'Programming, computational design, and generative art for an exhibition at the Media Majlis Museum, Qatar (Python, Blender).',
  },
];

export const grants = [
  { name: 'Fulbright Scholarship', year: 2025 },
  { name: 'LISF Grant', year: 2023 },
  { name: 'Hendrik Mullerfonds', year: 2023 },
  { name: 'Minerva Scholarship Fund', year: 2023 },
  { name: 'Trustee Funds', year: 2023 },
];

export const skills = [
  {
    label: 'Experimental methods',
    text: 'EOG recording and event-related potential analysis, galvanic skin response, classical conditioning, psychophysics (2AFC, staircases, signal detection), sensory substitution and delayed-feedback paradigms, custom stimulus hardware (Arduino)',
  },
  {
    label: 'Programming',
    text: 'Python, C, C++, C#, Java, JavaScript, Bash, PHP, MySQL, HTML5/CSS, Git',
  },
  {
    label: 'Analysis & tools',
    text: 'R, MATLAB, D3, p5.js, Processing, Blender, Unity, TouchDesigner',
  },
  {
    label: 'Languages',
    text: 'Dutch (native), English (fluent)',
  },
];
