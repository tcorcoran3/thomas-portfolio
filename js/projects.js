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
    tags: 'Mechanical Design · Machining',
    course: 'ME203 · Design and Manufacturing',
    type: 'school',
    image: 'images/longboard/cdb45b4f9dcbb50e44eaaa0869b96e78.jpg',
    featured: true
  },
  {
    slug: 'ping-pong-paddle',
    title: 'Ping Pong Paddles',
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
    tags: 'FEA · Structural Testing',
    course: 'ME204 · Advanced Mechanical Systems Design',
    type: 'school',
    image: 'images/force-linearity/fc49a3eac56e8d7615beca77bcd03129.jpg',
    tone: 'dark',
    position: 'center 66%',
    featured: false
  },
  {
    slug: 'bike-turn-signal',
    title: 'Wireless Bicycle Turn Signal',
    tags: 'PCB Design · Embedded Systems',
    course: 'EE256 · Board Level Design',
    type: 'school',
    image: 'images/blinker/cover.jpg',
    featured: false
  },
  {
    slug: 'silver-pendant',
    title: 'Silver Pendant',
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
    tags: 'Robotics · Mechanical Design',
    course: 'Virginia Tech · Senior Design',
    type: 'school',
    image: 'images/robotic-arm/8a086d609179bf649069ebbd1cc06ae3.jpg',
    featured: false
  },
  {
    slug: 'me218a',
    title: 'ME218 Series Projects',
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
    tags: 'Reinforcement Learning · Controls',
    course: 'Human-Robot Interaction',
    type: 'school',
    image: 'images/rocket/5bbfbe418af6950e07e425bf3598b2b8.jpg',
    position: 'center 75%',
    featured: false
  }
];
