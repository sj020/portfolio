// All site content lives here. Edit this file to update the site.

export const profile = {
  name: 'Sidhant Jain',
  headline: 'Senior AI Engineer at Tredence',
  heroLine: 'building Agentic Harnesses.',
  intro:
    'I build LLM-powered products, from multi-agent RAG systems to document AI, and deploy them as production services on Azure.',
  // Shown as a green badge above the headline. Leave empty to hide it.
  status: '',
  // Path or URL to a headshot (e.g. '/headshot.jpg' placed in /public). Empty shows initials.
  photo: '',
  // Résumé PDF: put the file in /public and set its path (e.g. 'resume.pdf'). Empty hides every résumé link.
  resumeUrl: 'resume.pdf',
  email: 'sidhantjainoff@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sidjain20',
  linkedinLabel: '/in/sidjain20',
  github: 'https://github.com/sj020',
  githubLabel: '@sj020',
  // Optional form service endpoint (e.g. 'https://formspree.io/f/xxxx'). Empty opens the visitor's email app instead.
  formEndpoint: '',
};

export const about = {
  story:
    "I started out in Mechanical Engineering at Shiv Nadar University, then moved into data at Cognizant, building NLP and machine learning models for document classification and customer segmentation. After a PGP in Data Science at Praxis Business School, I built GPT-4 chatbots and document extraction pipelines at PwC India. At KPMG Global I built multi-agent RAG applications on Azure, and today I'm a Senior AI Engineer at Tredence.",
  // Counts are estimates from the résumé; edit freely.
  highlights: [
    { value: '6+', label: 'Years of experience' },
    { value: '10+', label: 'Projects shipped' },
    { value: '7+', label: 'Clients served' },
    { value: '5', label: 'Industries covered' },
  ],
};

export const experienceIntro =
  'Six years across Cognizant, PwC and KPMG, from ML and NLP models to production GenAI and multi-agent RAG systems.';

export const roles = [
  {
    title: 'Data Scientist',
    dates: 'Sep 2024 – Present',
    company: 'KPMG Global · Gurugram, India',
    points: [
      'Built IntelliDOT, a multi-agent RAG application (LangGraph, Azure AI Search) that generates RFI, RFQ and RFP documents for 5+ DOTs, generating $200K in revenue.',
      'Built a HyPE-RAG document-generation chatbot on Azure AI Search that turns historical data and user inputs into structured outputs, serving 5K+ users.',
      'Engineered the chatbot backend with Redis for in-session memory, PostgreSQL for session state and ADLS for storage.',
      'Deployed FastAPI services through Azure DevOps CI/CD, containerized with Docker and hosted on Azure Container Apps.',
      'Built a synthetic data generation platform (FastAPI, GPT-4o, Streamlit) that creates consistent, user-defined datasets across related files.',
      'Developed an AI document redaction engine with GPT-4o and YOLOv5 that detects and masks PII, images, logos and signatures.',
    ],
    tags: ['LangGraph', 'Azure AI Search', 'GPT-4o', 'FastAPI', 'Docker'],
  },
  {
    title: 'Senior Associate',
    dates: 'Jul 2023 – Aug 2024',
    company: 'PwC India · Bengaluru, India',
    points: [
      'Developed a GPT-4 powered finance chatbot serving 20K+ employees, automating finance query resolution.',
      'Led a document extraction pipeline on Azure Document Intelligence, integrated with ServiceNow for audit workflows, saving 500+ hours of manual effort.',
      'Contributed to a financial planning and forecasting solution for a global automotive client, driving a 10% revenue increase and a 15% cut in operational costs.',
    ],
    tags: ['GPT-4', 'Azure Document Intelligence', 'ServiceNow', 'Forecasting'],
  },
  {
    title: 'Analyst',
    dates: 'Jul 2020 – Sep 2022',
    company: 'Cognizant Technology Solutions · Noida, India',
    points: [
      'Developed a Python document classification system that sorts 10K+ documents into 8 categories using ML and NLP.',
      'Led a customer segmentation model on transactional data for a leading European bank, enabling targeted marketing campaigns.',
      'Deployed the models with FastAPI for real-time predictions and integration with downstream applications.',
    ],
    tags: ['Python', 'NLP', 'Machine learning', 'FastAPI'],
  },
];

export const education = [
  { degree: 'PGP in Data Science', school: 'Praxis Business School · Bengaluru', dates: 'Aug 2022 – May 2023' },
  { degree: 'B.Tech in Mechanical Engineering', school: 'Shiv Nadar University · Noida', dates: 'Aug 2016 – May 2020' },
];

// demo: live demo URL (personal projects). code: source URL. Leave empty to hide the button.
export const projects = [
  {
    name: 'News Genie',
    cat: 'Personal',
    org: 'Personal project',
    demo: '', // TODO: paste the live demo URL here; the "Try live demo" button appears once set
    demoHost: '', // e.g. 'Hugging Face Spaces'
    code: 'https://github.com/sj020/News-Genie',
    desc: 'Led a team of five to build a news headline summarizer, fine-tuning a transformer with transfer learning in batches. 77% ROUGE score; Dockerized backend on Azure Web Apps.',
  },
  {
    name: 'IntelliDOT',
    cat: 'LLM & GenAI',
    org: 'Client work · KPMG',
    desc: 'Multi-agent RAG application on LangGraph and Azure AI Search that generates RFI, RFQ and RFP documents for 5+ DOTs. Generated $200K in revenue.',
  },
  {
    name: 'Document generation chatbot',
    cat: 'LLM & GenAI',
    org: 'Client work · KPMG',
    desc: 'HyPE-RAG chatbot that turns historical data and user inputs into structured documents, with Redis memory, PostgreSQL session state and ADLS storage. Serves 5K+ users.',
  },
  {
    name: 'Synthetic data generation platform',
    cat: 'LLM & GenAI',
    org: 'Client work · KPMG',
    desc: 'FastAPI, GPT-4o and Streamlit platform that creates consistent, user-defined datasets across related files for enterprise AI/ML use cases.',
  },
  {
    name: 'AI document redaction engine',
    cat: 'Document AI',
    org: 'Client work · KPMG',
    desc: 'GPT-4o and YOLOv5 detect and mask PII, images, logos and signatures for accurate redaction across enterprise documents.',
  },
  {
    name: 'Audit document extraction pipeline',
    cat: 'Document AI',
    org: 'Client work · PwC',
    desc: 'Azure Document Intelligence pipeline integrated with ServiceNow for audit workflows, saving 500+ hours of manual effort.',
  },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'Java', 'SQL'] },
  { group: 'Frameworks', items: ['FastAPI', 'LangChain', 'LangGraph', 'PyTorch', 'scikit-learn', 'Pydantic', 'Streamlit', 'FAISS', 'Keras'] },
  { group: 'Databases', items: ['Azure SQL', 'PostgreSQL', 'Redis', 'ChromaDB'] },
  { group: 'Cloud', items: ['Azure AI Search', 'ADLS', 'Azure Document Intelligence'] },
  { group: 'Tools', items: ['Celery', 'Docker', 'Git', 'Databricks', 'Ollama'] },
];

export const contact = {
  blurb: "Have a role, a project or an idea in mind? I'd be glad to hear from you.",
};

// Résumé link with the site's base path added for local files.
export const resumeHref = !profile.resumeUrl || /^https?:/.test(profile.resumeUrl)
  ? profile.resumeUrl
  : import.meta.env.BASE_URL.replace(/\/?$/, '/') + profile.resumeUrl.replace(/^\//, '');

// Blog posts, newest first. Each: { title, summary, date: 'YYYY-MM-DD', url, platform (optional, e.g. 'Medium') }.
// While this list is empty the Blog page shows a "coming soon" note.
export const blogs = [];

// Visitor analytics (GoatCounter: free, no cookies). Set to your site code, e.g. 'sidhant' for sidhant.goatcounter.com. Empty turns it off.
export const goatcounter = 'sidhant';
