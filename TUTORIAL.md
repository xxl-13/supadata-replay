---
title: Find a spoken word in a YouTube video with Supadata
layout: default
---
# Find a spoken word in a YouTube video with Supadata and Node.js

Suppose you are learning English and want to hear how someone says “in front of” in a real conversation. You remember that the speaker was talking about elephants. You could drag the playhead around until you recognize the scene. Instead, use the word you remember to build a link to the line you want to practice.

We will write a small command line tool that accepts a YouTube video ID and a search term. It will print the matching captions and one replay link per match. You can [open the finished example](https://youtu.be/jNQXAC9IVRw?t=1) before installing anything.

## Get the example running

Install Node.js 22 or newer and open a terminal. Clone the [source repository](https://github.com/xxl-13/supadata-replay) and run the offline tests first. These tests check the timestamp conversion and show how the search behaves when a caption is malformed.

```sh
git clone https://github.com/xxl-13/supadata-replay.git
cd supadata-replay
npm ci
npm test
```

For a live search, get an API key from [Supadata](https://supadata.ai/r/WD0688TG). This is a personal referral link and the author may earn credits for publishing this guide. Create a file called `.env` in the project directory. Put the following line in it, replacing the placeholder with your own key. The repository ignores this file. Leave it out of screenshots and bug reports too.

```text
SUPADATA_API_KEY=your_key_here
```

Try the following command once. Each live search can consume API credits. The first argument comes from the part after the equals sign in a standard YouTube watch URL. The second argument is the word you remember.

```sh
node --env-file=.env cli.js jNQXAC9IVRw elephants
```

Here is the result from a live run of the example.

```text
00:01  All right, so here we are, in front of the elephants
https://youtu.be/jNQXAC9IVRw?t=1
```

Notice how the link starts a little before the word we searched for. That extra context is useful for listening practice. You can hear the rhythm of the whole expression before trying to repeat it yourself.

## Keep the timing information

Open `replay.js` and look at the request inside the captions function. Here is the essential part, which you can also use in your own JavaScript module.

```js
import { Supadata } from '@supadata/js'

const sdk = new Supadata({ apiKey: process.env.SUPADATA_API_KEY })
const result = await sdk.transcript({
  url: 'https://www.youtube.com/watch?v=jNQXAC9IVRw',
  mode: 'native',
  text: false
})
if (!Array.isArray(result.content)) throw Error('Expected timed captions')
```

The native setting asks for existing captions. If a video has no accessible caption track, try another video that has one. Keeping text mode off gives us individual chunks with offsets. Joining everything into a paragraph at this point would throw away the association between each line and its position in the recording.

## Search locally and build replay links

The simplest search is a case insensitive substring comparison. Trim the query first because a stray space from a copy operation can hide a perfectly good match. Reject an empty query because every string contains the empty string. Collapse repeated whitespace in the caption so a line break between two words behaves like a space.

```js
const query = 'in front of'
for (const { text, offset } of result.content) {
  const line = text.replace(/\\s+/g, ' ').trim()
  if (!line.toLowerCase().includes(query.toLowerCase())) continue
  const seconds = Math.floor(offset / 1000)
  console.log(line, 'https://youtu.be/jNQXAC9IVRw?t=' + seconds)
}
```

The offset is measured in milliseconds. A caption that starts at 61,999 milliseconds begins just before the clock reaches one minute and two seconds. Rounding to the nearest second could clip the first sound. Flooring gives us 61 seconds, which preserves the beginning. Use the full number of seconds in the link even when you display minutes and seconds to the reader.

## Test the tricky parts without another request

To try several searches on the same data, call the exported matching function with a small array. Save this snippet as `practice.js` beside the other files and run `node practice.js`. The captions below are invented to make the boundary easy to see.

```js
import { matches } from './replay.js'
const rows = [
  { text: 'Two chairs', offset: 61999 },
  { text: 'by the window', offset: 63000 }
]
for (const term of ['CHAIRS', 'chairs by']) {
  console.log(term, matches(rows, term, 'jNQXAC9IVRw'))
}
```

The first search finds a line at 01:01. The second returns an empty array because the phrase crosses a caption boundary. If that happens during practice, search for the most distinctive word in the phrase and listen through the next line. For a longer study session, fetch the captions once and pass the same array to the matching function for each new term. That keeps the remaining searches local and lets you spend your time listening.

## Turn a match into a listening exercise

Pick one replay link and cover the printed caption. Play the line once at normal speed and write down what you heard. Compare your notes with the caption, then replay the same link while reading along. If the audio and the text disagree, trust your ears and check the surrounding sentences. Captions can contain mistakes, especially with names and short connecting words. Keep the link beside your notes so you can revisit the exact moment tomorrow.
