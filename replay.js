import { Supadata } from '@supadata/js'

export function matches(content, term, id) {
  if (!/^[\w-]{11}$/.test(id)) throw Error('Expected an 11-character YouTube ID')
  if (!term?.trim()) throw Error('Enter a search term')
  const query = term.trim().toLowerCase()
  return content.flatMap(({ text, offset }) => {
    if (!Number.isFinite(offset) || offset < 0 || typeof text !== 'string') return []
    const line = text.replace(/\s+/g, ' ').trim()
    if (!line.toLowerCase().includes(query)) return []
    const t = Math.floor(offset / 1000)
    const clock = [Math.floor(t / 60), t % 60].map(n => String(n).padStart(2, '0')).join(':')
    return [clock + '  ' + line + '\nhttps://youtu.be/' + id + '?t=' + t]
  })
}

export async function captions(id, apiKey) {
  if (!apiKey) throw Error('Set SUPADATA_API_KEY')
  const sdk = new Supadata({ apiKey })
  const result = await sdk.transcript({
    url: 'https://www.youtube.com/watch?v=' + id,
    mode: 'native',
    text: false
  }).catch(() => { throw Error('Request failed. Check the key, connection and caption availability.') })
  if (!Array.isArray(result.content)) throw Error('No timed captions returned')
  return result.content
}
