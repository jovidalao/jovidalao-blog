---
title: '我是如何利用 AI 学习英语的'
description: '分享我利用 AI 学习英语的三个阶段：从备忘录里的 Prompt 到 Agent Skills，再到使用 Hermes Agent 实现听说读写的全方位练习。'
pubDate: '2026-05-04'
heroImage: '../../../assets/claude-hero.jpg'
---

## 第一阶段：用备忘录保存 Prompt

最早的时候，我会根据自己的需求直接和 AI 对话——不管是纠正语法、提供例句，还是做场景模拟。遇到效果不错的对话，我就让它把刚才的设定总结成一段 Prompt，保存在备忘录里，下次直接复制进去就能进入状态。

后来 ChatGPT、Claude 和 Gemini 陆续上线了对话收藏与置顶功能。把常用的练习对话直接置顶，点进去就能接着练，比翻备忘录复制 Prompt 方便了不少。不过到这个阶段为止，练习还主要停留在读和写上，很难串联起更完整的学习流程。

![cleanshot-1.png](../../../assets/cleanshot-1.png)

## 第二阶段：使用 Agent Skills

2025 年 10 月 16 日，Anthropic 发布了 Agent Skills。我把自己的几个核心练习需求封装成 Skills，配合 Claude Code 使用——不再需要翻找对应的 Prompt 或历史对话，只要输入一句指令，Claude Code 就能明白我想调起哪一项练习，随时随地都能开始。

更重要的是，Claude Code 可以直接读写本地文件。我平时用 Obsidian 记笔记，于是让 Skill 直接读写本地的 Obsidian 目录，自动记下每次练习中的语法错误、新学到的词组和地道例句。

再后来，Claude 的 Mac 客户端和 iOS 客户端也支持了调用 Skills。但在手机上依然有个痛点：iOS 客户端无法直接读写本地文件，想要把练习内容沉淀进笔记库，还是得回到 Mac 上。

![IMG_3892.jpg](../../../assets/IMG_3892.jpg)

## 第三阶段：使用 OpenClaw / Hermes Agent

为了在手机和电脑上都能随时对话并自动记录，我开始在自己的家庭 Linux NAS 上部署服务端 Agent，通过 Telegram 直接在任何设备上和它对话。

我最先装的是 OpenClaw，后来切换到了 Hermes Agent。OpenClaw 大量采用 Vibe Coding 开发，随着项目规模膨胀，稳定性问题越来越明显，GitHub 上积压了 3,000 多个 PR，已经超出了人类维护者能有效把控的边界。相比之下，Hermes Agent 提供了类似的能力，但服务端运行更加可靠。我把之前写好的 Skills 直接迁移过去，不仅随时随地都能找它练习，所有练习记录也会直接写进服务器端的 Obsidian 目录。

服务器端的 Obsidian 怎么和手头的设备同步？我用 Syncthing 把服务端与 Mac、Windows、安卓平板上的 Obsidian 目录实时同步，再通过 iCloud 让 Mac 和 iPhone 的 Obsidian 目录保持同步。平时想要微调某个 Skill，也只需要在和 Hermes Agent 的对话里直接交代几句就能改好。

为了让练习不止停留在文字上，我还给它接入了 Soniox 的语音转文字（STT），以及 Gemini 2.5 Flash TTS 和 MiMo 2.5 TTS 文字转语音。因为这两个 TTS 都基于大模型，可以直接通过 Prompt 指定口音——我让它全程使用澳大利亚口音朗读。

同时，在 Hermes Agent 里除了按 Skill 专项练习，还可以设定全局规则。比如我设了一条规则：只要我用英文和它说话，它就先纠正我的语法，再给出一句地道的澳洲日常表达，接着回答我的问题，最后用澳洲口音把回复读出来。这样在日常闲聊中，就能把听说读写自然地串在一起。

![cleanshot-2.png](../../../assets/cleanshot-2.png)
