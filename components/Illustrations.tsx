// Original SVG illustrations (not derived from any third-party artwork).
export function HeroIllustration() {
  return (
    <svg viewBox="0 0 560 420" className="h-auto w-full" role="img" aria-label="Payments being matched to invoices">
      <defs><linearGradient id="g1" x1="0" x2="1"><stop offset="0" stopColor="#14A9B8" /><stop offset="1" stopColor="#1F6FEB" /></linearGradient></defs>
      <rect x="10" y="20" width="540" height="380" rx="24" fill="#fff" stroke="#E2E8F0" />
      <rect x="10" y="20" width="540" height="52" rx="24" fill="#0B2A66" /><rect x="10" y="48" width="540" height="24" fill="#0B2A66" />
      {[0, 1, 2].map((i) => <circle key={i} cx={36 + i * 18} cy="46" r="5" fill={["#F7931E", "#14A9B8", "#fff"][i]} />)}
      <text x="120" y="52" fill="#fff" fontSize="14" fontWeight="600">Cash application · today</text>
      {[["Payment #8841 · Northwind", "$12,400.00", "INV-2031", "99%"], ["Payment #8842 · Contoso", "$3,180.50", "INV-2044+47", "85%"], ["Payment #8843 · Fabrikam", "$920.00", "Review", "—"], ["Payment #8844 · Tailspin", "$7,250.00", "INV-2052", "90%"]].map(([a, b, c, d], i) => (
        <g key={i} transform={`translate(30 ${92 + i * 58})`}>
          <rect width="500" height="46" rx="10" fill={i === 2 ? "#FFF7ED" : "#F1F5F9"} />
          <text x="14" y="28" fontSize="13" fill="#0F172A" fontWeight="600">{a}</text>
          <text x="250" y="28" fontSize="13" fill="#0B2A66" fontWeight="700">{b}</text>
          <text x="345" y="28" fontSize="12" fill="#475569">{c}</text>
          <rect x="440" y="12" width="48" height="22" rx="11" fill={i === 2 ? "#F7931E" : "url(#g1)"} />
          <text x="464" y="28" fontSize="12" fill="#fff" textAnchor="middle" fontWeight="700">{d}</text>
        </g>))}
      <rect x="30" y="330" width="500" height="50" rx="10" fill="#E6F7F9" />
      <text x="48" y="360" fontSize="14" fill="#0E8D9A" fontWeight="700">3 of 4 matched automatically · 1 exception for review</text>
    </svg>);
}
export function Flow() {
  return (<svg viewBox="0 0 900 140" className="h-auto w-full" aria-hidden>
    {["Bank file", "Remittance", "Engine", "Approve", "Posted"].map((t, i) => (<g key={t} transform={`translate(${i * 180} 20)`}>
      <rect width="150" height="80" rx="14" fill={i === 2 ? "#0B2A66" : "#fff"} stroke="#CBD5E1" /><text x="75" y="46" textAnchor="middle" fontSize="15" fontWeight="700" fill={i === 2 ? "#fff" : "#0B2A66"}>{t}</text>
      {i < 4 && <path d="M156 40 h18 m-6 -6 l6 6 l-6 6" stroke="#F7931E" strokeWidth="3" fill="none" strokeLinecap="round" />}</g>))}</svg>);
}
