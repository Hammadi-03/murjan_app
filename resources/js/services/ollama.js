/**
 * Ollama service – calls our secure Express backend.
 */



export const ollamaService = {
  /**
   * Generates a chat response with streaming
   */
  chatStream: async (messages, modelId = 'qwen2.5:7b', onChunk) => {
    try {
      const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
      const response = await fetch('/api/chat/ollama', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': csrfToken,
        },
        body: JSON.stringify({
          modelId,
          messages,
        })
      });

      if (!response.ok) {
        let msg = `Ollama error: ${response.status} ${response.statusText}`;
        try {
          const errData = await response.json();
          msg = errData.error || msg;
        } catch (_) {}
        throw new Error(msg);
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

    } catch (error) {
      console.error("Ollama Error:", error);
      throw error;
    }
  }
};
