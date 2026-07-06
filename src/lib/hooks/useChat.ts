'use client';

import { useState, useCallback } from 'react';
import { getStreamingChatCompletion, getChatCompletion } from '@/lib/ai/chatCompletion';

interface UseChatReturn {
  response: string;
  fullResponse: unknown;
  isLoading: boolean;
  error: Error | null;
  sendMessage: (messages: Array<{ role: string; content: unknown }>, parameters?: Record<string, unknown>) => void;
}

export function useChat(provider: string, model: string, streaming: boolean = false): UseChatReturn {
  const [response, setResponse] = useState('');
  const [fullResponse, setFullResponse] = useState<unknown>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const sendMessage = useCallback(
    (messages: Array<{ role: string; content: unknown }>, parameters?: Record<string, unknown>) => {
      setIsLoading(true);
      setError(null);
      setResponse('');
      setFullResponse(null);

      if (streaming) {
        const chunks: unknown[] = [];
        let accumulated = '';

        getStreamingChatCompletion(
          provider,
          model,
          messages,
          (chunk) => {
            chunks.push(chunk);
            const delta = (chunk as { choices?: Array<{ delta?: { content?: string } }> })?.choices?.[0]?.delta?.content || '';
            accumulated += delta;
            setResponse(accumulated);
            setFullResponse([...chunks]);
          },
          () => {
            setIsLoading(false);
            setFullResponse([...chunks]);
          },
          (err) => {
            setError(err);
            setIsLoading(false);
          },
          parameters
        );
      } else {
        getChatCompletion(provider, model, messages, parameters)
          .then((res) => {
            const content = (res as { choices?: Array<{ message?: { content?: string } }> })?.choices?.[0]?.message?.content || '';
            setResponse(content);
            setFullResponse(res);
            setIsLoading(false);
          })
          .catch((err) => {
            setError(err instanceof Error ? err : new Error(String(err)));
            setIsLoading(false);
          });
      }
    },
    [provider, model, streaming]
  );

  return { response, fullResponse, isLoading, error, sendMessage };
}
