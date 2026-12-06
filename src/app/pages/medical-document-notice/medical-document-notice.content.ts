import type { LegalDocument } from '../privacy-policy/legal-document';

/**
 * Medical document upload & appointment booking notice, reproduced word for
 * word from the live page https://pediatrics.neorgana.com/medical-document-notice
 * (fetched 6 December 2026, document version 25 June 2026). Section numbers
 * are the live document's own. Do not edit the terms here: changes come from
 * the legal owner.
 */
export const MEDICAL_DOCUMENT_NOTICE: LegalDocument = {
  path: '/medical-document-notice',
  title: 'Medical document upload & appointment booking notice',
  summary:
    'Please read this notice carefully before uploading any medical documents or completing an appointment booking through the Neorgana website.',
  contactLabel: 'Legal contact',
  intro: [],
  sections: [
    {
      n: '3.1',
      title: 'Purpose of medical document upload',
      blocks: [
        {
          p: 'The Neorgana consultation booking process allows families to upload medical documents — such as diagnoses, imaging reports, therapy summaries, neurological assessments, or other clinical records — to support the candidacy review process. Submitting documents in advance enables our medical team to conduct a more thorough pre-consultation review and make the best use of your consultation time.',
        },
      ],
    },
    {
      n: '3.2',
      title: 'Who reviews your documents',
      blocks: [
        {
          p: 'Uploaded medical documents are reviewed exclusively by the Neorgana clinical team, including:',
        },
        {
          ul: [
            'Dr. J. Omar Novelo-Baeza, MD, Medical Director',
            'Supporting clinical specialists involved in the candidacy review process',
          ],
        },
        {
          p: 'Documents are not reviewed by administrative or non-clinical staff except where necessary for secure document handling and routing.',
        },
      ],
    },
    {
      n: '3.3',
      title: 'Confidentiality and non-disclosure',
      callout: true,
      blocks: [
        {
          p: "Medical documents you upload will not be shared with any third party outside the Neorgana clinical team, except as described in Section 2.6 of this Privacy Policy (i.e., with participating clinic partners involved in your child's care, and where required by law). We will never use your medical documents for commercial, marketing, or research purposes without your separate and explicit written consent.",
        },
      ],
    },
    {
      n: '3.4',
      title: 'Data security',
      blocks: [
        {
          p: 'Uploaded documents are transmitted and stored using secure methods designed to protect sensitive health information from unauthorised access, disclosure, or loss. Access is restricted to authorised clinical personnel only. We apply industry-standard technical and organisational measures to protect your data.',
        },
      ],
    },
    {
      n: '3.5',
      title: 'What to upload — and what not to',
      blocks: [
        {
          p: "You are encouraged to upload documents that are directly relevant to your child's neurological condition and clinical history, such as:",
        },
        {
          ul: [
            'Neurological assessments and reports',
            'Imaging results (MRI, CT, EEG)',
            'Previous therapy evaluations or summaries',
            'Genetic test results relevant to the condition',
            'Prior treatment records',
          ],
        },
        {
          p: "Please do not upload documents containing financial information, insurance details, or information unrelated to your child's medical history.",
        },
      ],
    },
    {
      n: '3.6',
      title: 'Voluntary submission',
      blocks: [
        {
          p: 'Document upload is voluntary. You are not required to submit medical documents to book an initial consultation. However, providing relevant documents in advance may improve the quality and depth of the clinical review during your consultation. Our team may request additional documents following your consultation if needed.',
        },
      ],
    },
    {
      n: '3.7',
      title: 'Retention of uploaded documents',
      blocks: [
        {
          p: 'Uploaded medical documents are retained in accordance with the data retention policy described in Section 2.10. If you would like your documents to be deleted prior to the standard retention period, please contact us at contacto@neorgana.com.',
        },
      ],
    },
    {
      n: '3.8',
      title: 'Consent at the time of booking',
      blocks: [
        {
          p: 'By proceeding with your appointment booking and uploading medical documents, you confirm that:',
        },
        {
          ul: [
            'You are the legal parent or guardian of the patient named in the booking',
            'You have the legal authority to share the medical information provided',
            'You have read and understood this Notice and the Privacy Policy (Section 2)',
            'You consent to the Neorgana clinical team reviewing and using the submitted documents for the purposes of candidacy assessment and clinical consultation',
          ],
        },
      ],
    },
  ],
  next: { label: 'Return to Neorgana Pediatrics', path: '/' },
};
