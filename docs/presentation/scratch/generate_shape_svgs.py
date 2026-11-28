import os

# 1. Slide 5 Abstract Shape Diagram (Light theme)
svg_s5_shapes = '''<svg xmlns="http://www.w3.org/2000/svg" width="480" height="106" viewBox="0 0 480 106" role="img" aria-labelledby="title">
  <title id="title">Express API connects Web and LIFF clients to PostgreSQL and LINE Worker</title>
  <rect x=".5" y=".5" width="479" height="105" rx="10" fill="#effaf4" stroke="#d4eddf"/>

  <g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M133 53h24m-5-5 5 5-5 5" stroke="#258569"/>
    <path d="M286 53h14a10 10 0 0 0 10-10v-4a10 10 0 0 1 10-10h6m-5-5 5 5-5 5" stroke="#6256cc"/>
    <path d="M286 53h14a10 10 0 0 1 10 10v4a10 10 0 0 0 10 10h6m-5-5 5 5-5 5" stroke="#258569"/>
  </g>

  <g font-family="Arial, sans-serif" font-size="13" font-weight="700">
    <!-- Client and API -->
    <rect x="14" y="22" width="114" height="62" rx="10" fill="#fff" stroke="#a6cafa"/>
    <g fill="none" stroke="#28649e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <rect x="53" y="34" width="9" height="16" rx="2"/>
      <path d="M57 47h1"/>
      <rect x="67" y="34" width="20" height="12" rx="2"/>
      <path d="M64 49h26"/>
    </g>
    <text x="71" y="70" text-anchor="middle" fill="#173b5d">Web / LIFF</text>

    <rect x="162" y="22" width="119" height="62" rx="10" fill="#fff" stroke="#76cbb0"/>
    <g fill="none" stroke="#138065" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="m215 35-6 6 6 6m13-12 6 6-6 6m-5-14-3 16"/>
    </g>
    <text x="221.5" y="70" text-anchor="middle" fill="#07533f">Express API</text>

    <!-- Database and background worker -->
    <rect x="331" y="10" width="135" height="38" rx="9" fill="#fff" stroke="#b3adf0"/>
    <rect x="341" y="17" width="24" height="24" rx="6" fill="#efedff"/>
    <g fill="none" stroke="#6256cc" stroke-width="1.4">
      <ellipse cx="353" cy="24.5" rx="5.5" ry="2.5"/>
      <path d="M347.5 24.5v9c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5v-9m-11 4.5c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5"/>
    </g>
    <text x="374" y="34" fill="#322864">PostgreSQL</text>

    <rect x="331" y="58" width="135" height="38" rx="9" fill="#fff" stroke="#76cbb0"/>
    <rect x="341" y="65" width="24" height="24" rx="6" fill="#e4f8ee"/>
    <path d="m355 69-7 9h5l-1 7 7-10h-5z" fill="#138065"/>
    <text x="374" y="82" fill="#07533f">LINE Worker</text>
  </g>
</svg>'''

# 2. Slide 6 Shape 1: Transactional Correctness (Light theme)
svg_s6_t1 = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 76" width="100%" height="100%">
  <rect x="4" y="4" width="252" height="68" rx="8" fill="#f0fdf4" stroke="#10b981" stroke-width="1.5" stroke-dasharray="4,3"/>
  <g transform="translate(14, 18)">
    <rect x="0" y="0" width="48" height="40" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="24" y="24" text-anchor="middle" font-size="14">🎟️</text>

    <text x="54" y="24" fill="#059669" font-size="12" font-weight="700">➔</text>

    <rect x="66" y="0" width="48" height="40" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="90" y="24" text-anchor="middle" font-size="14">🛍️</text>

    <text x="120" y="24" fill="#059669" font-size="12" font-weight="700">➔</text>

    <rect x="132" y="0" width="48" height="40" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="156" y="24" text-anchor="middle" font-size="14">🏷️</text>

    <text x="186" y="24" fill="#059669" font-size="12" font-weight="700">➔</text>

    <rect x="198" y="0" width="36" height="40" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="216" y="24" text-anchor="middle" font-size="14">🔒</text>
  </g>
</svg>'''

# 3. Slide 6 Shape 2: Authorization Boundaries (Light theme)
svg_s6_t2 = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 76" width="100%" height="100%">
  <rect x="4" y="4" width="252" height="68" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <g transform="translate(14, 18)">
    <rect x="0" y="0" width="62" height="40" rx="6" fill="#ffffff" stroke="#93c5fd"/>
    <text x="31" y="20" text-anchor="middle" fill="#1e3a8a" font-size="12">🏢 Org</text>
    <text x="31" y="33" text-anchor="middle" fill="#2563eb" font-size="8" font-weight="700">事業者</text>

    <text x="68" y="24" fill="#2563eb" font-size="12" font-weight="700">➔</text>

    <rect x="80" y="0" width="62" height="40" rx="6" fill="#ffffff" stroke="#93c5fd"/>
    <text x="111" y="20" text-anchor="middle" fill="#1e3a8a" font-size="12">📍 Branch</text>
    <text x="111" y="33" text-anchor="middle" fill="#2563eb" font-size="8" font-weight="700">店舗</text>

    <text x="148" y="24" fill="#2563eb" font-size="12" font-weight="700">➔</text>

    <rect x="160" y="0" width="70" height="40" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="195" y="20" text-anchor="middle" fill="#0369a1" font-size="12">🛡️ Queue</text>
    <text x="195" y="33" text-anchor="middle" fill="#0284c7" font-size="8" font-weight="700">担当制限</text>
  </g>
</svg>'''

# 4. Slide 6 Shape 3: Reliable Async Delivery (Light theme)
svg_s6_t3 = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 76" width="100%" height="100%">
  <rect x="4" y="4" width="252" height="68" rx="8" fill="#faf5ff" stroke="#8b5cf6" stroke-width="1.2"/>
  <g transform="translate(14, 18)">
    <rect x="0" y="0" width="64" height="40" rx="6" fill="#ffffff" stroke="#c084fc"/>
    <text x="32" y="20" text-anchor="middle" fill="#581c87" font-size="12">💾 Outbox</text>
    <text x="32" y="33" text-anchor="middle" fill="#7c3aed" font-size="8" font-weight="700">永続化</text>

    <text x="70" y="24" fill="#7c3aed" font-size="12" font-weight="700">➔</text>

    <rect x="82" y="0" width="68" height="40" rx="6" fill="#ffffff" stroke="#c084fc"/>
    <text x="116" y="20" text-anchor="middle" fill="#581c87" font-size="12">⚡ BullMQ</text>
    <text x="116" y="33" text-anchor="middle" fill="#7c3aed" font-size="8" font-weight="700">非同期実行</text>

    <text x="156" y="24" fill="#7c3aed" font-size="12" font-weight="700">➔</text>

    <rect x="168" y="0" width="66" height="40" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="201" y="20" text-anchor="middle" fill="#065f46" font-size="12">🔔 LINE</text>
    <text x="201" y="33" text-anchor="middle" fill="#059669" font-size="8" font-weight="700">Push配信</text>
  </g>
</svg>'''

with open('docs/images/slide/05-arch-shapes.svg', 'w', encoding='utf-8') as f:
    f.write(svg_s5_shapes)
with open('docs/images/slide/06-shape-transaction.svg', 'w', encoding='utf-8') as f:
    f.write(svg_s6_t1)
with open('docs/images/slide/06-shape-auth.svg', 'w', encoding='utf-8') as f:
    f.write(svg_s6_t2)
with open('docs/images/slide/06-shape-outbox.svg', 'w', encoding='utf-8') as f:
    f.write(svg_s6_t3)

print('Updated shape SVGs for Light Theme in docs/images/slide/')
