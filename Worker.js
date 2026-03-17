
  event.respondWith(handleRequest(event.request))
})

async function handleRequest(request) {
  const cf = request.cf || {}
  const headers = request.headers

  const ip4 = headers.get('CF-Connecting-IP') || ''
  const ip6 = headers.get('CF-Connecting-IPv6') || ''
  const country = cf.country || ''

  function flag(code) {
    if (!code || code.length !== 2) return ''
    return [...code.toUpperCase()]
      .map(c => String.fromCodePoint(0x1F1E6 - 65 + c.charCodeAt(0)))
      .join('')
  }

  const names = {
    AF:'Afghanistan',AL:'Albania',DZ:'Algeria',AR:'Argentina',AU:'Australia',
    AT:'Austria',BD:'Bangladesh',BE:'Belgium',BR:'Brazil',CA:'Canada',
    CN:'China',CO:'Colombia',HR:'Croatia',CZ:'Czech Republic',DK:'Denmark',
    EG:'Egypt',FI:'Finland',FR:'France',DE:'Germany',GH:'Ghana',GR:'Greece',
    HK:'Hong Kong',HU:'Hungary',IN:'India',ID:'Indonesia',IR:'Iran',IQ:'Iraq',
    IE:'Ireland',IL:'Israel',IT:'Italy',JP:'Japan',JO:'Jordan',KZ:'Kazakhstan',
    KE:'Kenya',KR:'South Korea',KW:'Kuwait',LB:'Lebanon',MY:'Malaysia',
    MX:'Mexico',MA:'Morocco',MM:'Myanmar',NP:'Nepal',NL:'Netherlands',
    NZ:'New Zealand',NG:'Nigeria',NO:'Norway',OM:'Oman',PK:'Pakistan',
    PS:'Palestine',PH:'Philippines',PL:'Poland',PT:'Portugal',QA:'Qatar',
    RO:'Romania',RU:'Russia',SA:'Saudi Arabia',SG:'Singapore',ZA:'South Africa',
    ES:'Spain',LK:'Sri Lanka',SE:'Sweden',CH:'Switzerland',TW:'Taiwan',
    TZ:'Tanzania',TH:'Thailand',TN:'Tunisia',TR:'Turkey',UG:'Uganda',
    UA:'Ukraine',AE:'United Arab Emirates',GB:'United Kingdom',US:'United States',
    UZ:'Uzbekistan',VN:'Vietnam',YE:'Yemen',ZW:'Zimbabwe'
  }

  const countryName = names[country] || country

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>My IP Address</title>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;700&display=swap" rel="stylesheet">
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    min-height: 100vh;
    background: #ffffff;
    display: flex; align-items: center; justify-content: center;
    font-family: 'JetBrains Mono', monospace;
    padding: 32px 24px;
  }
  .wrap { text-align: center; width: 100%; max-width: 680px; }
  .block { opacity: 0; transform: translateY(10px); animation: rise 0.6s ease forwards; }
  .block:nth-child(1) { animation-delay: 0.05s; }
  .block:nth-child(2) { animation-delay: 0.15s; }
  .block:nth-child(3) { animation-delay: 0.25s; }
  .block:nth-child(4) { animation-delay: 0.35s; }
  .block:nth-child(5) { animation-delay: 0.45s; }
  @keyframes rise { to { opacity:1; transform:translateY(0); } }
  .lbl { font-size: 11px; letter-spacing: 0.26em; text-transform: uppercase; color: #1a6fd4; margin-bottom: 12px; }
  .ip4-val { font-size: clamp(32px, 10vw, 60px); font-weight: 700; color: #1a6fd4; letter-spacing: 0.02em; line-height: 1.1; word-break: break-all; }
  .country-row { display: flex; align-items: center; justify-content: center; gap: 14px; margin-top: 18px; flex-wrap: wrap; }
  .flag { font-size: clamp(28px, 7vw, 48px); }
  .country-name { font-size: clamp(24px, 7vw, 48px); font-weight: 700; color: #1a6fd4; letter-spacing: 0.02em; line-height: 1.2; word-break: break-word; }
  .divider { width: 1px; height: 60px; background: #dce8f7; margin: 36px auto; }
  .ip6-val { font-size: clamp(13px, 3.5vw, 22px); font-weight: 400; color: #1a6fd4; word-break: break-all; line-height: 1.6; }
  .na { color: #aac4e8; }
  .status { font-size: 11px; color: #1a6fd4; letter-spacing: 0.12em; margin-top: 52px; }
  .dot { display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: #22c55e; margin-right: 8px; vertical-align: middle; animation: blink 2s ease-in-out infinite; }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.2} }
  @media (max-width: 480px) { .divider { height: 40px; margin: 28px auto; } }
</style>
</head>
<body>
<div class="wrap">
  <div class="block">
    <div class="lbl">IPv4</div>
    <div class="ip4-val ${ip4 ? '' : 'na'}">${ip4 || 'not available'}</div>
  </div>
  <div class="block">
    <div class="country-row">
      <span class="flag">${flag(country)}</span>
      <span class="country-name">${countryName || ''}</span>
    </div>
  </div>
  <div class="block"><div class="divider"></div></div>
  <div class="block">
    <div class="lbl">IPv6</div>
    <div class="ip6-val ${ip6 ? '' : 'na'}">${ip6 || 'not available'}</div>
  </div>
  <div class="block">
    <div class="status"><span class="dot"></span>instant detection</div>
  </div>
</div>
</body>
</html>`

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html;charset=UTF-8',
      'Cache-Control': 'no-store'
    }
  })
}
No file chosenNo file chosen
