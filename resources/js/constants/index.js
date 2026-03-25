export const MODELS = [
  { id: 'gemini-3-flash-preview', name: 'Murjan AI', provider: 'Google' },
  { id: 'qwen2.5:7b', name: 'Local Power (Ollama)', provider: 'Ollama' },
  { id: 'google/gemini-2.0-flash-lite:free', name: 'Gemini Flash Lite', provider: 'OpenRouter' },
  { id: 'meta-llama/llama-3.3-70b-instruct:free', name: 'Llama 3.3', provider: 'OpenRouter' },
  { id: 'qwen/qwen-2.5-72b-instruct:free', name: 'Qwen 2.5', provider: 'OpenRouter' },
  { id: 'Llama-3.2-3B-Instruct-q4f32_1-MLC', name: 'Llama 3.2 (Offline)', provider: 'WebLLM' },
];

export const DEFAULT_MODEL = 'gemini-3-flash-preview';

export const CHAT_STORAGE_KEY = 'murjan_chats';
