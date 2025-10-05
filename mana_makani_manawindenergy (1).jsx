# manawindenergy.com — Vercel + Google Workspace

Below is a minimal **Next.js (App Router) project** scaffolding ready for Vercel. Copy these files into a new repo, push to GitHub, then “Import Project” on Vercel. The landing page content is the customized Mana Makani site we drafted.

> Directory tree
```
manawindenergy/
  package.json
  next.config.ts
  tsconfig.json
  postcss.config.js
  tailwind.config.ts
  .gitignore
  app/
    layout.tsx
    globals.css
    page.tsx
  public/
    og.jpg
    favicon.ico
```

---

## package.json
```json
{
  "name": "manawindenergy",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "lucide-react": "^0.460.0",
    "next": "14.2.4",
    "react": "18.3.1",
    "react-dom": "18.3.1"
  },
  "devDependencies": {
    "@types/node": "20.12.12",
    "@types/react": "18.2.66",
    "@types/react-dom": "18.2.22",
    "autoprefixer": "10.4.18",
    "postcss": "8.4.33",
    "tailwindcss": "3.4.4",
    "typescript": "5.4.5"
  }
}
```

## next.config.ts
```ts
import type { NextConfig } from 'next'
const nextConfig: NextConfig = {
  experimental: { typedRoutes: true },
  reactStrictMode: true,
  output: 'standalone',
  images: { unoptimized: true }
}
export default nextConfig
```

## tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2023", "DOM"],
    "jsx": "preserve",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "baseUrl": ".",
    "paths": {},
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "skipLibCheck": true
  },
  "include": ["**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}
```

## postcss.config.js
```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

## tailwind.config.ts
```ts
import type { Config } from 'tailwindcss'
const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: { extend: {} },
  plugins: [],
}
export default config
```

## .gitignore
```
.next
node_modules
.DS_Store
.env*
```

## app/globals.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root { color-scheme: light; }
body { @apply bg-gradient-to-b from-sky-50 via-white to-cyan-50 text-gray-900; }
```

## app/layout.tsx
```tsx
import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mana Makani — manawindenergy.com',
  description: 'Wind → Electricity, engineered for island grids in Hawaiʻi',
  openGraph: {
    title: 'Mana Makani',
    description: 'Hawai‘i-born clean power',
    images: ['/og.jpg']
  },
  twitter: { card: 'summary_large_image' }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
```

## app/page.tsx
```tsx
'use client'
import { ArrowRight, Building2, Cpu, Factory, Leaf, PlugZap, ShieldCheck, Wind } from 'lucide-react'

export default function Page(){
  return (
    <div className="min-h-screen">
      <Header/>
      <Hero/>
      <Tech/>
      <Solutions/>
      <Partners/>
      <About/>
      <Subscribe/>
      <Contact/>
      <Footer/>
    </div>
  )
}

function Header(){
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LogoMark/>
          <div className="leading-tight">
            <h1 className="text-xl font-bold tracking-tight">Mana Makani</h1>
            <p className="text-xs text-slate-500 -mt-0.5">Wind power, reimagined in Hawai‘i</p>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#tech" className="hover:text-sky-700">Technology</a>
          <a href="#solutions" className="hover:text-sky-700">Solutions</a>
          <a href="#partners" className="hover:text-sky-700">Partners</a>
          <a href="#about" className="hover:text-sky-700">About</a>
        </nav>
        <div className="flex items-center gap-3">
          <a href="#contact" className="inline-flex items-center rounded-xl border border-sky-200 px-3 py-1.5 text-sm hover:bg-sky-50">Contact</a>
          <a href="#subscribe" className="hidden sm:inline-flex items-center rounded-xl bg-sky-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-sky-700">Subscribe</a>
        </div>
      </div>
    </header>
  )
}

function Hero(){
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <svg className="w-full h-full opacity-40" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8"/>
              <stop offset="100%" stopColor="#22d3ee"/>
            </linearGradient>
          </defs>
          <path d="M0,200 C200,140 400,260 600,200 C800,140 1000,260 1200,200 L1200,400 L0,400 Z" fill="url(#g)"/>
        </svg>
      </div>
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-24 grid md:grid-cols-2 items-center gap-10">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-medium shadow ring-1 ring-sky-200">
            <Wind className="h-3.5 w-3.5"/>
            Hawai‘i-born clean power
          </div>
          <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight">Wind → Electricity, engineered for island grids</h2>
          <p className="mt-4 text-slate-600 md:text-lg">Mana Makani licenses novel wind-turbine technology from Native Wind Energy and adapts it for microgrids, defense sites, and remote communities across the Pacific.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#solutions" className="inline-flex items-center rounded-xl bg-sky-600 px-4 py-2 text-white font-semibold shadow hover:bg-sky-700">Explore solutions <ArrowRight className="ml-2 h-4 w-4"/></a>
            <a href="#tech" className="inline-flex items-center rounded-xl border border-sky-200 px-4 py-2 font-semibold hover:bg-white">How the tech works</a>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/3] w-full rounded-2xl bg-white shadow-xl ring-1 ring-slate-200 p-6">
            <Diagram/>
          </div>
          <p className="mt-3 text-xs text-slate-500">Conceptual diagram – replace with turbine renders/CAD when ready.</p>
        </div>
      </div>
    </section>
  )
}

function Tech(){
  return (
    <section id="tech" className="mx-auto max-w-7xl px-4 py-16">
      <div className="grid md:grid-cols-3 gap-6">
        <Feature icon={<PlugZap className="h-5 w-5"/>} title="High energy density">Compact footprint with utility-grade output; optimized aerodynamics reduce wake losses and noise.</Feature>
        <Feature icon={<ShieldCheck className="h-5 w-5"/>} title="Resilient by design">Built for tropical winds, salt air, and typhoon-rated structures; modular components simplify field service.</Feature>
        <Feature icon={<Cpu className="h-5 w-5"/>} title="Smart controls">Grid-aware power electronics and predictive control for stable output on islanded or weak grids.</Feature>
      </div>
      <div className="mt-12 rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 p-6 md:p-10">
        <h3 className="text-2xl font-bold">Levelized Cost of Energy (LCOE)</h3>
        <p className="mt-3 text-slate-600">Our target is competitive with utility-scale wind while avoiding long transmission runs. As prototypes are tested, we’ll publish independent LCOE and capacity factor data specific to Hawai‘i sites.</p>
        <ul className="mt-6 grid md:grid-cols-3 gap-4 text-sm">
          <li className="rounded-xl border p-4"><span className="font-semibold">On-site generation:</span> avoids shipping + fuel logistics</li>
          <li className="rounded-xl border p-4"><span className="font-semibold">Hybrid-ready:</span> pairs with PV + storage for 24/7 power</li>
          <li className="rounded-xl border p-4"><span className="font-semibold">Fast deployment:</span> modular, crane-lite install options</li>
        </ul>
      </div>
    </section>
  )
}

function Solutions(){
  return (
    <section id="solutions" className="mx-auto max-w-7xl px-4 py-16">
      <h3 className="text-2xl font-bold">Where Mana Makani fits first</h3>
      <p className="mt-2 text-slate-600">Start focused, win repeatable use-cases, scale island-wide.</p>
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <Card icon={<Building2 className="h-5 w-5"/>} title="Critical facilities">Hospitals, data rooms, and campuses needing on-site renewables with black-start options.</Card>
        <Card icon={<Factory className="h-5 w-5"/>} title="Industrial & ports">Reduce diesel reliance for yards, cold storage, and shore power.</Card>
        <Card icon={<ShieldCheck className="h-5 w-5"/>} title="Defense & remote sites">Microgrid-ready units for DoD bases, training ranges, and island communities.</Card>
      </div>
    </section>
  )
}

function Partners(){
  return (
    <section id="partners" className="mx-auto max-w-7xl px-4 py-16">
      <div className="rounded-2xl bg-gradient-to-br from-cyan-50 to-sky-50 border border-sky-100 p-6 md:p-10">
        <h3 className="text-2xl font-bold">Licensing & partnerships</h3>
        <p className="mt-3 text-slate-600">Mana Makani operates under a licensing agreement with Native Wind Energy and is building a local coalition of engineering firms, fabricators, utilities, and research labs.</p>
        <ul className="mt-6 grid md:grid-cols-2 gap-3 text-sm">
          <li className="rounded-xl border p-4">Hawai‘i fabricators & EPCs for rapid prototyping and installs</li>
          <li className="rounded-xl border p-4">University & lab partners for aerodynamic and grid testing</li>
          <li className="rounded-xl border p-4">Utility & CCA pilots to validate LCOE and interconnects</li>
          <li className="rounded-xl border p-4">Defense partners for resilient microgrid deployments</li>
        </ul>
      </div>
    </section>
  )
}

function About(){
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-16">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div>
          <h3 className="text-2xl font-bold">About Mana Makani</h3>
          <p className="mt-3 text-slate-600">We’re a Hawai‘i-based renewables venture focused on wind technologies tailored to the realities of island grids: salt air, variable terrain, and high energy costs. Our mission is simple: local jobs, local power, lower costs.</p>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex items-start gap-3"><Leaf className="mt-0.5 h-4 w-4"/> Community-first development and permitting</li>
            <li className="flex items-start gap-3"><Wind className="mt-0.5 h-4 w-4"/> Scalable units from pilot microgrids to campus-scale</li>
            <li className="flex items-start gap-3"><PlugZap className="mt-0.5 h-4 w-4"/> Designed to integrate with PV + storage</li>
          </ul>
        </div>
        <div className="rounded-2xl bg-white shadow ring-1 ring-slate-200 p-6">
          <h4 className="font-semibold">Brand starter kit</h4>
          <div className="mt-4 grid grid-cols-5 gap-2">
            {["#0ea5e9","#06b6d4","#0891b2","#164e63","#f0f9ff"].map((c)=> <div key={c} className="h-12 rounded-xl border" style={{background:c}}/>) }
          </div>
          <p className="mt-4 text-xs text-slate-500">Palette draft: oceanic blues & turquoise. Replace with final brand when ready.</p>
        </div>
      </div>
    </section>
  )
}

function Subscribe(){
  return (
    <section id="subscribe" className="mx-auto max-w-3xl px-4 py-16">
      <div className="rounded-2xl bg-white shadow ring-1 ring-slate-200 p-6 md:p-10">
        <h3 className="text-2xl font-bold">Be first to hear about pilots & demos</h3>
        <p className="mt-2 text-slate-600">Drop your email and we’ll send occasional updates. No spam, ever.</p>
        <form className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]" action="https://formspree.io/f/your-id" method="POST">
          <input type="email" name="email" required placeholder="you@company.com" className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-sky-500"/>
          <button className="rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white hover:bg-sky-700 inline-flex items-center justify-center">Join list <ArrowRight className="ml-2 h-4 w-4"/></button>
        </form>
        <p className="mt-3 text-xs text-slate-500">Swap Formspree with ConvertKit/Mailchimp when ready.</p>
      </div>
    </section>
  )
}

function Contact(){
  return (
    <section id="contact" className="mx-auto max-w-3xl px-4 pb-20">
      <div className="rounded-2xl bg-gradient-to-br from-white to-sky-50 border border-sky-100 p-6 md:p-10">
        <h3 className="text-2xl font-bold">Contact</h3>
        <div className="mt-4 grid md:grid-cols-2 gap-6 text-sm">
          <div>
            <p className="font-semibold">General</p>
            <p>info@manawindenergy.com</p>
            <p className="mt-3 font-semibold">Partnerships</p>
            <p>partners@manawindenergy.com</p>
          </div>
          <div>
            <p className="font-semibold">Location</p>
            <p>Honolulu, Hawai‘i</p>
            <p className="mt-3 font-semibold">Social</p>
            <p>LinkedIn • X • Instagram (optional)</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer(){
  return (
    <footer className="border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-8 text-sm text-slate-600 flex flex-col sm:flex-row items-center justify-between">
        <p>© {new Date().getFullYear()} Mana Makani. All rights reserved.</p>
        <div className="mt-2 sm:mt-0 flex items-center gap-4">
          <a className="hover:text-sky-700" href="#">Privacy</a>
          <a className="hover:text-sky-700" href="#">Terms</a>
        </div>
      </div>
    </footer>
  )
}

function Feature({icon, title, children}:{icon: React.ReactNode; title: string; children: React.ReactNode}){
  return (
    <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 p-6">
      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700">{icon}</div>
      <h4 className="mt-4 font-semibold">{title}</h4>
      <p className="mt-2 text-slate-600 text-sm">{children}</p>
    </div>
  )
}

function Card({icon, title, children}:{icon: React.ReactNode; title: string; children: React.ReactNode}){
  return (
    <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 p-6">
      <div className="flex items-center gap-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">{icon}</div>
        <h4 className="font-semibold">{title}</h4>
      </div>
      <p className="mt-3 text-slate-600 text-sm">{children}</p>
    </div>
  )
}

function Diagram(){
  return (
    <svg viewBox="0 0 600 400" className="w-full h-full" aria-label="Conceptual wind-to-power diagram">
      <defs>
        <linearGradient id="mmgrad" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#0ea5e9"/>
          <stop offset="100%" stopColor="#06b6d4"/>
        </linearGradient>
      </defs>
      {[...Array(6)].map((_,i)=> (
        <path key={i} d={`M 20 ${60 + i*24} C 120 ${30 + i*24}, 200 ${90 + i*24}, 300 ${60 + i*24}`} fill="none" stroke="url(#mmgrad)" strokeWidth="3" opacity={0.8}/>
      ))}
      <rect x="310" y="80" width="90" height="240" rx="16" fill="#0ea5e9" opacity="0.15" stroke="#0ea5e9"/>
      <text x="355" y="210" textAnchor="middle" className="fill-slate-700" fontSize="12">turbine</text>
      <rect x="420" y="150" width="140" height="60" rx="10" fill="#06b6d4" opacity="0.2" stroke="#06b6d4"/>
      <text x="490" y="185" textAnchor="middle" className="fill-slate-700" fontSize="12">inverter & controls</text>
      <g>
        <path d="M 560 180 l 18 -8 l -8 18 l 18 -8 l -8 18" stroke="#0891b2" strokeWidth="3" fill="none"/>
      </g>
    </svg>
  )
}

function LogoMark(){
  return (
    <div className="relative h-10 w-10">
      <svg viewBox="0 0 64 64" className="h-10 w-10">
        <defs>
          <linearGradient id="lg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#0ea5e9"/>
            <stop offset="100%" stopColor="#06b6d4"/>
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="30" fill="url(#lg)" opacity="0.15"/>
        <path d="M8 30 C 20 20, 28 20, 40 28" stroke="#0ea5e9" strokeWidth="3" fill="none" strokeLinecap="round"/>
        <path d="M12 38 C 24 28, 32 28, 44 36" stroke="#06b6d4" strokeWidth="3" fill="none" strokeLinecap="round"/>
        <path d="M26 44 l 6 -14 l 6 10 l 6 -12" stroke="#0891b2" strokeWidth="3" fill="none"/>
      </svg>
      <span className="absolute -bottom-1 -right-1 text-[10px] font-bold text-sky-700">MM</span>
    </div>
  )
}
```

## public/og.jpg
- Placeholder Open Graph image (1200×630). Replace with your logo/visual.

## public/favicon.ico
- Any square 32×32/48×48 icon for now.

---

# Deploy to Vercel — Steps
1) **Create repo** (GitHub). Copy files above.
2) **Vercel → Add New → Project** → import repo.
3) **Build settings**: Framework = Next.js (auto). No env vars needed yet.
4) **Add domain**: `manawindenergy.com` **and** `www.manawindenergy.com`.
5) Set primary = apex. Add redirect `www → apex` in Vercel (Project → Domains → Redirects → `www.manawindenergy.com` → `https://manawindenergy.com/`).

# IONOS DNS → Vercel
- **A (apex)**: `@` → **76.76.21.21**
- **CNAME (www)**: `www` → **cname.vercel-dns.com**
- Keep only these for the website. Remove any conflicting A/AAAA/CNAME for root or www.

# Google Workspace (Email)
1) In Google Admin, start domain setup for **manawindenergy.com** and copy **MX** records.
2) In IONOS DNS, create these **MX** (delete others):
```
Priority 1   ASPMX.L.GOOGLE.COM
Priority 5   ALT1.ASPMX.L.GOOGLE.COM
Priority 5   ALT2.ASPMX.L.GOOGLE.COM
Priority 10  ALT3.ASPMX.L.GOOGLE.COM
Priority 10  ALT4.ASPMX.L.GOOGLE.COM
```
3) **SPF (TXT @)**: `v=spf1 include:_spf.google.com ~all`
4) **DKIM**: In Google Admin → Authenticate email → Generate 2048-bit → add the TXT selector in IONOS. Then click **Start Authentication**.
5) **DMARC (TXT at _dmarc)**: `v=DMARC1; p=quarantine; rua=mailto:dmarc@manawindenergy.com; adkim=s; aspf=s; pct=100`

# Nice-to-haves after launch
- **Analytics**: add Plausible or GA4.
- **SEO**: Swap `metadata` in `layout.tsx` once you send the final logo/tagline; replace `/public/og.jpg`.
- **Forms**: Replace Formspree action with ConvertKit/Mailchimp endpoint.
- **Performance**: Run Lighthouse; we’re already lightweight.
- **Legal**: Add `/privacy` and `/terms` routes later; footer links are placeholders.

# Hand-off checklist for Jimmy
- [ ] Logo (SVG/PNG) + brand hex values
- [ ] Final emails to publish in Contact (info@, partners@)
- [ ] Any named partners/pilots to feature
- [ ] Confirm whether we want `www` canonical or apex (I recommend apex)

— End of scaffold —
