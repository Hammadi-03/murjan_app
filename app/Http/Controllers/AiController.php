<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AiController extends Controller
{
    public function chatOllama(Request $request)
    {
        $request->validate([
            'modelId' => 'required|string',
            'messages' => 'required|array',
        ]);

        $ollamaBase = env('OLLAMA_BASE_URL', 'http://127.0.0.1:11434');

        try {
            $response = Http::timeout(120)->post("{$ollamaBase}/api/chat", [
                'model' => $request->modelId,
                'messages' => $request->messages,
                'stream' => false, // Disable streaming for production compatibility
            ]);

            if (!$response->ok()) {
                return response()->json(['error' => 'Ollama error: ' . $response->body()], $response->status());
            }

            $data = $response->json();

            if (isset($data['message']['content'])) {
                return response()->json([
                    'content' => $data['message']['content'],
                    'done' => true
                ]);
            }

            return response()->json(['error' => 'Invalid response format from Ollama'], 500);

        } catch (\Exception $e) {
            return response()->json(['error' => 'Server error: ' . $e->getMessage()], 500);
        }
    }

    public function tags()
    {
        $ollamaBase = env('OLLAMA_BASE_URL', 'http://127.0.0.1:11434');

        $response = Http::get("{$ollamaBase}/api/tags");

        return $response->json();
    }

    public function chatGemini(Request $request)
    {
        $request->validate([
            'modelId' => 'required|string',
            'messages' => 'required|array',
        ]);

        $apiKey = env('GEMINI_API_KEY');
        if (!$apiKey) {
            return response()->json(['error' => 'Gemini API key not configured'], 503);
        }

        // Transform messages to Gemini format
        $contents = [];
        foreach ($request->messages as $msg) {
            $parts = [];
            if (isset($msg['content'])) {
                $parts[] = ['text' => $msg['content']];
            }
            if (isset($msg['attachments'])) {
                foreach ($msg['attachments'] as $att) {
                    $parts[] = [
                        'inlineData' => [
                            'data' => $att['data'],
                            'mimeType' => $att['mimeType']
                        ]
                    ];
                }
            }
            $contents[] = [
                'role' => $msg['role'] === 'user' ? 'user' : 'model',
                'parts' => $parts
            ];
        }

        try {
            $response = Http::timeout(60)->post("https://generativelanguage.googleapis.com/v1beta/models/{$request->modelId}:streamGenerateContent?alt=sse&key={$apiKey}", [
                'contents' => $contents,
            ]);

            if (!$response->ok()) {
                return response()->json(['error' => 'Gemini API error: ' . $response->body()], $response->status());
            }

            // Collect the full response first (more production-friendly)
            $fullResponse = '';
            $stream = $response->getBody();
            while (!$stream->eof()) {
                $chunk = $stream->read(8192); // Larger chunks for better performance
                $fullResponse .= $chunk;
            }

            // Parse SSE response and extract content
            $lines = explode("\n", $fullResponse);
            $accumulatedContent = '';

            foreach ($lines as $line) {
                if (str_starts_with($line, 'data: ')) {
                    $data = substr($line, 6);
                    if ($data === '[DONE]') continue;

                    $parsed = json_decode($data, true);
                    if ($parsed && isset($parsed['candidates'][0]['content']['parts'][0]['text'])) {
                        $accumulatedContent .= $parsed['candidates'][0]['content']['parts'][0]['text'];
                    }
                }
            }

            return response()->json([
                'content' => $accumulatedContent,
                'done' => true
            ]);

        } catch (\Exception $e) {
            return response()->json(['error' => 'Server error: ' . $e->getMessage()], 500);
        }
    }

    public function chatOpenRouter(Request $request)
    {
        $request->validate([
            'modelId' => 'required|string',
            'messages' => 'required|array',
        ]);

        $apiKey = env('OPENROUTER_API_KEY');
        if (!$apiKey) {
            return response()->json(['error' => 'OpenRouter API key not configured'], 503);
        }

        try {
            $response = Http::timeout(60)->withHeaders([
                'Authorization' => "Bearer {$apiKey}",
                'HTTP-Referer' => 'https://murjan.ai',
                'X-Title' => 'Murjan AI',
            ])->post('https://openrouter.ai/api/v1/chat/completions', [
                'model' => $request->modelId,
                'messages' => $request->messages,
                'stream' => false, // Disable streaming for production compatibility
            ]);

            if (!$response->ok()) {
                return response()->json(['error' => 'OpenRouter API error: ' . $response->body()], $response->status());
            }

            $data = $response->json();

            if (isset($data['choices'][0]['message']['content'])) {
                return response()->json([
                    'content' => $data['choices'][0]['message']['content'],
                    'done' => true
                ]);
            }

            return response()->json(['error' => 'Invalid response format from OpenRouter'], 500);

        } catch (\Exception $e) {
            return response()->json(['error' => 'Server error: ' . $e->getMessage()], 500);
        }
    }
}