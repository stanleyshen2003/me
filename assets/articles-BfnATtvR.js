var e=`---
title: "ASML Intern 之旅"
date: "2025-06-26"
category: "Work"
description: "這算是真外商初體驗，公司內部的氣氛真的很好~ 有機會的話會想回來正職😍"
keywords: ["Internship", "ASML", "Stanley", "Stanley Shen"]
lang: "zh-Hant"
legacyId: 2
---

這算是真外商初體驗，可以感受到公司內部的氣氛真的還不錯 🤸‍♂️

**Some information**

- **Intern Period** — Jan. 2025 ~ Jun. 2025
- **Location** — Linkou
- **Position** — Software Engineer Intern

## Application

我大概是在 10 月底申請的，差不多在 LinkedIn 職缺 post 之後 10 天。主要面試流程有：

1. **HR 電話** — 告知一些事項 & 跟你用英文聊一聊
2. **Online test** — 主要考 OOP 和一些程式基本常識，有一題 coding 題，我那時候拿的是 O(n) 就可以的 Fibonacci
3. **Onsite 面** — 主要分兩場，一場是 team lead Jerry 先來聊一些非技術話題，另外一場是 team member Jeff & Randy 聊一些技術（做過哪些東西、OOP 觀念、design pattern）和一題白板題（簡單的那種）

大概 D20 就 offer get，在眾多公司中算是效率派。

## Team

On-board 之後可以看到 Teams 上有一串部門名稱，我的是 \`BL-Apps MPC D&E PWD PS ACE\`，其中 BL-Apps = Business Level Apps，D&E = Development & Engineering，其他都不確定是什麼意思。跟其他部門溝通的時候，通常就說 D&E 他們就知道了（他們也不會知道你後面那串是啥）。

下面的訊息是我理解的，不保證全對 😅

D&E 內部也有很多部門，我接觸的到的有 YieldStar 相關的部門 *3、VCP (Virtual Computing Platform)、Litho Insight（我的 team，以下簡稱 Litho），平常都跟他們混在一起坐，所以認識了一些他們的人（Link: [我們的大老闆 Charles](https://www.facebook.com/ASMLTW/posts/asml-rd%E8%81%B7%E7%BC%BA%E8%A7%A3%E7%AD%94%EF%B8%8Fsoftware-design-part-i%E5%B7%A5%E4%BD%9C%E5%85%A7%E5%AE%B9%E7%9B%AE%E5%89%8Dasml-software-design%E9%83%A8%E9%96%80%E6%9C%89%E4%B8%89%E5%80%8B%E5%9C%98%E9%9A%8A1-yieldstar-s/2460475000681055/?locale=zh_TW)）。我的 team 做的是機台上執行的程式，可以想像成是機台按一個按鈕後，機台就會跑我們寫的一些 function，他們把這些 function 稱為 job，台灣 team own 大概 8 個 job。Team 內有在敏捷開發，大概是三個月（not sure），屬於 PI (Program Increment)，每天早上 10 點固定 daily scrum (10 min)，大概講一下昨天做了什麼和今天打算做什麼，是一個可以了解誰跟誰在合作 & 在做什麼的好機會。

Team member 有（照順序）Jerry, Jimmy, Ethan, Randy, Jeff, (me), Pei-Yi, Pei-Yi, Bart, York。

![my role models](/articles/ASML/pastaio.webp)

他們都是我的 role model，工作認真溝通效率高，氣氛歡樂又持續有產出，也給了我很多職涯、學業、生活（這個最多，吃飯常聽他們的帶娃日常）的建議。

## Mentor

我的 mentor 有兩個 — Jerry & Jeff。兩位 mentor 平常都挺忙，不是在開會就是要準備開會了，我有問題的話都是問 Jeff，每次打開 Teams 的時候他幾乎都是紅圈圈 XD。

一開始剛進來的時候真的非常感謝 Jeff 給了很多支援，不管是 maven settings 不 work 或是遇到各種 compilation or VDI error 他都會陪我一起找問題，總之 Jeff 給人一種 so polite so patient 的感覺，如果以後有機會跟他一起工作一定很快樂 😂

Jerry 是 Litho team 的 group lead + scrum master，感謝他常常來非常慈祥的關心我的身心健康，然後每次聚餐完他都會很 man 的跟我說學生不用付錢，嗚嗚嗚 Jerry 你是懂窮學生的ㄚㄚㄚㄚ謝謝老闆🤧

## Tasks

大概講一下我做了什麼，純 tech 區，但由於一些 privacy issue，我好像也不能寫太 detail，就大概寫吧~

### Java Migration

會有這個 task 是因為 Java 8 LTS 只到 [2030](https://cheerpj.com/java-8-what-are-your-options-in-2025/)，公司一直有在說要從 Java 8 到 Java 11，但畢竟這件事真的很麻煩，也怕會出現一些預料之外的 impact，所以到現在都還沒做。我主要做的是研究 [OpenRewrite](https://docs.openrewrite.org/) 和遷 Java 11 的 possible effect。

OpenRewrite 算是很好的 refactor 工具，有 support maven，也有負責做 migration 到 Java 11 的 recipe。實際把他裝上去 & 跑下去之後發現有很多 dependency 的東西沒有處理好，最主要的問題是這個 recipe 只會改一些 public & well-known 的 package，但公司內很多的 package 都是公司自己 build 的，如果真的要用的話，需要從最底層的 function 開始遷，遷完還要順便把更新好的部分加進 recipe，總之不是我一個小小 intern 能做到的，最後研究 migration 這件事就交給其他部門了。

這邊要感謝 Jeff for all the support，我在試著 compile src code 的時候平均 1hr 就去 ping 他一次問他該怎麼辦，最後也成功 compile 了 🥂

### Performance Tool

這部分有點複雜，簡單來說我做了一個讓測試流程更加快速的工具。一個 job 從編譯到測試的流程有以下幾步：

1. Trigger build with [Bamboo](https://confluence.atlassian.com/bamboo/triggering-builds-289276897.html)
2. Pull, retag, and push the image to the correct repository on repo node
3. Change running image on management node
4. Trigger the job with HTTP requests and several documents as input
5. Query log in Splunk

當更新新的版本的 image 時，其他 team 會做 performance test，分析這次更新有沒有造成哪個部分變慢或用超過限制的 CPU/MEM。

這邊先介紹三個 tool：

1. **Automated Job Testing Framework (AJTF)**（for step 4）
   這是其他 team 測試我們的時候用的工具，透過設定要跑的 image，提供自動設定 input documents & trigger job 的功能。
2. **Performance Analysis**（for step 5）
   Litho team 做的工具，可以用來撈 log 並 compare 兩個 image 跑的結果。
3. **Performance Runner**（for step 4 partial）
   Litho team 做的工具，用來自動 trigger job，但要先把 document 設定好。

我的目標是要 **把 step 3, 4, 5 串成一個工具**。

最後成品的功能有：

- Run images given a list \`[image 1, image 2, image 3...]\`
- Run two images & compare with Performance Analysis (tool 2)

Technical detail 不敢多說，放個圖自己體悟：

![Architecture](/articles/ASML/architecture.webp)

![Pipeline](/articles/ASML/pipeline.webp)

這份主要對接人是 Pei-Yi & Jeff，感謝 Pei-Yi 在裝 AJTF 時候給了很多幫助，也感謝其他同事給了很多 tool enhancement 的建議 or feature request。

> [!NOTE]
> **Disclaimer** — 這圖是我用自己電腦畫完傳進公司電腦的，希望沒有 privacy issue。

### Graph Creation

我老闆給我了一個 request — 希望可以有一個 platform 可以透過拉 block 畫流程圖，並讓 block 有某些功能（點下去執行 code / 打 HTTP request）。參考了 [KNIME](https://www.knime.com/) 和 [JavaFX w. Springboot](https://bell-sw.com/blog/creating-modern-desktop-apps-with-javafx-and-spring-boot/)，結論是做得到但很麻煩要自己刻，所以最後沒有做。

## 心得

### Company Culture

- **Speak up**
  ASML 是荷蘭商，作為一個注重人權的歐洲商，他們非常鼓勵 "Speak up"。我覺得這件事真的是很難在其他一些公司見到，我有夢到過在一些公司只要 speak up 後員工第二天馬上被搞，主管 HR 什麼的全部關心你，所以能真的看到有些人 speak up 對我來說其實真的很酷。在我入職的第一天，我收到了 ~10 封相同 title 的信，內容是關於一個討論串 *"Why is it so hard for you guys to clean up after lunch"*，就是一個外國人看不下去有人不收盤子直接在公開討論群理性討論（開嗆），下面其他人也開始跟著討論（陰陽怪氣），或許在某些公司這些行為會被認為太出風頭，但在 ASML 他們真的會 respect 敢於發表自己想法的人（其他人不知道但高層會 & 我會），雖然有些東西 speak up 可能不會有人理，但一定不會有人因為你發表了自己的看法就搞你。

- **Working style**
  這東西其實跟公司 & team 的風氣有很大的關係，在事情都做完的時候，工程師們會：
  1. 硬要裝忙怕被其他人講閒話
  2. 聊天吃餅乾喝茶，想做啥就做啥

  ASML 很明顯的是 2，可能是因為有 daily scrum 所以每個人每天做啥大家都心裡有數，知道每個人做了啥就不會覺得其他人過太爽 …?

  我其實很喜歡我的 team 的工作狀態，該認真的時候超級認真，該放鬆的時候超級放鬆，每天都過的還算快樂，Jira 上的 task 每天都會往前移，工作累了就請個假去放鬆一下，這樣的狀態大概是我心中最有效率的工程師的狀態吧~

### Shuttle Bus

因為公司在林口，然後我住新竹 or 台北，所以去上班都搭交通車。平均一趟要 2hr，所以當天來回大概就要花 4hr。我通常在新竹的話都會搭 6 點的車，在台北搭 8 點的車，然後固定都搭 5 點的車回家。這個經驗告訴我絕對要選離家近的公司，either 換公司 or 換房子，不要再挑戰自己的睡眠極限了，😡 ← 這我的肝。

### Job Description = 計畫趕不上變化

當時在 apply 這個 position 的時候，JD 寫說需要會 Python + TypeScript，HR 甚至跑來確認我會，但我其實根本沒自己寫過 TypeScript（大概是一個只 trace 過別人的 code 的程度），所以我大概花了 30 分鐘看了 [TypeScript crash course](https://www.youtube.com/watch?v=BCg4U1FzODs)，然後回 HR 說我看過但沒寫過，然後 HR: OK 你跟 engineer 們聊吧~ 大概到實體關的時候，正職們就說其實他們還沒進入 planning 階段所以也還沒想好要讓 intern 做啥，結果 TypeScript 最後根本沒出現過 XD。

**Key takeaways**

1. 看到 JD 不要怕，不管會或不會，都可以試著投投看，畢竟有些東西只是經驗而已，來了就會了，小 intern 就是來學東西的~
2. 公司真的很忙，task 有時候做一做上面的人算一算會發現這事不該做，簡單來說就是… 計畫趕不上變化。
3. **面試小技巧**
   - **HR 問**
     - 我很熟 → 我做這個 … 年
     - 我會 → 我有很多經驗
     - 會一點 → 我會
     - 聽過但不會 → 我聽過，是 … 嗎，我有碰過一點
     - 完全沒聽過 → 說掰掰
   - **Engineer 問**
     - 會 → 拿 project 出來
     - 不會 → 想一些類似的經驗拿出來講
     - 完全沒聽過 → 開問

> [!TIP]
> **Disclaimer for 3. ❗**
>
> 講這個不是說鼓勵大家欺負 HR 不懂所以開始膨脹，主要是因為：
> 1. 你的競爭對手也會膨脹… 而且 HR 不會問 detail 所以也聽不出來，這些回答有時候會給面試者一種高下立判的感覺。
> 2. 其實這種會不會的自我認知因人而異。當我升大學時，有人問我會不會 Python 的時候，我會毫不猶豫的跟他說我會，現在我 Python 用的很多，但我發現自己競程題目用 Python 打還需要查 reference，所以有人問我會不會我反而只會說會一點點。這個就類似 Dunning-Kruger effect，有興趣的可以自己 google 一下~ 所以會不會這種事就交給專業的去 evaluate 吧，HR 那種只是單純問會不會的就自信的說會吧~

## Special Thanks

### Esther

感謝你讓我想起還有 ASML 這個公司可以投，感謝 apply 時的各種幫助，感謝 ASML 大前輩帶我們去打桌球，總之感謝 all the support!

### Johnny

感謝你每天都陪我打桌球（其實是 Esther 走之後才每天打的），感謝平常陪我聊天講屁話抱怨（我講真 ASML 少了 Johnny 我真的會無聊死）。我跟 Johnny 算是校友，但我是真的沒想到跑去林口還是能遇到陽明的 bro，總之很高興認識你，我下次依舊會用桌球打爆你，祝 everything 一切順利!

### Henry

感謝你會在要搭車的時候等我，感謝你在 ASML 認出我（btw 我一開始真的沒認出他，應該說我根本不知道這人… 我以為我在實驗室是個小透明），總之跟這人的緣分挺奇妙的，祝你接下來一切順利嘍~（2025 Fall 繼續交大見）

<div class="dev-image-grid">

![Johnny & Esther](/articles/ASML/johnnyesther.webp)

![Johnny & Henry](/articles/ASML/johnnyhenry.webp)

</div>
`,t=`---
title: "快樂組電腦"
date: "2025-06-18"
category: "Others"
description: "第一次組電腦，感謝老闆的贊助。"
keywords: ["Computer Assembly", "Stanley", "Stanley Shen"]
lang: "zh-Hant"
legacyId: 1
---

這算是我第一次組電腦，其實一開始本來是打算組一個 server 等級的，但最後想一想感覺之後高機率會直接在實驗室 server 跑，再加上錢是老闆出的，所以就買了這樣。買的元件基本上參考學長之前買的，稍微升級了 CPU、cooler、case。

元件要買哪些 & 價格可以參考 [原價屋線上估價](https://www.coolpc.com.tw/evaluate.php)。

## Components

以下是我買的元件，總計 **$33,210**：

### CPU

AMD R9 9900X

- 12 core / 4.4GHz
- $14,850
- [AMD Ryzen™ 9 9900X](https://www.amd.com/zh-tw/products/processors/desktops/ryzen/9000-series/amd-ryzen-9-9900x.html)

### Motherboard

華碩 TUF GAMING B650M-PLUS WIFI

- $4,990
- [TUF GAMING B650M-PLUS WIFI](https://www.asus.com/tw/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b650m-plus-wifi/helpdesk_qvl_cpu?model2Name=TUF-GAMING-B650M-PLUS-WIFI)

### Memory

金士頓 64GB（雙通 32GB*2）DDR5-5600/CL36 FURY Beast 黑（獸獵者）【雙參數】

- $4,800
- [Kingston FURY™ Beast DDR5 記憶體](https://www.kingston.com/tw/memory/gaming/kingston-fury-beast-ddr5-memory?speed=5600mt%2Fs&total%20(kit)%20capacity=64gb&kit=kit%20of%202&dram%20density=16gbit&profile%20type=amd%20expo&color=black)

### Disk

WD 黑標 SN850X 1TB / Gen4 PCIe 4.0 / 讀:7300 / 寫:6300 / TLC / 電競級

- $2,790

### Cooler

利民 Phantom Spirit 120 / 7導管 (6mm) / 雙塔雙扇 / 高 15.7cm / 陽極黑上蓋

- $1,490

### Case & Power

華碩 A31 PLUS 黑 / 全景玻璃 / 支援背插 / ATX + 華碩 PRIME 750W 銅牌 / 直出線 / 6年保

- 風扇 * 4
- $4,290

## 成品

炫泡亮晶晶 😍

<div class="dev-image-grid">

![組裝成品（側面）](/articles/computerAssembly/computer1.webp)

![組裝成品（點燈）](/articles/computerAssembly/computer2.webp)

</div>

## 心得

這是第一次買零件自己組，花了大概 2hr 組裝，真的是有點手忙腳亂。

以下是感謝名單：

1. 首先要感謝的是幫我看買得有沒有問題的翔，雖然我最後只有 cooler 和 CPU 跟著他的菜單改，但他挑的 cooler 在網路上一致好評，不愧是有在自己組的人。
2. 再來要感謝的是實驗室的學長們，如果沒有他們我可能要裝個五小時還會忘了撕散熱膠的膜。接線的時候我真的不知道自己在做啥，總之就是學長們一個指令我一個動作，學長們說哪根插哪我就動兩隻手就好，完全無法想像沒有他們的話我要怎麼辦 XD。
3. 感謝金主曾老師，曾老師放話需要啥就買，但我還是偷偷幫他省了點 $$。

## 後記

> [!NOTE]
> 提醒一下自己：
> - 我的主扇的線插錯洞了，學長對我的 BIOS 一頓操作才不會哀哀叫，再壞掉的話要去拔開…
> - Ubuntu 24.04 + VirtualBox 的話 NAT 的 port-forwarding 會壞掉，只能開 host-only + 寫 iptable 或用 virt-manager + [iptable](https://wiki.libvirt.org/Networking.html#Forwarding_Incoming_Connections)。
`,n=`---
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

\`\`\`text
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
\`\`\`

</details>

<details>
<summary>Reviewer 2 (Reviewer 5 of IROS 2025 submission 4450)</summary>

\`\`\`text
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
\`\`\`

</details>

<details>
<summary>Reviewer 3 (Reviewer 6 of IROS 2025 submission 4450)</summary>

\`\`\`text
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
\`\`\`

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
`,r=e=>{let t=e.trim();return t.startsWith(`"`)&&t.endsWith(`"`)||t.startsWith(`'`)&&t.endsWith(`'`)?t.slice(1,-1):t},i=e=>{let t=e.trim();if(t===`true`)return!0;if(t===`false`)return!1;if(/^-?\d+$/.test(t))return Number(t);if(t.startsWith(`[`)&&t.endsWith(`]`)){let e=t.slice(1,-1).trim();return e?e.split(`,`).map(e=>r(e)):[]}return r(t)},a=e=>{let t=e.replace(/\r\n/g,`
`),n=t.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);if(!n)return{data:{},content:t};let[,r,a]=n,o={},s=r.split(`
`),c=null;for(let e of s){if(!e.trim()||e.trim().startsWith(`#`))continue;let t=e.match(/^\s*-\s+(.*)$/);if(t&&c){Array.isArray(o[c])||(o[c]=[]),o[c].push(i(t[1]));continue}let n=e.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);if(n){let[,e,t]=n;t.trim()===``?(o[e]=[],c=e):(o[e]=i(t),c=null)}}return{data:o,content:a.trim()}},o=e=>{if(!e)return``;let t=new Date(`${e}T00:00:00`);return Number.isNaN(t.getTime())?String(e):t.toLocaleDateString(`en-GB`,{day:`2-digit`,month:`long`,year:`numeric`})},s=e=>{let t=e.replace(/```[\s\S]*?```/g,` `).replace(/`[^`]*`/g,` `).replace(/!\[[^\]]*\]\([^)]*\)/g,` `).replace(/\[([^\]]+)\]\([^)]*\)/g,`$1`).replace(/<[^>]+>/g,` `).replace(/[#>*_~|-]/g,` `),n=(t.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g)||[]).length,r=t.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g,` `).trim().split(/\s+/).filter(Boolean).length,i=Math.ceil(n/400+r/220);return Math.max(1,i)},c=Object.assign({"../posts/asml-intern-journey.md":e,"../posts/computer-assembly.md":t,"../posts/hcis-paper-and-research.md":n}),l=e=>{if(!e)return 0;let t=Date.parse(String(e));return Number.isNaN(t)?0:t},u=Object.entries(c).map(([e,t])=>{let n=e.split(`/`).pop().replace(/\.md$/i,``),{data:r,content:i}=a(t);if(r.draft===!0)return null;let c=r.date?String(r.date):``,u=r.category||r.type||`Others`,d=Array.isArray(r.keywords)?r.keywords:[`Stanley`,`Stanley Shen`];return{slug:r.slug?String(r.slug):n,legacyId:r.legacyId===void 0?null:Number(r.legacyId),title:r.title||n,description:r.description||``,isoDate:c,date:o(c),category:u,type:u,keywords:d,lang:r.lang||`zh-Hant`,readingTime:s(i),body:i,_timestamp:l(c)}}).filter(Boolean).sort((e,t)=>t._timestamp-e._timestamp),d=e=>{if(!e)return null;let t=u.find(t=>t.slug===e);if(t)return t;let n=Number(e);return Number.isInteger(n)?u.find(e=>e.legacyId===n)??null:null},f=()=>{let e=new Set;for(let t of u)e.add(t.category);return[`All`,...Array.from(e)]};export{f as n,u as r,d as t};