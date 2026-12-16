export type PageRoute =
  | { page: 'home' }
  | { page: 'house' }
  | { page: 'collection' }
  | { page: 'product'; slug: string }
  | { page: 'craftsmanship' }
  | { page: 'journal' }
  | { page: 'article'; slug: string }
  | { page: 'contact' }
  | { page: 'legal'; doc: LegalDocId }
  | { page: 'not-found' };

export type LegalDocId = 'privacy' | 'terms' | 'cookies' | 'responsible-drinking';

export interface JurisdictionConfig {
  code: string;
  label: string;
  minimumAge: number;
  legalNotice: string;
  advertisingNote: string;
  resourceLabel: string;
  resourceUrl: string;
}

export const SITE_BRAND = {
  name: 'VARELION',
  fullName: 'THE HOUSE OF VARELION',
  tagline: 'THE ART OF DISTINCTION.',
  supportingLine: 'A House Defined by Character. Crafted for Distinction.',
  copyrightYear: new Date().getFullYear(),
  /**
   * Editable company placeholders — replace once corporate registration and
   * official House addresses are finalized.
   */
  contactPlaceholders: {
    generalEmail: 'concierge@varelion-house.example [Editable Placeholder]',
    pressEmail: 'press@varelion-house.example [Editable Placeholder]',
    tradeEmail: 'partnerships@varelion-house.example [Editable Placeholder]',
    headquarters: 'Registered House Office — [City & Country to be confirmed]',
    corporateEntity: 'The House of VARELION — [Legal Entity Registration Pending Confirmation]',
  },
  socialPlaceholders: [
    { label: 'Instagram', handle: '@varelion.house', href: '#social-instagram-placeholder' },
    { label: 'LinkedIn', handle: 'The House of VARELION', href: '#social-linkedin-placeholder' },
    { label: 'X / Journal', handle: '@varelionhouse', href: '#social-x-placeholder' },
  ],
};

/**
 * Configurable jurisdiction list for age verification and regional notices.
 * Update thresholds or add jurisdictions as distribution markets are licensed.
 */
export const JURISDICTIONS: JurisdictionConfig[] = [
  {
    code: 'UK',
    label: 'United Kingdom',
    minimumAge: 18,
    legalNotice: 'Enjoy VARELION responsibly. For adults aged 18 and over in the United Kingdom.',
    advertisingNote:
      'Marketing communications comply with Portman Group and ASA guidelines. Content is not intended for anyone under 18.',
    resourceLabel: 'Drinkaware UK',
    resourceUrl: 'https://www.drinkaware.co.uk',
  },
  {
    code: 'US',
    label: 'United States',
    minimumAge: 21,
    legalNotice: 'Please drink responsibly. Intended strictly for adults aged 21 and over in the United States.',
    advertisingNote:
      'Aligned with DISCUS Code of Responsible Practices. Do not share this website with individuals under the age of 21.',
    resourceLabel: 'Responsibility.org',
    resourceUrl: 'https://www.responsibility.org',
  },
  {
    code: 'EU',
    label: 'European Union',
    minimumAge: 18,
    legalNotice: 'Alcohol abuse is dangerous for your health. Consume with moderation.',
    advertisingNote:
      'Intended strictly for adults of legal purchase age in their EU member state. Regional age thresholds apply.',
    resourceLabel: 'Responsible Drinking EU',
    resourceUrl: 'https://responsibledrinking.eu',
  },
  {
    code: 'CA',
    label: 'Canada',
    minimumAge: 19,
    legalNotice: 'Enjoy responsibly. Legal drinking age is 19 in most provinces (18 in Alberta, Manitoba, and Quebec).',
    advertisingNote:
      'Commercial brand showcase only. No direct-to-consumer alcohol sale or delivery is offered on this website.',
    resourceLabel: 'CCSA Guidance',
    resourceUrl: 'https://www.ccsa.ca',
  },
  {
    code: 'JP',
    label: 'Japan',
    minimumAge: 20,
    legalNotice: 'Drinking alcohol under the age of 20 is prohibited by law in Japan. Please drink in moderation.',
    advertisingNote:
      'This site is intended exclusively for visitors aged 20 and above. Avoid alcohol during pregnancy or while nursing.',
    resourceLabel: 'National Tax Agency Guidance',
    resourceUrl: 'https://www.nta.go.jp',
  },
  {
    code: 'AU',
    label: 'Australia',
    minimumAge: 18,
    legalNotice: 'Enjoy responsibly. Intended for adults aged 18 and over in Australia.',
    advertisingNote:
      'Aligned with the ABAC Responsible Alcohol Marketing Code. Not intended for anyone under 18.',
    resourceLabel: 'DrinkWise Australia',
    resourceUrl: 'https://drinkwise.org.au',
  },
  {
    code: 'SG',
    label: 'Singapore',
    minimumAge: 18,
    legalNotice: 'Enjoy responsibly. Intended for adults aged 18 and over in Singapore.',
    advertisingNote:
      'Brand presentation only. No online alcohol checkout or delivery is enabled without confirmed local licensing.',
    resourceLabel: 'HealthHub Singapore',
    resourceUrl: 'https://www.healthhub.sg',
  },
  {
    code: 'INTL',
    label: 'International / Other Jurisdiction',
    minimumAge: 18,
    legalNotice:
      'Please enjoy VARELION responsibly. You must be of legal drinking and purchase age in your country of residence.',
    advertisingNote:
      'Access is restricted to adults who meet the statutory drinking age in their jurisdiction. Where alcohol advertising is prohibited, please exit this site.',
    resourceLabel: 'IARD Responsible Drinking',
    resourceUrl: 'https://www.iard.org',
  },
];

export interface LegalDocument {
  id: LegalDocId;
  title: string;
  seoTitle: string;
  seoDescription: string;
  subtitle: string;
  lastUpdated: string;
  sections: { heading: string; body: string }[];
}

export const LEGAL_DOCUMENTS: Record<LegalDocId, LegalDocument> = {
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    seoTitle: 'Privacy Policy | The House of VARELION',
    seoDescription:
      'Read the VARELION Privacy Policy detailing enquiry data stewardship, local age-gate storage preferences, data retention standards, and your privacy rights.',
    subtitle: 'Data Stewardship & Confidentiality — Template Pending Corporate Legal Review',
    lastUpdated: 'Editable Legal Placeholder — Subject to Counsel Sign-Off',
    sections: [
      {
        heading: '1. Scope & Controller Identity',
        body: 'This Privacy Policy framework outlines how The House of VARELION ("VARELION") handles personal data submitted through this digital platform. Official corporate entity registration, registered address, and Data Protection Officer contact details will be inserted here upon formal legal confirmation.',
      },
      {
        heading: '2. Information Collected',
        body: 'We collect only the information you voluntarily provide when submitting a business, distributor, media, supplier, or general enquiry through our Contact form (such as full name, business email, organization, country, and message). Age-gate verification preferences are stored locally in your browser session and are not transmitted as personal identity records.',
      },
      {
        heading: '3. Purpose & Retention',
        body: 'Enquiry records are used solely to review and respond to your correspondence. We do not sell personal information to third parties, and we do not knowingly collect data from individuals below the legal drinking age in their jurisdiction.',
      },
      {
        heading: '4. Your Rights',
        body: 'Depending on your jurisdiction (including GDPR, UK GDPR, or applicable state privacy frameworks), you may request access, correction, or deletion of personal information submitted via our enquiry channels by contacting the House privacy desk once published.',
      },
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms and Conditions',
    seoTitle: 'Terms and Conditions | The House of VARELION',
    seoDescription:
      'Review The House of VARELION Terms and Conditions covering legal drinking age access, intellectual property protections, and brand showcase disclosures.',
    subtitle: 'Access Conditions, Intellectual Property & Jurisdictional Compliance',
    lastUpdated: 'Editable Legal Placeholder — Subject to Counsel Sign-Off',
    sections: [
      {
        heading: '1. Legal Drinking Age Requirement',
        body: 'Access to this website is strictly limited to individuals who have reached the statutory legal drinking and alcohol purchase age in their country or region of residence. By entering this site, you confirm that you satisfy this requirement and that accessing alcohol brand information is lawful in your jurisdiction.',
      },
      {
        heading: '2. Brand Showcase Only — No Online Sales',
        body: 'This website serves exclusively as an international brand and collection presentation for The House of VARELION. No online alcohol retail, checkout, payment processing, or consumer delivery is conducted through this platform unless and until all regional licences and regulatory approvals are formally established.',
      },
      {
        heading: '3. Intellectual Property',
        body: 'All original brand marks, the VARELION heraldic shield, interlocking V monogram, typography treatments, editorial copy, and architectural vessel concepts displayed on this website belong to The House of VARELION or its licensors and may not be reproduced without written authorization.',
      },
      {
        heading: '4. Editable Pre-Release Specifications',
        body: 'Where product specifications, corporate registrations, or distribution details are marked as editable placeholders, they represent provisional presentation material pending formal confirmation by authorized production and legal partners.',
      },
    ],
  },
  cookies: {
    id: 'cookies',
    title: 'Cookie Policy',
    seoTitle: 'Cookie Policy | The House of VARELION',
    seoDescription:
      'Learn how The House of VARELION uses essential browser storage solely for jurisdiction and legal drinking age verification without advertising trackers.',
    subtitle: 'Essential Browser Storage & Preference Controls',
    lastUpdated: 'Editable Legal Placeholder — Subject to Counsel Sign-Off',
    sections: [
      {
        heading: '1. Essential Storage Only',
        body: 'This platform uses minimal browser storage strictly necessary to remember your confirmed age-verification status and selected jurisdiction so that you are not prompted repeatedly during your visit.',
      },
      {
        heading: '2. No Youth Profiling or Unconsented Advertising Trackers',
        body: 'VARELION does not deploy third-party behavioral advertising trackers or cross-site surveillance cookies in this environment. If optional analytics are introduced in future licensed markets, granular opt-in consent controls will be presented in compliance with regional law.',
      },
      {
        heading: '3. Managing Preferences',
        body: 'You may reset your jurisdiction and age-verification confirmation at any time using the "Change Jurisdiction" control in the website footer, or by clearing browser storage in your browser settings.',
      },
    ],
  },
  'responsible-drinking': {
    id: 'responsible-drinking',
    title: 'Responsible Drinking',
    seoTitle: 'Responsible Drinking Charter | The House of VARELION',
    seoDescription:
      'Read the VARELION Responsible Drinking Charter outlining our commitment to legal drinking age verification, moderation, adult choice, and independent support.',
    subtitle: 'Our Commitment to Adult Choice, Moderation & Standards',
    lastUpdated: 'Permanent House Charter',
    sections: [
      {
        heading: '1. Strictly for Adults of Legal Drinking Age',
        body: 'VARELION spirits are created exclusively for adults who have reached the legal drinking age in their jurisdiction and who choose to enjoy spirits in moderation. We never direct communications toward minors and ask visitors not to share our content with anyone underage.',
      },
      {
        heading: '2. Moderation & Honest Communication',
        body: 'Distinction is inseparable from restraint. VARELION never suggests that alcohol enhances confidence, attractiveness, health, social standing, or professional performance. Choosing not to drink is always respected.',
      },
      {
        heading: '3. Safety & Zero-Tolerance Situations',
        body: 'Never drink and drive, operate machinery, or consume alcohol during pregnancy or when advised against alcohol by a healthcare professional. Pace consumption with water and food, and respect personal limits.',
      },
      {
        heading: '4. Independent Support Resources',
        body: 'If you or someone you know seeks guidance regarding alcohol consumption, please consult recognized national public health resources such as Drinkaware (UK), Responsibility.org (US), IARD international guidance, or your local healthcare provider.',
      },
    ],
  },
};
