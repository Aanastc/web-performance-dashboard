export interface WebVitals {
  lcp: number
  cls: number
  fid: number
}

export interface AnalysisResponse {
  url: string
  metrics: WebVitals
  recommendations: string[]
}
