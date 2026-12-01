export type Certification = {
  id: string;
  name: string;
  issuer: string;
  date: string;
  verifyUrl: string;
};

export const certifications: Certification[] = [
  {
    id: 'aws-cloud-practitioner',
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Nov 2026',
    verifyUrl: 'https://www.credly.com/badges/ea7c46f5-ca7f-4355-9340-011b410db3e3/public_url',
  },
  {
    id: 'aws-ai-practitioner',
    name: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Aug 2026',
    verifyUrl: 'https://www.credly.com/badges/5784ebd9-f77a-493c-90c0-17a6210fe803/linked_in_profile',
  },
];
