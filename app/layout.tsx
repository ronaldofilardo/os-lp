import type { Metadata, Viewport } from 'next'
import { Manrope, Source_Sans_3, JetBrains_Mono } from 'next/font/google'
import { SITE } from '@/config/site'
import { JsonLd } from '@/common/JsonLd'
import { buildOrganizationSchema, buildWebSiteSchema } from '@/lib/schemas'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: `${SITE.name} — ${SITE.tagline}`,
  description: SITE.description,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.name }],
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/favicon-48.png',
    apple: '/apple-touch-icon.png',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.shortDescription,
    url: SITE.domain,
    siteName: SITE.name,
    type: 'website',
    locale: 'pt_BR',
    images: [
      {
        url: SITE.ogImage,
        width: 1200,
        height: 630,
        alt: `${SITE.name} — Sistemas Sob Medida & Automação Inteligente`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.shortDescription,
    images: [SITE.ogImage],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
  themeColor: '#f8fafc',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>): React.JSX.Element {
  return (
    <html lang={SITE.lang} className={`light ${manrope.variable} ${sourceSans.variable} ${jetbrainsMono.variable}`}>
      <head>
        <noscript>
          <style>{'.reveal{opacity:1;transform:none}'}</style>
        </noscript>
        <link rel="describedby" href="/llms.txt" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&icon_names=add,airplanemode_active,alt_route,architecture,arrow_back,arrow_forward,arrow_outward,article,assignment,autorenew,badge,bolt,business,cable,call,cancel,chat,check,check_circle,close,code,compare_arrows,content_copy,credit_card,database,delete,description,domain,download,draw,edit,edit_off,expand_more,fact_check,folder,folder_off,forum,gavel,group,groups,handshake,health_and_safety,hearing,history,history_toggle_off,home,hub,hub_off,info,inventory_2,layers,link_off,location_city,location_on,lock,mail,menu,notifications,open_in_new,pause,person,person_add,person_check,play_arrow,public,query_stats,rocket_launch,route,rule,schedule,science,search_check,security,shield_lock,spellcheck,summarize,support_agent,swap_horiz,sync,terminal,timer,troubleshoot,verified,verified_user&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#f8fafc] text-slate-900 font-sans text-body-md flex flex-col min-h-screen antialiased">
        <JsonLd data={buildOrganizationSchema()} />
        <JsonLd data={buildWebSiteSchema()} />
        {children}
      </body>
    </html>
  )
}
