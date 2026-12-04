---
title: "大專生 & Paper"
date: "2025-07-08"
category: "School"
description: "大專生研究計畫 & Paper in HCIS Lab 的一些小心得。"
keywords: ["Paper", "大專生", "Research", "Stanley", "Stanley Shen"]
lang: "zh-Hant"
legacyId: 3
---

## 前情提要

我的專題做的是機器人 @ [HCIS LAB](https://sites.google.com/site/yitingchen0524/hcis-lab)，指導教授是陳奕廷教授，以下簡稱 YT。

## Links

- **Source code** — [HCIS-Lab/Affordance-Guided-Self-Consistent-MLLM](https://github.com/HCIS-Lab/Affordance-Guided-Self-Consistent-MLLM)
- **Project Page & Paper** — [Project Page](https://hcis-lab.github.io/Affordance-Guided-Self-Consistent-MLLM/)

## 時程

| 時間 | 里程碑 |
| --- | --- |
| 2023.07 | 開始專題 |
| 2024.01 | 申請大專生 |
| 2024.07 | 開始大專生 + 弄論文 |
| 2025.03 | 投稿 IROS |

## 大專生

國科會大專生計畫算是蠻多專題生會申請的，其實最主要要做的事就是把專題做的事好好整理出計畫和報告。一個月補助 $6,000，但因為我跟我隊友一起申請的，所以一個月就是拿 $3,000。除了補助之外其實還申請了 $10,000 的雜支項，本來想把儲 OpenAI API 的錢報掉，但因為要報帳的時候在忙論文，忙完才發現時間過了 (my bad…)，所以就沒領到。

## 論文

### 起因

那時候 YT 就問我們說我們都花了那麼多時間來做大專生，要不要試著寫 paper 去投 conference or workshop。那時候我們就 say yes，然後開始認真做研究，paper 寫完後就直接拿去交大專生研究計畫。

### 過程

我跟我隊友的分工大概是：

- **我**
  - 讀 + 寫 paper
  - implement method
- **隊友**
  - 處理各種 env. 的毛病
  - implement method

這算是大概的分工，其實兩個人大部分都有處理到所有 task，大概是自己的 70% + 隊友的 30% 吧。

### 投稿

我們其實最一開始目標只有大 conference 的 workshop，結果不知道為什麼寫著寫著就跑去投 conference 了。投了 [2025 IEEE IROS](https://www.iros25.org/)，算是 IEEE 三大 robotics conference 之一，A 級頂級 conference。

結果就不意外的被 reject，我只能說我覺得大部分講的點都很有道理，畢竟 limited novelty 好像是投頂級期刊時我們這種小菜雞會面對的問題，只能就繼續投菜一點的會嘍（如果我有空的話）。

順便附上 reviewer 們的指教：

<details>
<summary>Reviewer 1 (IROS 2025 submission 4450)</summary>

```text
Reviewer 1 of IROS 2025 submission 4450

Comments to the author

This paper focuses on the application of Multimodal Large
Language Models (MLLMs) in food preparation task planning.
It addresses challenges like cross-modal distraction and
geometric feasibility and proposes an effective approach to
improve MLLM performance.

### Core Methodology
The paper's core methodology is centered around a
three-staged planning pipeline for food preparation task
planning using MLLMs. First, in the MLLM Planning stage,
zeroshot CoT prompting is employed to generate subgoal
explanations and descriptions before deciding on the final
skill sequence, enhancing its reasoning ability. Next,
Self-Consistency verification resolve conflicts and
stabilize skill selection. Finally, Skill Affordance and
Replanning focus on geometric feasibility. If an infeasible
skill is chosen, replanning is triggered with the help of
structured feedback from the affordance module, improving
the MLLM's awareness of geometric constraints.

### Core Contributions
The paper makes several key contributions. It constructs a
unique dataset for food preparation task planning, which
includes five categories of tasks. This dataset is used to
comprehensively evaluate various robotic capabilities such
as semantic reasoning, quantity estimation, and collision
avoidance. Secondly, it adapts CoT with Self - Consistency
to closed - loop task planning. This adaptation mitigates
the reasoning loss caused by cross - modal distractions,
making the MLLM more robust. Finally, the paper builds
action preconditions with predicates. This enables the MLLM
to consider geometric feasibility during task planning,
ensuring that the planned actions are physically executable
in the given environment.

The good part of the paper is that, it provides a good
figure demonstrating the whole pipeline, and it provides
prompt examples and skill definitions, but there also exist
major limitations in this paper:

1. The paper only work with existing LLMs, without any
training or even finetuning. This makes the work much less
useful, as prompt engineering cannot be a novel thing today
2. The experiment makes me confused. Naive LLM works better
than naive MLLM? How can an agent accomplish a task without
perception of the world? The author should further clarify
what is the experiment setting for evaluating naive LLM
(input, prompts, etc).
3. Lack of novelty and generalizability: the paper proposed
nothing new to solve the task planning in food preparation.
Self-consistency and skill deconstruction are well-explored
techniques, geometric feasiblity validation is also basic
in robotics field. The whole pipeline only works for food
preparation tasks, and it's only tested in the simulated
environment in IsaacGym. The author should conduct more
experiments under more diverse settings.

Overall, the paper is written with good quality, but it
lacks novel approach designs or training know-hows. It's
also short with only around 5 pages of content. It's under
the borderline of IROS in my opinion.

### Pros
1. Comprehensive Problem Solving: Addresses two key
challenges, cross-modal distraction and geometric
feasibility, which are crucial for practical application of
MLLMs in robotics. The proposed approach combines multiple
techniques to effectively improve MLLM performance in food
preparation tasks.
2. Effective Evaluation: The construction of a
dedicated dataset with diverse task categories provides a
comprehensive way to evaluate MLLMs. The comparison with
multiple baselines clearly demonstrates the superiority of
the proposed method, offering valuable insights into
different approaches.
3. Practical Significance: The research has practical
implications for real - world applications, such as service
robots in food - related industries. It helps robots better
understand and execute natural language instructions in
complex environments.

### Cons
1. Simplified Control Policies: Relies on simplified
policies, which limits task diversity. For example, the
scooping policy cannot specify quantities, restricting the
scope of tasks the robot can handle.
2. Dependence on Object Detection: Assumes a reliable
object detector but does not account for detector failures.
This may lead to mismatches between semantic input and
visual observations, affecting the model's performance in
real - world scenarios.
3. Limitations in MLLM Understanding: Although MLLMs
have general image recognition abilities, they still
misinterpret quantities and spatial relationships. The
current method enforces consistency verification instead of
directly improving the MLLM's reasoning ability in these
aspects.

Comments on the Video Attachment
================================

The video is more like a animation of the figure 2, it's
better to put some query and real responses from LLMs
```

</details>

<details>
<summary>Reviewer 2 (Reviewer 5 of IROS 2025 submission 4450)</summary>

```text
Reviewer 5 of IROS 2025 submission 4450

Comments to the author
======================

This paper focuses on using LLMs for a subtask of robot
manipulators, which is food preparation. The paper topic is
quite interesting, however, the paper significantly lacks
technical novelty and contributions.

Although presented as a three-fold contribution by the
authors in the first section, the only contribution is the
planning pipeline illustrated in Fig. 2, which is an
ensemble of multiple obvious sub-tasks.

As for the dataset that the authors developed, limited
information is shared regarding how readers can access it
for their research.

Additionally, the results shown in TABLE I do not include
any comparisons with any state-of-the-art approaches, which
seems to be an ablation study instead.

Overall, I do not recommend this paper for acceptance.

Comments on the Video Attachment
================================

N/A
```

</details>

<details>
<summary>Reviewer 3 (Reviewer 6 of IROS 2025 submission 4450)</summary>

```text
Reviewer 6 of IROS 2025 submission 4450

Comments to the author
======================

The authors identity two important gaps in the embodied AI
area which is cross-modal distraction and inability to
analysis geometric feasibility. However, the method
proposed is not promising enough to convince me to that can
solve these gaps. In addition, the description of each
module in the pipeline is quite vague, which also weakens
the plausibility of the approach. Following are some detail
comments:

1. Related work section: It would be better if the authors
write a few more sentences to introduce the methods
addressing those two gaps. MLLM and CoT are cliche.
2. Method section C. Zero-shot CoT: What do the "J.", "L.",
"A.", etc. in your demo output stand for?
3. Method section D. Self-Consistency Verification: You
write "If the MLLM chooses move_to_white_bowl and it is
validated by the Skill Affordance module, ...", what if the
MLLM choose "scoop"? Will you fine tune or somehow punish
the MLLM so it will improve next time?
4. Method section E. Skill Affordance and Replan: "To
enable the MLLM to assess the skill affordance, we design
predicates [8], ..." so your predicates are from [8], which
means it is not your novel idea? So what is your
contribution?
5. Result and Discussion section: Table 1, you need to cite
the exact method you choose as baselines in the table, so
that the readers can understand how your work performs
compared to other state-of-the-art techniques.

Comments on the Video Attachment
================================

The video clearly demonstrate the performance of their
proposed method following good explanation about the
details of proposed method.
```

</details>

Reviewer 1 講的很中肯，反正我是心服口服。Reviewer 2 一副沒認真看 paper。Reviewer 3 看起來有認真看但沒看懂。其實有些東西如果有 rebuttal 的話可以講清楚，但 IROS 沒有…

🥳 ㄝ那個 reviewer 1 說 *"the paper is written with good quality"* ㄝ 🥳

### 心得

- **Research**
  這是我第一次做研究，過程算是非常坎坷。在專題最一開始的時候，YT 很直白的跟我們說他完全沒做過這個方向，我們會花很多時間自己摸索。LLM 相關研究算是那幾年才有的，所以很大一部分都是我們在看 paper 找方向，偶爾 YT 看到什麼方向才會傳給我們讓我們去試看看（雖然是死路 * n），前中期是真的碰壁碰爛。我們算是很完整的經歷了一個從定方向、定題目、formulate problem、找 solution、寫 paper 的研究過程。雖然最後投稿沒上，但我覺得這已經是一個對我而言很好的經驗 + 訓練了。

- **寫（趕）paper**
  頂級 paper guideline — [Writing a good scientific paper](https://perceiving-systems.blog/post/writing-a-good-scientific-paper)

  > [!WARNING]
  > 強調一下，**不要在 deadline 前瘋狂做實驗 + 寫 paper**，很累很操，同時要整理結果 + 寫 paper 真的是一件非常消耗心力的事。

  **整理實驗**結果是一個非常枯燥又考驗觀察力的 task，為了保持 metric 的一致，全部實驗結果都是我整理的，在整理的時候還要看一下 failure case 是不是因為有一些東西是我們沒設好而不是方法本身的問題，還要去分析為什麼會有這些問題（我 discussion 寫得很辛苦 & 我覺得我 evaluation 做得很好，但 reviewer 似乎嫌少…）。

  **寫 paper** 更累，要寫的簡短又明確真的是一件需要多次修修改改的事。對我來說最難的是 introduction，我一開始寫了一版我覺得還算滿意的故事，結果 YT 在最後一天幾乎把他挪成一個我不認識的樣子，而且看起來比我原本寫的邏輯更清晰也更有脈絡，我那時候寫了快一週的 intro 結果 YT 一晚上弄一個比我原本的牛逼的，超挫折笑死，但沒辦法寫 paper 能力輸教授非常正常（感謝 YT 提供面試挫折題素材）。寫完整篇 paper 之後頓時有種這篇 paper 是我兒子的感覺，是真的為了他的誕生沒日沒夜，感謝 YT、嬿玲、奕儒、權祐 for all the support!!!
