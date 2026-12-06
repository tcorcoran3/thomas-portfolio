/*
  Single source of truth for projects.
  Edit this list to add, remove, or reorder projects — the Home carousel
  and the Work grid are both built from it.

  slug     -> page at projects/<slug>.html
  image    -> cover image path (relative to the site root)
  type     -> "school" or "personal" (used for the filter on the Work page)
  featured -> true to show in the Home page carousel
  position -> optional crop focus for the cover, e.g. 'center 30%' (which part of the photo stays in the frame)
  tone     -> 'dark' if the cover's top-left corner is dark (card number turns accent blue; otherwise black)
*/
window.PROJECTS = [
  {
    slug: 'longboard',
    title: 'Longboard Trucks',
    summary: 'Designed, cast, machined, and assembled a complete longboard (aluminum trucks, steel axles and kingpins, and a laminated birch deck) in 7 weeks for about $100 in parts.',
    tags: 'Mechanical Design · Machining',
    course: 'ME203 · Design and Manufacturing',
    type: 'school',
    image: 'images/longboard/cdb45b4f9dcbb50e44eaaa0869b96e78.jpg',
    featured: true
  },
  {
    slug: 'ping-pong-paddle',
    title: 'Ping Pong Paddles',
    summary: 'Designed and CNC-milled a contrasting pair of ping pong paddles with aluminum and brass handles joined by press-fit dowels of the opposite metal.',
    tags: 'CAD / CAM · CNC Machining',
    course: 'ME318 · Computer Aided Product Creation',
    type: 'school',
    image: 'images/paddle/3dc4af2aff6a21e975ec5bcda4fbccfd.jpg',
    tone: 'dark',
    featured: true
  },
  {
    slug: 'whistle',
    title: 'Piano Whistle',
    summary: 'A working whistle machined entirely from 6061 aluminum, shaped like a grand piano from La La Land, that only sounds when its magnetic lid is closed.',
    tags: 'Product Design · Prototyping',
    course: 'ME318 · Computer Aided Product Creation',
    type: 'school',
    image: 'images/whistle/fdbc8656fbace5c653c652d24bef5257.jpg',
    tone: 'dark',
    featured: false
  },
  {
    slug: 'gear-transmission',
    title: 'Maximum System Impulse',
    summary: 'A lightweight, motor-driven gear train and rack mechanism that maximizes the impulse a single small DC motor can apply to a hydraulic press platen.',
    tags: 'Gear Train Design · Mechanical Systems',
    course: 'ME204 · Advanced Mechanical Systems Design',
    type: 'school',
    image: 'images/impulse/local_finalSide.jpg',
    position: 'center 27%',
    featured: true
  },
  {
    slug: 'beam-design',
    title: 'Force Linearity',
    summary: 'A lightweight 3D-printed TPU beam structure designed through FBD analysis and FEA to give a linear 3.34 N/mm load–displacement response under a hydraulic press.',
    tags: 'FEA · Structural Testing',
    course: 'ME204 · Advanced Mechanical Systems Design',
    type: 'school',
    image: 'images/force-linearity/a176c90ae16b8b3086114f05195acef4.jpg',
    position: '10% center',
    featured: false
  },
  {
    slug: 'bike-turn-signal',
    title: 'Wireless Bicycle Turn Signal',
    summary: 'A custom 4-layer PCB turn signal for bicycles, designed in KiCAD, reflow-assembled, and programmed to show Bluetooth-controlled arrow patterns while logging GPS and accelerometer data.',
    tags: 'PCB Design · Embedded Systems',
    course: 'EE256 · Board Level Design',
    type: 'school',
    image: 'images/blinker/cover.jpg',
    featured: false
  },
  {
    slug: 'silver-pendant',
    title: 'Silver Pendant',
    summary: 'Designed, cast, and finished two silver pendants (a hibiscus flower and a monstera leaf) through every step of the lost-wax casting process.',
    tags: 'Vacuum Casting · Jewelry',
    course: 'ME248 · Silver Pendant Project',
    type: 'personal',
    image: 'images/pendant/6e7e623d686eadde4d262ab72e046554.jpg',
    position: 'center 53%',
    featured: true
  },
  {
    slug: 'ceramics',
    title: 'Ceramics',
    summary: 'Wheel-thrown bowls, plates, cups, and planters, made for fun.',
    tags: 'Wheel Throwing · Glazing',
    course: 'Personal Project',
    type: 'personal',
    image: 'images/ceramics/web/IMG_5399.jpg',
    position: 'center 50%',
    tone: 'dark'
  },
  {
    slug: 'robotic-arm',
    title: 'Robotic Arm',
    summary: "Led a seven-person team to design, build, and test a 3.0 kg robotic arm for a quadruped research robot, meeting 10 of the lab's 12 target specifications on a $4,000 budget.",
    tags: 'Robotics · Mechanical Design',
    course: 'Virginia Tech · Senior Design',
    type: 'school',
    image: 'images/robotic-arm/8a086d609179bf649069ebbd1cc06ae3.jpg',
    featured: false
  },
  {
    slug: 'me218a',
    title: 'ME218 Series Projects',
    summary: "Three team mechatronics projects across Stanford's Smart Product Design series: a bottle cleaner, an ACORN-launching robot, and an RF-controlled boat.",
    tags: 'Mechatronics · Smart Product Design',
    course: 'ME218 A / B / C · Smart Product Design',
    type: 'school',
    image: 'images/me218/water-vessel.jpg',
    position: 'center 30%',
    tone: 'dark'
  },
  {
    slug: 'rocket-lander-rl',
    title: 'Rocket Lander RL',
    summary: 'A PyGame rocket-landing simulator and 20-person user study comparing human, human-robot blended, and deep Q-learning control.',
    tags: 'Reinforcement Learning · Controls',
    course: 'Human-Robot Interaction',
    type: 'school',
    image: 'images/rocket/5bbfbe418af6950e07e425bf3598b2b8.jpg',
    position: 'center 75%',
    featured: false
  }
];
