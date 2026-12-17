const localPartPattern =
  /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
const domainLabelPattern = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;

export const normalizeEmail = (email) =>
  typeof email === "string" ? email.trim().toLowerCase() : "";

export const isValidEmail = (email) => {
  if (typeof email !== "string") return false;

  const value = email.trim();
  if (value.length === 0 || value.length > 254) return false;

  const separator = value.indexOf("@");
  if (separator <= 0 || separator !== value.lastIndexOf("@")) return false;

  const localPart = value.slice(0, separator);
  const domain = value.slice(separator + 1);
  if (localPart.length > 64 || domain.length > 253) return false;
  if (!localPartPattern.test(localPart)) return false;

  const labels = domain.split(".");
  if (
    labels.length < 2 ||
    labels.some((label) => !domainLabelPattern.test(label))
  ) {
    return false;
  }

  const topLevelDomain = labels[labels.length - 1];
  return topLevelDomain.length >= 2 && /[a-z]/i.test(topLevelDomain);
};
