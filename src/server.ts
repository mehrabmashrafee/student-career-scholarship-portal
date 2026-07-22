import { readFileSync } from 'fs'
import { resolve } from 'path'
import { fileURLToPath } from 'url'

const __dirname = resolve(fileURLToPath(import.meta.url), '..')

let indexHtml: string | null = null

export default {
  fetch(request: Request) {
    if (!indexHtml) {
      try {
        indexHtml = readFileSync(resolve(__dirname, '..', 'index.html'), 'utf-8')
      } catch (error) {
        return new Response('<!DOCTYPE html><html><body>Error loading index.html</body></html>', {
          status: 500,
          headers: { 'Content-Type': 'text/html' },
        })
      }
    }

    return new Response(indexHtml, {
      status: 200,
      headers: { 'Content-Type': 'text/html' },
    })
  },
}
