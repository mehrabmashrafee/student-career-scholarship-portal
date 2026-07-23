import { QueryClient } from '@tanstack/react-query'
import { createRouter, type Router } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
})

let router: Router | undefined

export function getRouter() {
  if (!router) {
    router = createRouter({
      routeTree,
      context: {
        queryClient,
      },
    })
  }
  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
