---
title: 'How I Learn English with AI'
description: 'My three stages of learning English with AI: from prompts saved in Notes, to Agent Skills, to an always-on Hermes Agent for listening, speaking, reading, and writing.'
pubDate: '2026-05-04'
heroImage: '../../../assets/claude-hero.jpg'
---

## Stage One: Saving Prompts in Notes

In the beginning, I simply chatted with AI whenever I needed help — correcting grammar, asking for example sentences, or role-playing a situation. Whenever a conversation worked particularly well, I asked the model to distil our setup into a reusable prompt and saved it in Apple Notes so I could paste it into a fresh chat next time.

Later, ChatGPT, Claude, and Gemini all added ways to pin or bookmark conversations. Keeping my go-to practice threads pinned at the top of the sidebar was much smoother than copying prompts out of Notes. Even so, practice at this stage was still limited to reading and writing, with no way to tie everything together into a lasting workflow.

![cleanshot-1.png](../../../assets/cleanshot-1.png)

## Stage Two: Agent Skills

On October 16, 2025, Anthropic introduced Agent Skills. By packaging my core practice routines into Skills and running them in Claude Code, I no longer had to hunt for a prompt or scroll back to an old thread. A single short command was enough for Claude Code to know which practice mode to start.

Even better, Claude Code can read and write local files. Since I keep my notes in Obsidian, I set up my Skills to write straight into my local Obsidian vault — logging mistakes from each session alongside new phrases and example sentences worth keeping.

Before long, the Claude Mac and iOS apps also gained support for Skills. The catch was on mobile: the iOS app couldn't read or write local files in my vault, which meant any practice I wanted recorded still had to happen on my Mac.

![IMG_3892.jpg](../../../assets/IMG_3892.jpg)

## Stage Three: OpenClaw and Hermes Agent

To practise from any device — phone or computer — while keeping a single learning log, I moved my agent to a Linux home NAS and talked to it through Telegram.

I started with OpenClaw and later switched to Hermes Agent. OpenClaw grew rapidly through vibe coding, and as the codebase ballooned — with more than 3,000 open pull requests on GitHub — its stability suffered beyond what human maintainers could reasonably wrangle. Hermes Agent offered a similar server-side architecture with far better reliability. I brought my existing Skills over, so I could practise from anywhere while the agent wrote every session's notes straight into the Obsidian vault on my server.

To keep that vault in sync across devices, I use Syncthing between the server, my Mac, my Windows PC, and my Android tablet, and iCloud to sync between my Mac and iPhone. Whenever a Skill needs tweaking, I can adjust it in plain language right inside the chat with Hermes Agent.

To move beyond text, I wired up Soniox for speech-to-text and Gemini 2.5 Flash TTS alongside MiMo 2.5 TTS for speech synthesis. Because both TTS models are LLM-based, they take style prompts — so I instructed mine to speak with an Australian accent, turning every chat into listening and speaking practice as well.

Beyond dedicated Skills, Hermes Agent also lets me set standing rules across all conversations. Mine is simple: whenever I message it in English, it first corrects my grammar, then suggests a natural Australian phrasing, answers my question, and finally reads its reply aloud in an Australian accent — weaving listening, speaking, reading, and writing into every exchange.

![cleanshot-2.png](../../../assets/cleanshot-2.png)
