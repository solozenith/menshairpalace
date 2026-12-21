const resumeFormats = [
  [".pdf", "application/pdf"],
  [".docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
  [".jpg", ".jpeg", "image/jpeg"],
  [".png", "image/png"],
  [".webp", "image/webp"],
  [".gif", "image/gif"],
  [".heic", ".heif", "image/heic", "image/heif"],
  [".avif", "image/avif"],
  [".tif", ".tiff", "image/tiff"],
];

export const resumeAccept = resumeFormats.flat().join(",");
export const maxResumeBytes = 5 * 1024 * 1024;
export const resumeSizeError = "Choose a resume of 5 MB or less.";
export const resumeTypeError = "Choose a valid PDF, DOCX, or supported image file.";

export function resumeFormat(filename: string) {
  const extension = filename.slice(filename.lastIndexOf(".")).toLowerCase();
  return resumeFormats.find((format) => format.includes(extension));
}

export function resumeFileError(file: File) {
  if (file.size > maxResumeBytes) return resumeSizeError;
  if (!file.size || !resumeFormat(file.name)) return resumeTypeError;
  return "";
}
