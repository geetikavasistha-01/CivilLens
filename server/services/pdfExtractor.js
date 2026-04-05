import pdfParse from 'pdf-parse/lib/pdf-parse.js';

export const extractText = async (buffer, filename) => {
  if (filename.toLowerCase().endsWith('.pdf')) {
    const data = await pdfParse(buffer);
    return data.text || '';
  }
  // CSV/TXT fallback
  return buffer.toString('utf-8');
};
