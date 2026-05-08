const CANNED_REPLIES: string[] = [
  "Anvil polls Linear for tickets in the `Adversarial Review` state, runs a cross-model audit on the diff, and either passes the issue forward to `Human Review` or kicks it back to `Rework` with findings posted as a comment.\n\nThe persona is just a markdown file with YAML frontmatter, so swapping models or providers does not require touching the binary.",
  "Cross-model review is the headline. If Codex built it, Claude reviews. If Claude built it, Codex reviews. The reviewer runs in a fresh session with no visibility into the build's reasoning, so it cannot confirm its own assumptions.",
  "Symphony orchestrates. Anvil reviews. Smithy is the opinionated fork that bundles both with a few extra opinions: Linear OAuth identity, label-gated autonomous merge, max-retry circuit breaker. Pick whichever shape fits your team.",
  "Yes. The reviewer subprocess writes `REVIEW.md` to the workspace and exits. Anvil owns every Linear write: state moves, comments, labels. The agent never touches the tracker.",
];

export function pickReply(): string {
  return CANNED_REPLIES[Math.floor(Math.random() * CANNED_REPLIES.length)]!;
}

export async function* fakeStream(
  text: string,
  chunkMs = 30,
): AsyncGenerator<string> {
  const tokens = text.match(/\S+\s*|\s+/g) ?? [text];
  for (const tok of tokens) {
    await new Promise((r) => setTimeout(r, chunkMs));
    yield tok;
  }
}
