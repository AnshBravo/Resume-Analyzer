import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

// Use a local PDF.js worker bundle so Vite can load it reliably in the browser.
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();


async function extractTextFromPDF(file: File): Promise<string>{
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({data: arrayBuffer});
    const pdf = await loadingTask.promise;

    let completeText = ""

    for (let i = 1; i <= pdf.numPages; i++){
        const page = await pdf.getPage(i);
        const tokenCount = await page.getTextContent();

        const pageStrings = tokenCount.items.map((item: any) => item.str).join(' ');
        completeText += pageStrings + '\n';
    }

    return completeText;
}

async function extractTextFromDOCX(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const parsingOutput = await mammoth.extractRawText({ arrayBuffer });
  return parsingOutput.value; // Clean plain-text string
}


export async function parseDocumentToText(file: File): Promise<string> {
    const fileExtension = file.name.split('.').pop()?.toLowerCase();

    try{
        if (fileExtension == 'pdf'){
            return await extractTextFromPDF(file);
        } else if (fileExtension == 'docx'){
            return await extractTextFromDOCX(file);
        } else {
            throw new Error(`Unsupported file type: ${fileExtension}`);
        }
    }catch(error){
        console.error("Error mining content vectors from document structure:", error);
    throw new Error("Failed to read document contents. Check file encryption layers.");
    }
}