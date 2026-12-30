import type { IconName } from '../icons/icons'

export type Category = 'Infrastructure' | 'Embedded' | 'Full-stack' | 'Backend' | 'Web'

export interface ProjectLink {
  label: string
  href: string
  kind: 'repo' | 'demo' | 'site'
}

export interface Project {
  slug: string
  name: string
  repoName?: string
  tagline: string
  description: string
  highlights: string[]
  stack: string[]
  category: Category
  icon: IconName
  period: string
  status?: 'In progress'
  /** The repository stays private: say so instead of "coming soon". */
  isPrivate?: boolean
  links: ProjectLink[]
  /** A live view of the project, shown in its window. */
  embed?: string
}

const gh = (repo: string): ProjectLink => ({
  label: 'Source',
  href: `https://github.com/Fckmads07/${repo}`,
  kind: 'repo',
})

/** Featured projects, in the order of the "Featured Projects" table on the GitHub profile. */
export const featuredProjects: Project[] = [
  {
    slug: 'home-lab',
    name: 'Home Lab',
    tagline: 'My own server at home, and the private dashboard I run it with.',
    description:
      'A Proxmox server that runs my virtual machines and containers, which I reach over a private Tailscale network. On it runs a web app I am building to watch over it: machine status, backups, containers and security alerts, on my phone too.',
    highlights: [
      'Private access only: over Tailscale, with passkey login',
      'Wazuh collects security events from the machines',
      'Automatic backups, and a restore test: the app came back healthy from its backup on an isolated VM',
      'Least privilege: the dashboard reads the server with a read-only account',
    ],
    stack: ['Proxmox', 'Linux', 'Docker', 'Tailscale', 'Wazuh', 'React', 'FastAPI', 'PostgreSQL'],
    category: 'Infrastructure',
    icon: 'server',
    period: 'Fall 2026',
    status: 'In progress',
    isPrivate: true,
    links: [],
  },
  {
    slug: 'radiosense',
    name: 'RadioSense',
    repoName: 'Esp-32-Radio',
    tagline: 'A smart music player on an ESP32 that adapts to the room.',
    description:
      'My final project for the Embedded Platform Programming course (420-314): a standalone music player written in MicroPython. It plays melodies stored in flash on a passive buzzer, pauses itself when nobody is in the room, and turns the volume down when the lights go off.',
    highlights: [
      'RTTTL melodies played as non-blocking PWM notes, with buttons and a volume knob',
      'PIR presence sensor: standby after 10 s with nobody around, resume on return',
      'Photoresistor night mode with hysteresis; title and volume on an I2C OLED or 16x2 LCD',
      'Ten tracks, from public-domain classics to tunes composed for the project; one test script per module, run on the board',
    ],
    stack: ['MicroPython', 'ESP32', 'PWM', 'ADC', 'I2C'],
    category: 'Embedded',
    icon: 'cpu',
    period: 'Fall 2026',
    links: [gh('Esp-32-Radio')],
  },
  {
    slug: 'cryptotrack',
    name: 'CryptoTrack',
    repoName: 'CryptoTrack',
    tagline: 'Browse, search and favorite cryptocurrencies — powered by my own API.',
    description:
      'A React + Vite single-page app backed by a REST API I built myself with FastAPI. The API serves a dataset of 30 cryptocurrencies, and the front end lets you search them, open a detail page and keep a list of favorites.',
    highlights: [
      'Custom FastAPI REST API with auto-generated docs',
      'Search, detail pages and favorites shared through React Context',
      'Front end deployed on Vercel',
    ],
    stack: ['React', 'Vite', 'Python', 'FastAPI'],
    category: 'Full-stack',
    icon: 'layers',
    period: 'Spring 2026',
    links: [
      gh('CryptoTrack'),
      { label: 'Live demo', href: 'https://crypto-track-ljis.vercel.app', kind: 'demo' },
    ],
  },
  {
    slug: 'timer',
    name: 'Timer',
    repoName: 'Timer',
    tagline: 'Clock, stopwatch, countdown and Pomodoro in vanilla JavaScript.',
    description:
      'A time-keeping web app with no framework and no build step. It packs an analog and digital clock with world clocks, a lap stopwatch, a countdown timer with alarms, and a Pomodoro mode. In each tab, 17,000 points of light take the shape of a 3D instrument that shows the real time.',
    highlights: [
      'World clocks with day/night and time differences',
      'Web Audio chime, snooze and desktop notifications',
      'WebGL instruments written by hand: a tilted clock, a coil, an hourglass and a Pomodoro core',
    ],
    stack: ['JavaScript', 'WebGL', 'CSS'],
    category: 'Web',
    icon: 'clock',
    period: 'Winter 2026',
    links: [
      gh('Timer'),
      { label: 'Live demo', href: 'https://fckmads07.github.io/Timer/', kind: 'demo' },
    ],
  },
  {
    slug: 'explore-le-monde',
    name: 'Explore le Monde',
    repoName: 'Exploration-monde',
    tagline: 'A glass globe to visit every country under its real sky.',
    description:
      'A React app in French about 247 countries and territories. The page takes the sky of the country you look at, worked out from where the Sun is right now, and its name shows through the glass of the globe.',
    highlights: [
      'Three.js glass globe, with country shapes computed ahead of time so it opens fast',
      '808 places with photos, live weather and local time from open data',
      'A passport where every country has its own stamp',
    ],
    stack: ['React', 'TypeScript', 'Three.js', 'Vite'],
    category: 'Web',
    icon: 'globe',
    period: 'Winter 2026',
    links: [
      gh('Exploration-monde'),
      { label: 'Live demo', href: 'https://fckmads07.github.io/Exploration-monde/', kind: 'demo' },
    ],
    embed: 'https://fckmads07.github.io/Exploration-monde/?integre',
  },
  {
    slug: 'age-calculator',
    name: 'Age Calculator',
    repoName: 'Age_calculator',
    tagline: 'Your age, drawn as trips around the Sun.',
    description:
      'Enter your birth date and a 3D spiral grows around the Sun: one orbit for each year, one colour for each decade. It also gives the exact months and days, and the days left until your next birthday.',
    highlights: [
      '3D projection written by hand on a 2D canvas',
      'Date logic checked on thousands of dates, February 29 births included',
    ],
    stack: ['JavaScript', 'Canvas', 'CSS'],
    category: 'Web',
    icon: 'sparkles',
    period: 'Winter 2026',
    links: [
      gh('Age_calculator'),
      { label: 'Live demo', href: 'https://fckmads07.github.io/Age_calculator/', kind: 'demo' },
    ],
  },
  {
    slug: 'rpg-rest-api',
    name: 'RPG REST API',
    tagline: 'A turn-based RPG game engine exposed as a REST API.',
    description:
      'A game engine for a turn-based RPG written in Java, where characters, fights and turns are driven through REST endpoints. It is my playground for backend design: modelling a domain, structuring an API and keeping game logic clean.',
    highlights: [
      'Turn-based combat logic in Java',
      'Game state exposed through REST endpoints',
      'Focus on clean backend architecture',
    ],
    stack: ['Java', 'REST'],
    category: 'Backend',
    icon: 'server',
    period: 'Fall 2026',
    status: 'In progress',
    links: [],
  },
  {
    slug: 'embedded-labs',
    name: 'Programmation de plateforme',
    repoName: 'Programmation-De-Plateforme',
    tagline: 'Embedded programming labs on the ESP32.',
    description:
      'My labs and assignments for the Embedded Platform Programming course (420-314) at Cégep Marie-Victorin: controlling LEDs, buttons, sensors and displays from MicroPython on an ESP32.',
    highlights: [
      'Digital input and output with GPIO',
      'Analog output with PWM and analog input with the ADC',
      'Talking to peripherals over I2C',
    ],
    stack: ['MicroPython', 'ESP32', 'GPIO', 'PWM', 'ADC'],
    category: 'Embedded',
    icon: 'wrench',
    period: 'Fall 2026',
    links: [
      gh('Programmation-De-Plateforme'),
      { label: 'Course site', href: 'https://cegepmv.github.io/420-314/', kind: 'site' },
    ],
  },
  {
    slug: 'meme-generator',
    name: 'Meme Generator',
    repoName: 'Meme_generator',
    tagline: 'Random meme templates with your own captions.',
    description:
      'A React + Vite app that fetches meme templates from the Imgflip API and lets you write your own top and bottom captions on a random image.',
    highlights: [
      'Data fetching with useEffect and the Fetch API',
      'Controlled inputs for live captions',
      'Component-based layout: header, generator, footer',
    ],
    stack: ['React', 'Vite', 'Imgflip API'],
    category: 'Web',
    icon: 'sparkles',
    period: 'Spring 2026',
    links: [gh('Meme_generator')],
  },
]

/**
 * Smaller public projects. They have no card of their own: these names and taglines
 * replace the GitHub ones in the "every public repository" list.
 */
export const otherProjects: Pick<Project, 'repoName' | 'name' | 'tagline'>[] = [
  { repoName: 'Login-Form', name: 'Login Form', tagline: 'A clean login form UI built with HTML and CSS.' },
  { repoName: 'claude-skills', name: 'claude-skills', tagline: 'My Claude Code setup in one repo: plugins, skills and one-command install scripts.' },
]

export interface Course {
  code: string
  title: string
  text: string
  icon: IconName
  hue: string
  highlights?: string[]
}

/** Network and security coursework: the work closest to what I want to do. Private repos. */
export const netsecLabs: Course[] = [
  {
    code: '420-312',
    title: 'Network Design',
    text: 'Designing and configuring small networks end to end, from the models to the router configs.',
    icon: 'router',
    hue: 'cyan',
    highlights: [
      'OSI and TCP/IP models',
      'Linux networking with ip, nmcli and Netplan',
      'VLSM subnetting and addressing plans',
      'Static routing and NAT in Cisco Packet Tracer',
    ],
  },
  {
    code: '420-313',
    title: 'Security Incident Investigation',
    text: 'Investigating an attack on a compromised PHP/MariaDB customer portal, working only from its logs.',
    icon: 'radar',
    hue: 'green',
    highlights: [
      'Web server and application logs',
      'Security and DNS logs',
      'Following an attacker through the evidence',
    ],
  },
]

/** Other coursework that lives in private repositories (no public links). */
export const coursework: Course[] = [
  {
    code: 'DS&A',
    title: 'Data Structures & Algorithms',
    text: 'Linked lists, stacks, queues, hashing, trees, graphs and sorting in Java, Python and C.',
    icon: 'code',
    hue: 'mauve',
  },
  {
    code: 'OOP',
    title: 'Banking System in Java',
    text: 'Console app with customers and checking, savings, student and business accounts: deposits, withdrawals and transfers.',
    icon: 'briefcase',
    hue: 'peach',
  },
]

export const categories: ('All' | Category)[] = ['All', 'Infrastructure', 'Embedded', 'Full-stack', 'Backend', 'Web']

/** Palette slot for each category's label and dot. */
export const categoryHue: Record<Category, string> = {
  Infrastructure: 'cyan',
  Embedded: 'green',
  'Full-stack': 'mauve',
  Backend: 'yellow',
  Web: 'blue',
}
