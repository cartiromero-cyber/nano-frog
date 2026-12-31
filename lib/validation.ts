import type { AssessmentFields, InsuranceFields, BaseLeadFields } from "@/types";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Accept any normal formatting: 478-555-0100, (478) 555-0100, +1 478 555 0100.
// (The old pattern needed 7 digits in a row, so it rejected every formatted number.)
const validPhone = (v: unknown) => { const n = String(v ?? "").replace(/\D/g, "").length; return n >= 10 && n <= 15; };

type Check = { valid: boolean; errors: Record<string, string> };

function base(data: Partial<BaseLeadFields>, errors: Record<string, string>) {
  if (!data.name || data.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!validPhone(data.phone)) errors.phone = "Please enter a phone number with area code.";
  if (!data.email || !emailRe.test(String(data.email))) errors.email = "Please enter a valid email address.";
}

// Change 002 rev B (owner decision): required = name, phone, property address, AND email.
// Both contact channels are mandatory — phone for scheduling, email for the report.
export function validateAssessment(data: Partial<AssessmentFields>): Check {
  const errors: Record<string, string> = {};
  if (!data.name || data.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!validPhone(data.phone)) errors.phone = "Please enter a phone number with area code.";
  if (!data.address || data.address.trim().length < 5) errors.address = "Please enter the property address.";
  if (!data.email || !emailRe.test(String(data.email))) errors.email = "Please enter a valid email address.";
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateInsurance(data: Partial<InsuranceFields>): Check {
  const errors: Record<string, string> = {};
  base(data, errors);
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateContact(data: Partial<BaseLeadFields>): Check {
  const errors: Record<string, string> = {};
  base(data, errors);
  if (!data.message || data.message.trim().length < 2) errors.message = "Please add a short message.";
  return { valid: Object.keys(errors).length === 0, errors };
}
