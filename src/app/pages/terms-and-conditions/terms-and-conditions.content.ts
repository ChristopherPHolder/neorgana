import type { LegalDocument } from '../privacy-policy/legal-document';

/**
 * Website terms & conditions, reproduced word for word from the live page
 * https://pediatrics.neorgana.com/terms-and-conditions (fetched 6 December
 * 2026, document version 25 June 2026). Section numbers are the live
 * document's own. Do not edit the terms here: changes come from the legal owner.
 */
export const TERMS_AND_CONDITIONS: LegalDocument = {
  path: '/terms-and-conditions',
  title: 'Website terms & conditions',
  summary:
    'These Terms govern access to and use of the Neorgana® website and online services operated by Clínica Serum under the trade name Neorgana®.',
  contactLabel: 'Legal contact',
  intro: [
    {
      p: 'These Terms & Conditions ("Terms") govern your access to and use of the Neorgana® website and online services operated by Clínica Serum under the trade name Neorgana® ("Neorgana," "we," "our," or "us"), located in Mérida, Yucatán, México. By accessing or using this website, submitting an enquiry, or booking a consultation, you agree to be bound by these Terms in full.',
    },
    { p: 'If you do not agree with any part of these Terms, please do not use this website.' },
  ],
  sections: [
    {
      n: '1.1',
      title: 'Nature of the website and services',
      blocks: [
        {
          p: 'The Neorgana website is an informational and enquiry platform for the Neorgana Paediatric NeuroRegeneration Programme. It allows families and referring clinicians to:',
        },
        {
          ul: [
            'Access information about the programme, the protocol, and participating clinic locations',
            'Submit enquiries about candidacy and programme availability',
            'Book a clinical consultation (video or telephone)',
            'Upload medical documents in connection with a consultation booking',
          ],
        },
      ],
    },
    {
      n: '1.2',
      title: 'Not medical advice',
      callout: true,
      blocks: [
        {
          p: 'Nothing on this website constitutes medical advice, a diagnosis, or a treatment recommendation. All information published here is for educational and informational purposes only. A clinical review by a qualified medical professional is required before any treatment decision is made. Individual results vary. This programme is not a cure for any condition.',
        },
      ],
    },
    {
      n: '1.3',
      title: 'Eligibility',
      blocks: [
        {
          p: "This website is intended for adults (18 years of age or older) acting on their own behalf or as the legal guardian or parent of a paediatric patient. By using this website, you represent that you meet this eligibility requirement and that any information you provide regarding a child is provided in your capacity as that child's legal guardian.",
        },
      ],
    },
    {
      n: '1.4',
      title: 'Accuracy of information',
      blocks: [
        {
          p: 'We make reasonable efforts to ensure the information on this website is accurate and up to date. However, we do not warrant that all content is complete, current, or free from error. Programme details, clinic locations, visiting dates, and clinical protocols may change without notice. Always contact our team to confirm current information before making any decisions.',
        },
      ],
    },
    {
      n: '1.5',
      title: 'Intellectual property',
      blocks: [
        {
          p: 'All content on this website — including text, images, logos, graphics, protocols, and branding — is the property of Neorgana® or its licensors and is protected by applicable intellectual property laws. The Neorgana® name and logo, and Dezawa MuseCells® are registered or licensed trademarks. You may not reproduce, distribute, or use any content from this website without prior written permission.',
        },
      ],
    },
    {
      n: '1.6',
      title: 'Third-party links and partners',
      blocks: [
        {
          p: 'This website may reference third-party organisations, publications, or partner clinics. We are not responsible for the content, practices, or privacy policies of any third-party websites. References to published research are provided for informational purposes and do not constitute endorsement of any specific findings or conclusions.',
        },
      ],
    },
    {
      n: '1.7',
      title: 'Testimonials and patient stories',
      blocks: [
        {
          p: 'Testimonials published on this website reflect the genuine experiences of families who have consented to share their feedback. Individual outcomes vary significantly. Patient testimonials are not a guarantee of results. All testimonials are published with the express consent of the individual or their legal guardian.',
        },
      ],
      // Not a change to the terms: flags a conflict for the legal owner.
      reviewNote:
        'For review: in this mock rebuild, the stories on /stories are not yet confirmed as genuine or consented (open decision D13), so this section cannot yet be relied on for them.',
    },
    {
      n: '1.8',
      title: 'Limitation of liability',
      blocks: [
        {
          p: 'To the fullest extent permitted by applicable law, Neorgana®, its directors, medical staff, and affiliated clinics shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of this website, reliance on any information published herein, or participation in the programme. This limitation does not apply to liability that cannot be excluded under applicable law.',
        },
      ],
    },
    {
      n: '1.9',
      title: 'Governing law',
      blocks: [
        {
          p: 'These Terms are governed by the laws of the United Mexican States. Any dispute arising under these Terms shall be subject to the jurisdiction of the courts of Mérida, Yucatán, México, unless otherwise required by applicable consumer protection legislation in your country of residence.',
        },
      ],
    },
    {
      n: '1.10',
      title: 'Changes to these terms',
      blocks: [
        {
          p: 'We reserve the right to update these Terms at any time. The effective date at the top of this document will reflect the most recent revision. Continued use of the website after any changes constitutes acceptance of the revised Terms.',
        },
      ],
    },
    {
      n: '1.11',
      title: 'Contact',
      blocks: [{ p: 'For questions about these Terms, contact us at: contacto@neorgana.com' }],
    },
  ],
  next: { label: 'Next: Privacy & data policy', path: '/privacy-policy' },
};
