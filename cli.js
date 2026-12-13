import { matches, captions } from './replay.js'

const [id, term] = process.argv.slice(2)
try {
  matches([], term, id)
  const rows = await captions(id, process.env.SUPADATA_API_KEY)
  const hits = matches(rows, term, id)
  console.log(hits.join('\n\n') || 'No matching captions.')
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
