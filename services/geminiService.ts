
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async generateMermaid(prompt: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Generate a Mermaid.js diagram based on this request: "${prompt}". 
      Return ONLY the mermaid code block. Do not include markdown code block backticks (\`\`\`mermaid). 
      Ensure the syntax is valid for mermaid.js.`,
      config: {
        temperature: 0.7,
        thinkingConfig: { thinkingBudget: 4000 }
      }
    });

    const text = response.text || '';
    // Clean up any potential markdown formatting if the model ignored instructions
    return text.replace(/```mermaid/g, '').replace(/```/g, '').trim();
  }

  async fixMermaid(errorCode: string, errorMessage: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `The following Mermaid code is failing with error: "${errorMessage}".
      Code:
      ${errorCode}
      
      Please fix the syntax error and return ONLY the corrected mermaid code.`,
      config: {
        temperature: 0.2
      }
    });

    return (response.text || '').replace(/```mermaid/g, '').replace(/```/g, '').trim();
  }
}

export const geminiService = new GeminiService();
