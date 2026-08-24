const en = {
  seo: {
    title: 'Juanita Escobar | Web Developer & Digital Products',
    description: 'I design and develop custom websites and digital products for businesses that need to communicate, sell and work better.',
    ogTitle: 'Juanita Escobar | Web Developer & Digital Products',
    ogDescription: 'I design and develop custom websites and digital products for businesses that need to communicate, sell and work better.',
    ogLocale: 'en_US',
  },
  nav: {
    availability: 'AVAILABLE FOR PROJECTS', projects: 'WORK', services: 'SERVICES', about: 'ABOUT', talk: "LET'S TALK",
    desktopLabel: 'Main navigation', mobileLabel: 'Mobile navigation', open: 'Open navigation menu', close: 'Close navigation menu',
    language: 'LANGUAGE', spanish: 'SPANISH', english: 'ENGLISH', brandAlt: 'Juanita Escobar — Web Developer',
  },
  system: { currentMode: 'CURRENT MODE', modes: { THINKING: 'THINKING', DESIGNING: 'DESIGNING', BUILDING: 'BUILDING', SHIPPING: 'SHIPPING' } },
  hero: {
    kicker: 'WEB DEVELOPMENT / DIGITAL PRODUCTS — COLOMBIA', title: ['DIGITAL', 'SOLUTIONS', 'BUILT TO WORK.'],
    copy: 'I design and develop websites and digital products for businesses that need to communicate, sell and work better.',
    projects: 'VIEW PROJECTS', projectCta: 'TELL ME ABOUT YOUR PROJECT ↗', techLabel: 'TECH / CAPABILITIES', techItems: 'React · CSS · Node.js · PostgreSQL',
    signalsLabel: 'Product signals from selected projects',
    cards: [
      { case: 'CASE_01 / RENTAINER', status: 'LIVE', metric: '20+', label: 'CONFIGURATIONS', chips: ['CATALOG','QUOTING','CONVERSION'], bullets: ['Unified backend','Modular catalog','Centralized sales flow','Configurable solutions'], footer: '1 CENTRAL SYSTEM' },
      { case: 'CASE_02 / G&V', status: 'LIVE', metric: '1st', label: 'OWNED WEBSITE', chips: ['METHODOLOGY','TEAM','TRUST'], bullets: ['Own domain','Technical optimization','Responsive design','Trackable inquiries'], footer: 'LEGAL DIGITAL PRESENCE' },
      { case: 'CASE_03 / TEPPACK', status: 'IN REVIEW', metric: 'B2B', label: 'SYSTEM', chips: ['TECHNICAL CATALOG','EVALUATION','CONVERSION'], bullets: ['Industrial communication','Packaging lines','Technical inquiries','Solution-based navigation'], footer: 'TECHNICAL CORPORATE WEBSITE' },
      { case: 'CASE_04 / CRIADOR', status: 'IN DEVELOPMENT', metric: '4', label: 'CORE MODULES', chips: ['PEDIGREE','HEALTH','OPERATIONS'], bullets: ['Central dashboard','Reports','Individual horse tracking','Management system'], footer: '1 CENTRAL SYSTEM' },
    ],
    dividerLabel: 'Transition to selected work', divider: ['WEB SYSTEMS','DIGITAL PRODUCTS','COMMERCE SYSTEM','TRUST INFRASTRUCTURE','INDUSTRIAL SYSTEM','OPERATIONS SYSTEM'],
  },
  projects: {
    eyebrow: 'SELECTED WORK', title: ['PROJECTS','IN CONTEXT'], system: 'PROJECT SYSTEM / 04 CASES', intro: '4 digital systems. Design and development aligned with real business contexts.',
    inspectorLabel: 'Active project metadata', activeDetail: 'ACTIVE CASE / DETAILS', fields: { case: 'CASE', type: 'TYPE', status: 'STATUS', focus: 'FOCUS', role: 'ROLE', stack: 'TECHNOLOGIES' },
    listLabel: 'Project list', open: 'OPEN CASE →', close: 'CLOSE CASE ↑', archived: 'ARCHIVED', opened: 'OPEN', imageAlt: 'Main view of',
    items: [
      { id:'rentainer',number:'01',file:'CASE_01.RENTAINER',category:'COMMERCIAL WEBSITE',name:'Rentainer',summary:'A modular catalog built for exploration and quoting.',description:'A web catalog designed to present modular solutions clearly and guide customers from exploration to quoting.',tags:['COMMERCIAL WEBSITE','CATALOG','CONVERSION'],cta:'VISIT WEBSITE',externalLabel:'Visit Rentainer website',rowStatus:'OPEN',projectStatus:'LIVE',focus:'CATALOG / CONVERSION',role:'DESIGN + DEVELOPMENT',stack:'HTML / CSS / JAVASCRIPT'},
      { id:'gv',number:'02',file:'CASE_02.GV',category:'CORPORATE WEBSITE',name:'G&V',title:'Legal Consultants',summary:'A clear digital presence for a specialized legal firm.',description:'G&V’s first owned website, designed and developed from scratch to take the firm from social media to a professional and trustworthy digital ecosystem.',tags:['DIGITAL PRESENCE','RESPONSIVE','TRUST'],cta:'VISIT WEBSITE',externalLabel:'Visit G&V Consultores Jurídicos website',rowStatus:'OPEN',projectStatus:'LIVE',focus:'DIGITAL PRESENCE / TRUST',role:'DESIGN + DEVELOPMENT',stack:'HTML / CSS / JAVASCRIPT / PHP'},
      { id:'teppack',number:'03',file:'CASE_03.TEPPACK',category:'CORPORATE WEBSITE',name:'TEPPACK',summary:'Technical B2B communication for industrial packaging.',description:'A B2B corporate website designed to present industrial packaging solutions through clear, technical and customer-focused communication.',tags:['B2B','INDUSTRIAL PACKAGING','TECHNICAL COMMUNICATION'],cta:'VIEW PROJECT',rowStatus:'IN REVIEW',projectStatus:'IN REVIEW',focus:'B2B / TECHNICAL COMMUNICATION',role:'DESIGN + DEVELOPMENT',stack:'HTML / CSS / JAVASCRIPT / PHP'},
      { id:'criador',number:'04',file:'CASE_04.CRIADOR',category:'DIGITAL PRODUCT',name:'Criador',summary:'Operations, health and pedigree management in one system.',description:'Operations, health, breeding and pedigree connected in one system for managing the breeding program.',tags:['OPERATIONS','BREEDING','PEDIGREE'],cta:'VIEW PRODUCT',rowStatus:'IN DEVELOPMENT',projectStatus:'IN DEVELOPMENT',focus:'OPERATIONS / BREEDING',role:'PRODUCT DESIGN + DEVELOPMENT',stack:'REACT / NODE.JS'},
    ],
  },
  services: {
    map: 'SERVICE MAP / 06 NODES', eyebrow: '02 / SERVICES', label: 'SERVICE SYSTEM', status: 'ACTIVE', title: ['WHAT CAN','WE','BUILD?'], subcopy: ['DIGITAL SOLUTIONS DESIGNED','TO CONNECT, CONVERT','AND SCALE.'],
    items: [
      {case:'01 / WEB',title:'PROFESSIONAL WEBSITES',copy:'A clear, modern and credible digital presence.',benefit:'Build credibility and present your business at its best.',chips:['BRAND','CLARITY','TRUST']},
      {case:'02 / LANDING',title:'LANDING PAGES',copy:'Pages built around one clear action and measurable conversion.',benefit:'More leads and more effective campaigns.',chips:['CONVERSION','ADS','COPY']},
      {case:'03 / COMMERCE',title:'E-COMMERCE',copy:'Fast, clear online stores built to sell.',benefit:'A smoother buying experience and more sales.',chips:['SHOP','CHECKOUT','CATALOG']},
      {case:'04 / REDESIGN',title:'WEBSITE REDESIGN',copy:'A visual and strategic rethink of an existing website.',benefit:'Modernize your brand and improve performance.',chips:['UX','REFRESH','IMPROVEMENT']},
      {case:'05 / PRODUCT',title:'CUSTOM DEVELOPMENT',copy:'Solutions built around your actual processes and business needs.',benefit:'A system that adapts to your business.',chips:['CUSTOM','SYSTEM','SCALE']},
      {case:'06 / SUPPORT',title:'ONGOING SUPPORT',copy:'Ongoing support, updates and improvements.',benefit:'Keep your digital product healthy, optimized and evolving.',chips:['SUPPORT','UPDATES','CONTINUITY']},
    ],
    focus:'FOCUS', focusItems:'STRATEGY · DESIGN · DEVELOPMENT · SUPPORT', ready:'READY', cta:['READY TO BUILD','YOUR NEXT PROJECT'],
  },
  process: { eyebrow:'03 / PROCESS', title:["I DON'T START WITH PIXELS.",'I START WITH THE PROBLEM.'], aria:'Work process', steps:[['UNDERSTAND','business + users'],['STRUCTURE','content + experience'],['DESIGN','clarity + interaction'],['BUILD','code + performance'],['LAUNCH','& EVOLVE']] },
  about: { eyebrow:'05 / ABOUT', title:['I DESIGN, DEVELOP','AND BUILD','DIGITAL SOLUTIONS.'], copy:'I build custom websites and digital products, combining design, structure and code to solve real business needs.', capabilities:[['FRONTEND','Clear, responsive interfaces focused on the user experience.'],['DIGITAL PRODUCTS','Flows and systems designed around real-world processes.'],['DEVELOPMENT','Implementation, integrations and continuous evolution.']], closing:'DESIGN + CODE +', closingAccent:'REAL BUSINESS.', closingCopy:'I build useful, clear solutions designed to work in real-world contexts.', photoAlt:'Juanita Escobar, web designer and developer', micro:'SYSTEMS THINKING', microCopy:'Background in Biology', microStrong:['APPLIED TO','DIGITAL PRODUCTS'] },
  stack: { eyebrow:'06 / TECHNOLOGIES', title:'TECHNOLOGIES I BUILD WITH', copy:'Tools I use to design, develop and launch digital products.', aria:'Development technologies', technologies:['FIGMA','REACT','JAVASCRIPT','NODE.JS','PHP','PYTHON','POSTGRESQL','SUPABASE','GIT','DOCKER'] },
  contact: { eyebrow:'07 / CONTACT', meta:'DIRECT CONTACT · COLOMBIA', title:'HAVE AN IDEA?', action:"LET'S BUILD IT.", copy:"Tell me what you need. We'll start a direct conversation on WhatsApp and explore how to turn it into a", copyStrong:'clear, useful digital solution built to grow.', channelsAria:'Contact channels', linkedin:'LINKEDIN', linkedinAria:"Open Juanita Escobar's LinkedIn", github:'GITHUB', githubAria:"Open Juanita Escobar's GitHub", email:'EMAIL', emailAria:'Email Juanita Escobar', unconfigured:'NOT CONFIGURED', whatsapp:"LET'S TALK", whatsappAria:'Contact Juanita Escobar on WhatsApp', direct:'Direct conversation', available:'AVAILABLE', talk:"LET'S TALK", availability:'AVAILABLE FOR PROJECTS · DIRECT CONVERSATION' },
  footer: { text:'JUANITA ESCOBAR — WEB DEVELOPER / COLOMBIA', authorship:'THIS PORTFOLIO IS PART OF MY WORK TOO.', signature:'Designed and developed by Juanita Escobar · 2026', copyright:'© 2026', whatsapp:"LET'S TALK ON\nWHATSAPP", whatsappAria:'Contact Juanita Escobar on WhatsApp' },
  modal: { eyebrow:"LET'S TALK / DIRECT CONTACT", title:'Tell me about your project', description:"Tell me the essentials. We'll continue the conversation directly on WhatsApp.", close:'Close contact form', flow:['01 CONTEXT','02 WHATSAPP',"03 LET'S TALK"], name:'YOUR NAME', namePlaceholder:"What's your name?", company:'COMPANY OR PROJECT', optional:'OPTIONAL', companyPlaceholder:'Company, brand or project name', needs:'WHAT DO YOU NEED?', types:['WEBSITE','E-COMMERCE','DIGITAL PRODUCT','REDESIGN','NOT SURE YET'], message:'TELL ME BRIEFLY', messagePlaceholder:'What would you like to build, improve or solve?', direct:'DIRECT RESPONSE', whatsapp:'WhatsApp · One-to-one conversation', noForms:'No long forms · No middlemen', continue:'CONTINUE ON WHATSAPP', trust:"We'll open WhatsApp with your message ready. You can review it before sending.", errors:{name:'Please tell me your name.',type:'Select an option.',message:'Tell me briefly what you need.'}, whatsappMessage:{hello:"Hi Juanita, I'm",interest:"I'm interested in:",company:'Company / project:',intro:"Here's what I'd like to discuss:",closing:"I saw your portfolio and I'd like to talk with you about this project."} },
}

export default en
