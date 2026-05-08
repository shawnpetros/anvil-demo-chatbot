import type { Message } from "./types";

export const MOCK_CONVERSATION: Message[] = [
  {
    id: "m1",
    role: "user",
    text: "What is Anvil and how does it fit into the agent loop?",
    status: "sent",
  },
  {
    id: "m2",
    role: "assistant",
    text: "Anvil is an adversarial pre-PR reviewer. It plugs into OpenAI Symphony's workflow as a new Linear state called `Adversarial Review`, sitting between `In Progress` and `Human Review`.\n\nWhen the builder finishes its work and transitions the issue to `Adversarial Review`, Anvil polls Linear, picks up the issue, runs a cross-model audit on the diff, and either passes the issue forward to `Human Review` or kicks it back to `Rework` with findings posted as a comment.",
    status: "done",
  },
  {
    id: "m3",
    role: "user",
    text: "Is the reviewer model configurable?",
    status: "sent",
  },
  {
    id: "m4",
    role: "assistant",
    text: "Yes. The persona is a markdown file with YAML frontmatter at `templates/reviewer.md`. Swap the `agent_command` (claude or codex), the `model_hint`, or the prompt body without",
    status: "streaming",
  },
];
