# Supadata Replay

Remember one word from a YouTube video? Find each caption containing it and jump back to the start of that line. Useful for replaying pronunciation or checking a quote in context.

[Read the tutorial](https://xxl-13.github.io/supadata-replay/TUTORIAL.html) · [Watch the walkthrough](https://xxl-13.github.io/supadata-replay/) · [Try the example result](https://youtu.be/jNQXAC9IVRw?t=1)

## Try it

Use Node.js 22+ and npm. Save your own key in a local file named `.env` as `SUPADATA_API_KEY=your_key_here`. Keep it private.

```sh
npm ci
npm test
node --env-file=.env cli.js jNQXAC9IVRw elephants
```

```text
00:01  All right, so here we are, in front of the elephants
https://youtu.be/jNQXAC9IVRw?t=1
```

Replace the ID and quote multiword searches. Each run of the CLI requests existing captions through the Supadata JavaScript SDK and can consume API credits. Tests run offline. Matching ignores case and stays within one caption. Timing follows the caption track, so you may hear a few words before the match.

[Powered by Supadata](https://supadata.ai/r/WD0688TG) · Personal referral link. The author may receive Supadata credits for publishing this project, tutorial and video.
