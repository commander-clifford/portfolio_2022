// Review-ready public copy based on the current career source of truth.
// Keep private evidence notes, strategy, and unverified metrics out of this module.
export const homeCopy = {
  eyebrow: 'Design Technologist',
  title: 'I turn design ideas into working interfaces.',
  introduction: 'I’m Clifford Nelson. I bridge design and engineering through high-fidelity prototypes, reusable components, and tools that help teams test ideas and carry design intent into working code. My work spans web, mobile, and TV.',
  workLink: 'Explore my work',
  resumeLink: 'View résumé',
};

export const aboutCopy = {
  eyebrow: 'About',
  title: 'I use code as a design medium.',
  introduction: 'I use it to explore an idea and refine how it looks, moves, and works.',
  paragraphs: [
    'At Netflix, I built research prototypes across TV, web, and mobile, and worked with designers to translate Figma components into React. At Warner Bros. Discovery, I created browser utilities for environment navigation and content review, alongside refinements to CMS interfaces.',
    'My work at Google, Uber, and Intuit includes creative prototypes, content tools, and collaboration across design, research, and engineering. My earlier Navy service and shipboard broadcast systems work shaped how I think about complex systems and teamwork.',
    'I’m especially interested in design systems: reusable components, clear interaction patterns, and tools that help teams carry design intent into working software.',
  ],
};

export const selectedWorkCopy = 'These projects show how I move from a practical problem to a usable interface, with careful attention to the workflow behind it.';

export const contactCopy = {
  heading: 'Let’s build something useful.',
  sentence: 'I’m interested in opportunities at the intersection of design, motion, and front-end engineering. Let’s talk about the work you’re building.',
};

export const featuredWork = [
  {
    slug:'wbd-max',
    title:'WBD / Max',
    subtitle:'Design engineering for streaming growth.',
    summary:'My Full Stack Design work at Warner Bros. Discovery covered digital growth marketing, reusable front-end components, CMS workflows and web accessibility. I helped turn stakeholder and design requirements into implementation details that could be shared across a team.',
    role:'Full Stack Design · Warner Bros. Discovery. My documented role included JavaScript component customization, accessibility guidance, developer mentorship and CMS interface refinement.',
    label:'Professional design engineering',
    sections:[
      {heading:'The opportunity',body:'Digital marketing surfaces must communicate complex product and brand experiences with clarity. Reusable components, careful implementation and consistent interaction patterns help make design intent practical across an evolving set of pages.'},
      {heading:'My contribution',body:'I customized existing JavaScript components for SEO and stakeholder requirements, guided teams on applying WCAG accessibility guidelines, mentored developers and shared front-end practices, and supported CMS content entry and interface refinements.'},
      {heading:'Design to code',body:'I approach component work by separating content, behavior, presentation and reusable design decisions, then checking how the implementation behaves with real requirements. The independent Media Card lab on this portfolio demonstrates that approach; it is not a reconstruction of an internal WBD component.'},
    ],
  },

  {
    slug: 'uber-eats-pics',
    title: 'Uber Eats image tool',
    subtitle: 'One photo. Multiple branded formats.',
    summary: 'I designed and engineered a browser tool that let Uber Eats restaurants turn one food photo into branded social images. Restaurants could adjust the framing and download their images; producers could configure campaign themes in Contentful. I owned the UI/UX and tool workflow, and implemented a visual designer’s styling mockup.',
    role: 'I owned the overall tool and workflow design, UI/UX, engineering, and Contentful configuration. A visual designer supplied a styling mockup that I implemented in code.',
    label: 'Professional tool',
    sections: [
      {
        heading: 'The problem',
        body: 'Restaurants had food photos but often needed a designer to turn them into branded social content. I built a browser tool that put image preparation in their hands and let producers configure campaign versions.',
      },
      {
        heading: 'Design decisions',
        body: 'One upload generated multiple social formats with crops and branding arranged for each output. Users could adjust framing and graphic colors, then export PNG or JPEG files individually or as a ZIP. Producers used Contentful to create themed versions with the same image workflow.',
      },
      {
        heading: 'Outcome',
        body: 'The tool went live for restaurants and Uber Eats producers. After my initial contract, I provided part-time support for a few months, then trained the incoming developer and handed over the tool.',
      },
    ],
  },
  {
    slug: 'intuit-turbotax',
    title: 'TurboTax navigation and motion',
    subtitle: 'Balancing usability, discoverability, and design intent.',
    summary: 'At Intuit, I helped resolve a homepage navigation conflict between user experience and SEO. I engineered a hybrid hover/click interaction and collaborated with a designer on a workflow for publishing web animations as reusable assets.',
    role: 'I worked on a cross-functional Scrum team, took the navigation interaction through iterations and QA, and worked directly with a designer on the animation workflow.',
    label: 'Professional engineering',
    sections: [
      { heading: 'The problem', body: 'User research led the design team to simplify a complex menu. The initial click-to-open solution created SEO concerns, and a literal hover implementation failed QA because the menu flashed as the cursor moved.' },
      { heading: 'The interaction', body: 'I developed a hybrid behavior that supported hovering, clicking, and moving between trigger and navigation. A CSS morph changed the hamburger to a close icon. I worked through desktop and mobile behavior and iterated with QA and stakeholders.' },
      { heading: 'The workflow', body: 'Repeatedly hand-coding homepage animations became difficult to maintain as designs changed. I paired with a designer to create a workflow where they could author animations in a visual interface and publish assets to our development repository.' },
      { heading: 'What I learned', body: 'Treat design intent, ease of use, engineering behavior, and business requirements as parts of the same problem. I do not have independently verified conversion or SEO-lift figures for this work.' },
    ],
  },
  {
    slug: 'write-click',
    title: 'Write Click',
    subtitle: 'Page content, ready for review.',
    summary: 'I designed and built a browser tool that brings page titles, descriptions, and social sharing metadata into one report, followed by images with their alt text. It grew from an image-review tool I started while at WBD, giving writers a way to check this content without searching through page code.',
    role: 'I began an image-focused inspector while at WBD, then expanded the idea into broader content review for writers.',
    label: 'Published Chrome extension',
    externalUrl: 'https://writeclick.clifford.codes/',
    externalLabel: 'Visit Write Click',
    sections: [
      {
        heading: 'The problem',
        body: 'Writers reviewed alt text by finding an image on a preview page, opening developer tools, and searching its markup. They repeated that process for each image, including images inside large carousels.',
      },
      {
        heading: 'Design and engineering',
        body: 'I started with image and alt-text review, then expanded the tool as I recognized the need to review page and social-sharing metadata too. A scan produces one report with page titles, descriptions, social-sharing metadata, and images with their alt text.',
      },
      {
        heading: 'A difficult edge case',
        body: 'Some images had not loaded yet. I made the scan move through pages and carousels to reveal them before collecting the report.',
      },
      {
        heading: 'Early response',
        body: 'I shared a couple of early copies with colleagues, and a couple of recipients were enthusiastic about using them.',
      },
    ],
  },
  {
    slug: 'laaw-life',
    title: 'LAAW.life',
    subtitle: 'A clearer view of the food-truck schedule.',
    summary: 'I put the brewery’s existing food-truck calendar on one easy-to-reach page. Employees told me they used that original version to check the schedule. I later added a readable Today card and remembered location preference, combining my own coding with substantial AI assistance while directing and refining the implementation.',
    role: 'I built the original page. For the recent update, I made the product and design decisions and directed an AI-assisted implementation.',
    label: 'Independent project · 2022',
    externalUrl: 'https://laaw.life',
    sections: [
      {
        heading: 'The original page',
        body: 'Finding the food-truck schedule meant navigating through the brewery’s website. I made a simple page that embedded its existing calendar. The page stayed unchanged for years, and brewery employees told me they used it to check the schedule.',
      },
      {
        heading: 'A recent update',
        body: 'The embedded calendar was hard to read on a phone, and I could not change its styling. I added a Today card so visitors could see the day’s schedule at a glance. The site also remembers a visitor’s location preference, so they do not have to scroll past other locations’ calendars.',
      },
      {
        heading: 'How I worked',
        body: 'I combined my own coding with substantial AI help for the recent update. I made the product and design decisions, directed the implementation, and refined it through back-and-forth about design intent.',
      },
    ],
  },
];

// Public, currently accessible independent products. AI-assisted implementations
// are identified without implying a team size, revenue or adoption.
const independentWork = [
  {slug:'encore',title:'Encore',subtitle:'Find tonight’s karaoke.',summary:'A local karaoke venue directory with a map, day-of-week discovery and venue detail pages. The current release makes a recurring local planning task easier to scan.',label:'Independent product',role:'Product direction, visual design and AI-assisted front-end implementation.',externalUrl:'https://encore.clifford.codes/',externalLabel:'Explore Encore',sections:[{heading:'The question',body:'Where can I sing tonight? Rather than make people decode a list of venue websites, Encore organizes useful venue details and schedules into a single destination.'},{heading:'Interaction design',body:'The vinyl-inspired identity and map-first discovery help visitors explore a familiar neighborhood or find a new spot.'}]},
  {slug:'kid-translated',title:'Kid, Translated.',subtitle:'A field guide for parents.',summary:'A visual glossary and family-oriented brand that approaches generational slang with humor. The public site supports the editorial project and its illustrated episodes.',label:'Independent product',role:'Created the concept and directed the brand, editorial design and AI-assisted implementation.',externalUrl:'https://kidtranslated.clifford.codes/',externalLabel:'Visit the field guide',sections:[{heading:'The concept',body:'Give parents and kids a shared vocabulary through playful examples and a deliberately self-deprecating parent character.'},{heading:'The system',body:'A torn-paper visual language, repeatable characters and bite-sized entries connect the website to the illustrated series.'}]},
  {slug:'blairstone-games',title:'Blairstone Games',subtitle:'Playful logic, clear feedback.',summary:'A collection of browser-based logic and pattern playtests, including Lights Out and Sequret Tiles. Each explores a different way to make a rule understandable through interaction.',label:'Independent games',role:'Original game concepts and product direction, evolving older code and directing AI-assisted implementation.',externalUrl:'https://commander-clifford.github.io/blairstone-studio-games/',externalLabel:'Try the games',sections:[{heading:'The mechanics',body:'Lights Out uses a grid of interdependent states. Sequret Tiles asks players to discover patterns and reason through the next value.'},{heading:'The design goal',body:'Make each rule visible through play, responsive feedback and a clear progression from simple to more challenging ideas.'}]},
];

const archive = [
  ['netflix-bundles','Netflix Bundles Upsell','Research prototype','A React research prototype exploring TV sign-up, plan and upgrade flows.','https://github.com/commander-clifford/bundles-upsell','Professional prototypes'],
  ['doodle-space','Google DoodleX / Doodle Space','Interaction exploration','An exploration of how Doodles might extend across search and other familiar Google interface contexts. Artwork belongs to its original creators.','https://github.com/commander-clifford/doodlex','Professional prototypes'],
  ['google-says','Google Says','Game prototype','A sequence and replay interaction exploration, not a claim of a released Google feature.','https://github.com/commander-clifford/doodle-google-says','Professional prototypes'],
  ['uber-slider','Uber slider exercise','Implementation study','A responsive React slider implementation exercise exploring touch and keyboard interaction.','https://github.com/commander-clifford/uber_slider_test','Interaction studies'],
  ['editorial-nav','Editorial navigation','Web interaction','A focused archive of navigation experiments.','https://github.com/commander-clifford/editorial-nav','Interaction studies'],
  ['music-browser','Music browser','Implementation study','A responsive interface implementation exercise using CSS and JavaScript.','https://github.com/commander-clifford/music_browser','Interaction studies'],
  ['animation-demo','Animation demo','Motion exploration','A small archive of animation and interaction experiments.','https://github.com/commander-clifford/animation-demo','Interaction studies'],
  ['devices-css','Devices.css','Interface experiment','CSS device-frame and interface presentation experiments.','https://github.com/commander-clifford/devices.css','Interaction studies'],
  ['minimal-devices','Minimal devices','Interface experiment','A minimal approach to representing devices in the browser.','https://github.com/commander-clifford/minimal-devices','Interaction studies'],
  ['clifford-says','Clifford Says','Browser game','A personal sequence-memory game with visual and interactive feedback.','https://github.com/commander-clifford/clifford-says','Games and experiments'],
  ['lights-out','Lights Out','Browser game','A neighboring-light toggling puzzle and an early interactive web experiment.','https://github.com/commander-clifford/lights_out','Games and experiments'],
  ['physics-bmx','BMX physics','Browser game','A browser-based physics experiment about bicycle movement.','https://laaw.life/games/bmx/','Games and experiments'],
  ['physics-tds','Four by Four','Browser game','A browser-based vehicle physics experiment.','https://laaw.life/games/tds/','Games and experiments'],
  ['physics-zigzag','Zig-Zag','Browser game','A playful browser experiment guiding an object through a physics-based course.','https://laaw.life/games/zig-zag/','Games and experiments'],
  ['a11y-tenkeys','a11y tenkeys','Accessibility hardware exploration','A programmable switch-input prototype exploring alternate ways to operate a keyboard.','https://github.com/commander-clifford/a11y-tenkeys','Physical computing'],
  ['vtc-remote','VTC Remote','Physical computing','A video-conference control-pad project.','https://github.com/commander-clifford/vtc-remote','Physical computing'],
  ['para-kees','Para-kees','Physical computing','An Arduino macro-pad experiment.','https://github.com/commander-clifford/para-kees','Physical computing'],
  ['portfolio-evolution','Portfolio evolution','Independent web project','A continuing portfolio project exploring motion, visual systems and reusable front-end components.','https://github.com/commander-clifford/portfolio_2022','Interaction studies'],
].map(([slug,title,label,summary,externalUrl,category])=>({slug,title,label,summary,externalUrl,category,subtitle:label,role:slug==='netflix-bundles'?'Design Prototyper at Netflix. My Netflix research prototyping included collaborations with Derek Collins; the specific division of responsibilities on this artifact is not asserted here.':'Selected project archive. Further case-study details and credits can be developed from the original artifacts.',externalLabel:'Explore original project',sections:[{heading:'Project overview',body:summary},...(slug==='netflix-bundles'?[{heading:'Collaboration',body:'My Netflix prototyping work involved collaboration with Derek Collins. Across those engagements I built and explored high-fidelity TV, web and mobile experiences, with particular attention to interaction and research.'}]:[])]}));

export const highlightedWork = [...featuredWork, ...independentWork];
export const allWork = [...highlightedWork.map(work=>({...work,category:independentWork.includes(work)?'Independent products':'Featured professional work'})),...archive];

export const publicProfileLinks = {
  linkedin: 'https://www.linkedin.com/in/clifford-nelson-bba47459/',
};
