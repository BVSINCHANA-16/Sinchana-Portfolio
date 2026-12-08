import { personalInfo } from '../data/portfolioData';

export function getEmailComposeUrl({ subject = '', body = '' } = {}) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: personalInfo.email,
    subject,
    body,
  });

  return `https://mail.google.com/mail/?${params.toString()}`;
}
