import { AnalysisResponse } from '@/types/metrics'

export async function analyzeUrl(url: string): Promise<AnalysisResponse> {
  const response = await fetch('/api/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url }),
  })

  if (!response.ok) {
    throw new Error('Erro ao analisar a URL')
  }

  return response.json()
}
