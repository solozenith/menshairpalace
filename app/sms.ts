import { shop } from "./site-data";

export const smsProgram = {
  purpose: "booking updates and appointment reminders",
  frequency: "Message frequency varies.",
  rates: "Message and data rates may apply.",
  replies: "Reply STOP to opt out or HELP for help.",
  optional: "Consent to receive SMS messages is optional and not a condition of booking, service, or purchase.",
};

export const smsConsentText = `By checking this box, you agree to receive SMS alerts from ${shop.name} at the mobile number you provide for ${smsProgram.purpose}. ${smsProgram.frequency} ${smsProgram.rates} ${smsProgram.replies} ${smsProgram.optional}`;
