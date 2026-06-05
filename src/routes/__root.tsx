import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import * as React from 'react'
import type { QueryClient } from '@tanstack/react-query'
import appCss from '~/styles/app.css?url'

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: "Cassidy's Plumbing & Heating | Trusted Plumbing & Heating in Anchorage, AK",
      },
      {
        name: 'description',
        content: "Anchorage's reliable plumbing and heating contractor. Water heater installation, boiler repair, plumbing services, and more. Licensed, trusted, and local. Call (907) 522-8126.",
      },
      {
        name: 'keywords',
        content: 'plumbing anchorage ak, plumber near me, water heater installation anchorage, boiler repair anchorage, heating contractor anchorage, plumbing repair',
      },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.ico' },
      { rel: 'canonical', href: 'https://cassidysplumbing.com' },
    ],
  }),
  notFoundComponent: () => <div>Route not found</div>,
  component: RootComponent,
})

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
