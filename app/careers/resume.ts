export const maxResumeBytes = 5 * 1024 * 1024;
export const resumeSizeError = "Choose a resume of 5 MB or less.";
export const resumeTypeError = "Choose a valid PDF or DOCX resume.";

export function resumeFileError(file: File) {
  if (file.size > maxResumeBytes) return resumeSizeError;
  if (!file.size || !/\.(pdf|docx)$/i.test(file.name)) return resumeTypeError;
  return "";
}
