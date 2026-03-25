/**
 * Gemini service – calls our secure Express backend.
 * No API key is stored or used here; the backend holds it server-side.
 */

export const geminiService = {
  /**
   * Streams a Gemini response via our backend proxy.
   *
   * @param {{ role: string, content: string }[]} messages
   * @param {string} modelId
   * @param {(accumulatedText: string) => void} onChunk
   */
  chatStream: async (messages, modelId, onChunk) => {
    // Get CSRF token from meta tag
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

    const response = await fetch('/api/chat/gemini', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-TOKEN': csrfToken,
      },
      body: JSON.stringify({ messages, modelId }),
    });

    if (!response.ok) {
      if (response.status === 405) {
        throw new Error('Server error 405 (Method Not Allowed). Please try again or contact support.');
      }
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error || `Server error ${response.status}`);
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error);
    }

    // For non-streaming response, call onChunk once with the full content
    if (data.content) {
      onChunk(data.content);
    }

    return data.content || '';
  },
};
