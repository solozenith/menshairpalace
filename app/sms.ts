import { shop } from "./site-data";

export const smsProgram = {
  purpose: "booking confirmations, appointment updates, and reminders",
  signupConfirmation: "You may also receive a text confirming your signup.",
  frequency: "Message frequency varies.",
  rates: "Message and data rates may apply.",
  replyInstructions: "Reply STOP to opt out. Reply HELP for help.",
  optional: "Consent to receive SMS messages is optional and not a condition of booking, service, or purchase.",
};

export const smsConsentText = `By checking this box, you agree to receive SMS alerts from ${shop.name} at the mobile number you provide for ${smsProgram.purpose}. ${smsProgram.signupConfirmation} ${smsProgram.frequency} ${smsProgram.rates} ${smsProgram.replyInstructions} ${smsProgram.optional}`;
