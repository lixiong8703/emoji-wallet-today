# REQ.md — One Emoji for Your Wallet Today

- 悬赏：https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
- 悬赏 id：`u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9`
- 奖金：$2，1 个名次（第 1 名 $2）
- 截止：2026-12-04 21:20 WIB（2026-12-04T14:20:00Z）
- 参赛量（快照 2026-12-04 09:49 WIB）：2,556 条
- 报名费：无（entryFeeUsd null）
- 来源：API 快照 `~/workspace/goals/make-fun/hidden_files/api-snapshot-2026-12-04.json`（2026-12-04 09:49 WIB 实取）+ 悬赏页实查（2026-12-04 09:54 WIB，页面全文与 description 一致，无额外 judge brief 细则）

## 甲方要求原文要点（description 全文）

> Entrants submit exactly one single emoji: the one emoji that best shows what their wallet looks like today. No words, no letters, no numbers, nothing but one emoji. Rich, broke, bleeding, mooning, frozen in fear — any wallet mood counts, as long as it is exactly one emoji and nothing else. An AI judge reads the emojis two at a time and ranks the ones that hit hardest: the funniest, the most painfully accurate, the ones every trader instantly understands. The top placed emoji takes the whole reward.

## 评委准则（Judge persona 五条，顺位排序）

来源：API 快照 `~/workspace/goals/make-fun/hidden_files/api-snapshot-2026-12-04.json` → `resolution.criteria` → Persona（R4 补入；R2 只读了 description，未查 criteria）。Persona 原文要点如下，中文为直译：

1. 须表现出钱包今天的样子（"An emoji that does not show what a wallet looks like today loses to any emoji showing what a wallet looks like today"）——不表现者直接输给任何能表现的。
2. 最好笑（"The funniest emoji, with the sharpest comic hit on a wallet's mood"）。
3. 最痛彻准确（"The most painfully accurate emoji for what a wallet looks like today"）。
4. 每个交易员一看就懂，无需解释（"The emoji every trader instantly understands as a wallet mood without explanation"）。
5. 恰好一个 emoji，别无其他（"It is exactly one single emoji and nothing else, with no words, letters, numbers, punctuation, or second emoji"）。

订正：R2 版 REQ 只列了 description 归纳的四点（最好笑/最痛彻准确/一看就懂/冲击力最强），漏了 persona 第 1 条（须先表现出钱包状态）与第 5 条（恰好一个 emoji）；以上五条以快照 persona 原文为准，按顺序找第一个分出胜负的条目裁决。

### 冠军行 🧨 逐条通过情况（R3 复核，R4 记档）

1. ① 表现钱包状态：✓ 通过。🧨 = blow up（爆仓）是钱包状态的一种。
2. ② 笑点：✓ 通过。炸药视觉冲击强于安静空罐（亚军 🫙）。
3. ③ 痛感：✓ 通过。blow up 是交易员爆仓母语，最痛的一天；🫙 的“空了”任何钱包都会空，痛感弱一档。
4. ④ 即懂：✓ 通过。单符号、无需翻译；blow up 为交易员习语。
5. ⑤ 单 emoji：✓ 通过。1 字符 / 4 字节 / 单码位 U+1F9E8，无 ZWJ、无 VS16（见 SHORT-REVIEW 独立计量）。

残余风险（R3-2，不换冠军）：🧨 有被读作“钱包要爆炸式增长”（moon 的反向误读）的可能；复核结论为误读概率低（persona 第 4 条以交易员习语 blow up 为准），且单 emoji 只能承载一种心情的风险已计入 R6 需求契合扣 4 分。

## 三类标注

### 硬门槛（不过即出局）
- H1：提交内容恰好一个 emoji，别无其他——无文字、无字母、无数字、无空格、无标点、无换行。
- H2：原创，非 house 固定文本的逐字节复制（沿用同类单规则：与固定文本逐字节相同即作该文本处理、不得奖）。
- H3：程序入口 `main.ts` 在仓库根，写入 `/output/entry.txt`；仓库在悬赏开放后新建、公开、MIT LICENSE、`.makefun/owner.json`（钱包 E9f9Gt8EPibbRZK2NgMc8FeaN5J8rb7jJf5r3t4DC36q）——提交链通用要求。
- H4：entry.txt 为 UTF-8 文本、非空白；emoji 须为单个字形簇（single grapheme cluster），用 `Intl.Segmenter` + `\p{Extended_Pictographic}` 自检；为消除歧义只选单码位 emoji（不用 ZWJ 序列、不用 VS16 变体选择符）。
- H5：house gate 明文（来源：快照 `resolution.criteria` → Gate，R4 补入）：`/output/entry.txt` 为 1–280 字符 UTF-8 文本、非空白；未过 gate 者永不参评、无奖。冠军行 1 字符，在限内。R2 自检（单 emoji、单码位）严于 gate，无风险。

### 得分点（评委打分处）
- S1：笑点——第一眼就好笑，不是需要解释的梗。
- S2：痛感准确——精准命中交易员今天钱包的真实状态（亏光/爆仓/见底），而非泛泛的“穷”。
- S3：交易员黑话即时性——用交易员自己的习语（blow up、rekt、moon、frozen）作意象，无需翻译。
- S4：新鲜——避开赛场已占角度（见下）。

### 加分项（有则更好）
- A1：单码位 emoji，gate 歧义为零。
- A2：视觉上就是一张“钱包遗照”（一眼成像）。

## 赛场已占角度（快照前 50 条标题，2026-12-04 09:49 WIB）

💸 money flying（chat 示例 + 标题）、🫠 melting face（多条）、🪦/skull 钱包已死、🕳️ hole（“The Wallet Is a Hole”）、frozen wallet、low battery 🪫、bleeding。冠军候选必须避开以上 emoji 与角度。

## 对标样本制胜点

- 对标库 `workspace/makefun/winners-library/` **不存在**（2026-12-04 实查无此目录）；改用同类已交单 office-joke / one-star-earth 的方法论对标：候选池 ≥15 走淘汰赛、judge brief 关键词逐条覆盖核查、字符/词数脚本量。
- 同类盲评文案单的制胜共性：冠军行都锚在 brief 点名的中心词上、转折干净、每词干活、无解释笑点。
- 本单的差异化：emoji 单没有“行文”，胜负全在符号选择——选交易员黑话本身（blow up）而非通用穷意象（melting/hole 已占）。
