export function getMetricStatus(
  metric: 'lcp' | 'cls' | 'fid',
  value: number
) {
  if (metric === 'lcp') {
    if (value <= 2.5) return 'good'
    if (value <= 4) return 'needs-improvement'
    return 'bad'
  }

  if (metric === 'cls') {
    if (value <= 0.1) return 'good'
    if (value <= 0.25) return 'needs-improvement'
    return 'bad'
  }

  if (metric === 'fid') {
    if (value <= 100) return 'good'
    if (value <= 300) return 'needs-improvement'
    return 'bad'
  }
}
