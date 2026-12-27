// Serves the build the way Render does: an unknown address gets 404.html, with status 404.
import { readFileSync } from 'node:fs'
import { createServer } from 'node:http'

import sirv from 'sirv'

const ROOT = 'build/client'
const port = process.env.PORT ?? 4173

const serve = sirv(ROOT, {
  onNoMatch: (_, response) => {
    response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
    response.end(readFileSync(`${ROOT}/404.html`))
  },
})

createServer(serve).listen(port, () => console.log(`http://localhost:${port}`))
