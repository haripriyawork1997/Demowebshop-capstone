export function generateUniqueEmail(prefix, domain) {
  return `${prefix}+${Date.now()}@${domain}`;
}