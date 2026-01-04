export async function POST(req: Request) {
  const { url } = await req.json()

  return Response.json({
    url,
    metrics: {
      lcp: 2.4,
      cls: 0.08,
      fid: 45
    },
    recommendations: [
      "Optimize imagens acima da dobra",
      "Reduza JavaScript não utilizado",
      "Utilize preload para fontes críticas"
    ]
  })
}
