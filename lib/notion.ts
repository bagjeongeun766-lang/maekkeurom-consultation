export type ConsultationResult = {
  programType: string;
  clientName?: string;
  results: Record<string, unknown>;
  createdAt: string;
};

export async function saveToNotion(
  data: ConsultationResult
): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch('/api/notion', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const body = await response.text();
      return { success: false, error: body || `HTTP ${response.status}` };
    }

    return { success: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return { success: false, error: message };
  }
}
