// Forma de los textos de cada idioma. Si a un idioma le falta algo, falla TypeScript.
import type { OfferGroup, OfferId } from '../content/offers';
import type { ProjectId } from '../content/projects';

export interface Text {
  title: string;
  text: string;
}

export interface Heading {
  title: string;
  lead: string;
}

export type PageKey = 'home' | 'services' | 'work' | 'pricing' | 'about' | 'partners' | 'contact' | 'thanks' | 'thanksPartner';

export type ServiceLineId = 'ia' | 'crm' | 'erp' | 'software' | 'automatizacion' | 'web' | 'ecommerce' | 'integraciones' | 'consultoria';

export interface ServiceLine {
  name: string;
  title: string;
  audience: string;
  extras?: string[];
  note?: string;
}

export type Row = [string, string];

export interface Dictionary {
  meta: Record<PageKey, { title: string; description: string }>;
  ogAlt: string;
  siteDescription: string;
  from: string;
  perMonth: string;
  skip: string;
  nav: {
    services: string;
    work: string;
    pricing: string;
    about: string;
    blog: string;
    blogInFooter: string;
    partners: string;
    contact: string;
    cta: string;
    main: string;
    mobile: string;
    noScript: string;
    menu: string;
    close: string;
    home: string;
    language: string;
  };
  whatsappLabel: string;
  newTab: string;
  cta: { assessment: string; pricing: string; whatsapp: string; requestAssessment: string };
  closing: { title: string; text: string };
  footer: { claim: string; services: string; company: string; contact: string; rights: string; lines: Record<Exclude<ServiceLineId, 'integraciones' | 'consultoria'>, string> };
  exampleData: string;
  home: {
    h1: string;
    lead: string;
    windowSteps: [string, string, string];
    windowData: [string, string, string];
    systemTitle: string;
    stepCount: string;
    goToStep: string;
    steps: [Text, Text, Text, Text, Text];
    ui: {
      newContact: string;
      unattended: string;
      question: string;
      name: string;
      origin: string;
      time: string;
      clock: string;
      replySent: string;
      reply: string;
      source: string;
      sourceValue: string;
      unknown: string;
      unknownValue: string;
      funnel: string;
      stages: [string, string, string];
      owner: string;
      nextTask: string;
      nextTaskValue: string;
      saturday: string;
      confirmed: string;
      slots: [Row, Row, Row];
      quote: string;
      quoteValue: string;
      panel: string;
      totals: [string, string, string];
      channels: [Row, Row, Row];
    };
    solutionsTitle: string;
    projectsTitle: string;
    projectsLink: string;
    seeCase: string;
    of: string;
    processTitle: string;
  };
  groups: Record<OfferGroup, string>;
  offers: Record<OfferId, { name: string; summary: string; includes: string[]; priceNote?: string }>;
  mainOffer: { name: string; summary: string; includes: string[]; guarantee: string; guaranteeLabel: string };
  monthly: Record<'care' | 'growth', string>;
  pricingTerms: string;
  paymentTerms: string;
  workSteps: { title: string; detail: string; text: string }[];
  projects: Record<
    ProjectId,
    { sector: string; title: string; line: string; summary: string; challenge: string; solution: string; deliverables: string[]; alt: string }
  >;
  services: {
    title: string;
    lead: string;
    indexLabel: string;
    includes: string;
    closing: Text;
    lines: Record<ServiceLineId, ServiceLine>;
  };
  samples: {
    assistant: string;
    question: string;
    answer: string;
    source: string;
    followUp: string;
    followUpAnswer: string;
    funnel: string;
    stages: [string, string, string];
    company: string;
    callToday: string;
    tasks: Row[];
    inventory: string;
    columns: [string, string, string];
    // La segunda fila es la que cambia a «Pedir».
    stock: Row[];
    ok: string;
    reorder: string;
    bookings: string;
    bookingRows: Row[];
    flowTitle: string;
    flow: Row[];
    webTitle: string;
    webRows: Row[];
    ordersTitle: string;
    // La tercera columna es el avance del pedido, de 1 a 3.
    orders: [string, string, 1 | 2 | 3][];
    syncTitle: string;
    sync: Row[];
    diagnosisTitle: string;
    diagnosis: Row[];
  };
  work: Heading & { indexLabel: string; visit: string; repository: string; challenge: string; solution: string; scope: string; closing: Text };
  pricing: Heading & {
    columns: [string, string, string];
    monthlyTitle: string;
    faqTitle: string;
    faqs: { question: string; answer: string }[];
    closing: Text;
  };
  about: Heading & {
    whoTitle: string;
    story: string[];
    mission: Text;
    vision: Text;
    photoAlt: string;
    role: string;
    bio: string;
    principlesTitle: string;
    principles: Text[];
  };
  partners: Heading & {
    become: string;
    seeCalculator: string;
    exampleSold: string;
    yourCommission: string;
    howTitle: string;
    howLead: string;
    steps: Text[];
    calculator: Heading & { value: string; projectValue: string; estimate: string; action: string };
    tiersTitle: string;
    tiersLead: string;
    tiers: { name: string; audience: string; items: string[]; unlock?: string }[];
    rulesTitle: string;
    rulesLead: string;
    rules: Text[];
    signupTitle: string;
    signupLead: string;
    occupations: string[];
    form: { name: string; whatsapp: string; email: string; occupation: string; origin: string; originPlaceholder: string; submit: string };
    closing: Text;
  };
  contact: Heading & {
    formLabel: string;
    directTitle: string;
    email: string;
    location: string;
  };
  form: {
    honeypot: string;
    name: string;
    company: string;
    optional: string;
    email: string;
    need: string;
    project: string;
    projectPlaceholder: string;
    budget: string;
    needs: [string, string, string, string, string, string, string, string, string];
    budgets: [string, string, string, string, string];
    submit: string;
    sending: string;
  };
  thanks: Text & { home: string; services: string };
  thanksPartner: Text & { home: string; program: string };
}
