# anvil-demo-chatbot

Reference target for [Anvil](https://github.com/shawnpetros/anvil) demos. A minimal chat UI that does NOT call a real LLM. Streaming is faked via a generator function so the agent can work offline with zero API setup.

## What's here

- Vite + React 18 + TypeScript + Tailwind.
- Three source files of behavior: `App.tsx`, `fakeStream.ts`, `mockMessages.ts`. Plus `types.ts`.
- A fake stream function that yields tokens every 30ms, so responses feel real.
- A mock conversation pre-loaded so the screen has visual life on first paint (user sent, assistant done, user sent, assistant streaming).
- A `New chat` button that resets to empty state.

## What's NOT here (yet)

This is the baseline. Demo tickets layer features on top. The first such ticket: "add suggested conversation starters above the chat input." When that lands, the empty state should show a row of clickable starter chips that populate the input and auto-send.

## Run it

```bash
pnpm install
pnpm dev
```

Then open http://127.0.0.1:5173.

## Workflow

This repo carries a `WORKFLOW.md` for [OpenAI Symphony](https://github.com/openai/symphony). Symphony picks up tickets in the configured Linear project that carry the `anvil-demo` label, builds against this repo, and opens a PR. Anvil reviews the PR diff at the `Adversarial Review` state.

## License

MIT.
