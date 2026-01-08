
export interface MermaidExample {
  name: string;
  code: string;
  icon: string;
}

export interface GenerationState {
  isGenerating: boolean;
  error: string | null;
}
