export async function getChatCompletion(
  provider: string,
  model: string,
  messages: Array<{ role: string; content: unknown }>,
  parameters?: Record<string, unknown>
) {
  const response = await fetch('/api/ai/chat-completion', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ provider, model, messages, stream: false, parameters }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error || `API error: ${response.status}`);
  }

  return response.json();
}

export async function getStreamingChatCompletion(
  provider: string,
  model: string,
  messages: Array<{ role: string; content: unknown }>,
  onChunk: (chunk: unknown) => void,
  onComplete: () => void,
  onError: (error: Error) => void,
  parameters?: Record<string, unknown>
) {
  try {
    const response = await fetch('/api/ai/chat-completion', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ provider, model, messages, stream: true, parameters }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err?.error || `API error: ${response.status}`);
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();

    if (!reader) {
      onComplete();
      return;
    }

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const text = decoder.decode(value);
      const lines = text.split('\n').filter((l) => l.startsWith('data: '));

      for (const line of lines) {
        const data = line.slice(6);
        try {
          const parsed = JSON.parse(data);
          if (parsed.type === 'chunk') onChunk(parsed.chunk);
          if (parsed.type === 'done') onComplete();
          if (parsed.type === 'error') onError(new Error(parsed.error));
        } catch {}
      }
    }

    onComplete();
  } catch (err) {
    onError(err instanceof Error ? err : new Error(String(err)));
  }
}
