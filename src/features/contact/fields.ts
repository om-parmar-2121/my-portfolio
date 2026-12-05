export const contactFields = {
  name: { label: "Name", maxLength: 100 },
  email: { label: "Email", maxLength: 254 },
  subject: { label: "Subject", maxLength: 120 },
  message: { label: "Message", maxLength: 4000 },
} as const;

export type ContactField = keyof typeof contactFields;
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<ContactValues>;
export const contactKeys = Object.keys(contactFields) as ContactField[];

export function validateContact(input: unknown) {
  const fields = typeof input === "object" && input !== null ? input as Record<string, unknown> : {};
  const values: ContactValues = { name: "", email: "", subject: "", message: "" };
  const errors: ContactErrors = {};

  for (const key of contactKeys) {
    const { label, maxLength } = contactFields[key];
    const value = fields[key];
    values[key] = typeof value === "string" ? value.trim() : "";
    if (!values[key]) errors[key] = label + " is required.";
    else if (values[key].length > maxLength) errors[key] = label + " must be " + maxLength + " characters or fewer.";
    else if (key !== "message" && /[\r\n]/.test(values[key])) errors[key] = label + " must be on one line.";
  }

  if (!errors.email && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  return { values, errors, valid: !Object.keys(errors).length };
}
