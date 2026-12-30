type ContactFields = {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
};

export function buildMailto(f: ContactFields): string {
  const details = [
    `Name: ${f.name}`,
    `Email: ${f.email}`,
    f.phone && `Phone: ${f.phone}`,
    f.company && `Company: ${f.company}`,
  ].filter(Boolean);
  const body = [f.message, "", ...details].join("\n").replace(/\r?\n/g, "\r\n");
  // not URLSearchParams: it turns spaces into "+", which mail apps show literally
  return `mailto:hello@umbrella.sa?subject=${encodeURIComponent(`Website enquiry from ${f.name}`)}&body=${encodeURIComponent(body)}`;
}
