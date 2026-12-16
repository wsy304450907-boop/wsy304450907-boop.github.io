# 通用画风配方 · 暗调写实厚涂（2026-10-17 主人给样图学习）

> 来源：主人提供的 3 张样图（150821241_p0/p1/p2_master1200.jpg）
> 用途：**通用生图（类别 2）**——不绑定任何角色，只学画风。

## 一、核心特征（逐项拆解）

| 特征 | 说明 |
| --- | --- |
| **暗调基底** | 背景近乎全黑，只有主体被打亮——先暗下来，光才有力量 |
| **强轮廓光** | 头发边缘、肩线有一圈亮边（rim light），把人物从黑底里切出来 |
| **发光眼睛** | 瞳色是自发光（橙 / 红 / 青），像里面点了灯 |
| **湿润皮肤** | 汗珠、皮肤高光、次表面散射感——不是干燥的平涂皮肤 |
| **多层发丝高光** | 发丝根根分明，且有冷、暖两层高光 |
| **强脸红** | 大面积腮红，有时带汗 |
| **浅景深** | 前景（手 / 物体）虚化，只有脸是实的 |
| **透视夸张** | 近景物体或手朝镜头伸，尺度差异极大 |
| **厚涂质感** | 不是赛璐璐，笔触有体积和肌理 |

## 二、可直接复用的提示词

**正面**：
```
(dark background:1.35), (black background:1.3), (chiaroscuro:1.3), (low key lighting:1.3),
(dramatic lighting:1.4), (rim lighting:1.35), (backlighting:1.3), (volumetric lighting:1.25),
(glowing eyes:1.3), (luminous eyes:1.25), (detailed eye reflections:1.25),
(detailed wet skin:1.3), (subsurface scattering:1.25), (sweat drops on skin:1.25), (skin highlights:1.25),
(multi-layer hair highlights:1.25), (detailed individual hair strands:1.3), (glossy hair:1.25),
(heavy blush:1.2), (detailed facial features:1.3),
(shallow depth of field:1.3), (bokeh:1.25), (foreground blur:1.2),
(dramatic perspective:1.25), (close-up:1.3),
(thick painting:1.3), (painterly texture:1.25), (photorealistic shading:1.25),
(ultra detailed:1.4), (highly detailed:1.35), (sharp focus on the face:1.3),
masterpiece, best quality, highres, absurdres
```

**负面**（必须压掉亮和平）：
```
(flat colors:1.35), (cel shading:1.35), (flat shading:1.3), (vector art:1.3),
(bright background:1.3), (white background:1.3), (pastel colors:1.25), (washed out:1.3),
(soft flat lighting:1.3), (no shadows:1.3), (simple background:1.2)
```

## 三、和大肥鱼那套画风的区别（别混用）

| 维度 | 大肥鱼那套 | 这套 |
| --- | --- | --- |
| **明度** | 中高明度、柔和 | 极暗底 + 强光 |
| **皮肤** | 干净柔滑 | 湿润、有汗、高光强 |
| **眼睛** | 通透但静 | 自发光 |
| **笔触** | 柔和厚涂 | 写实厚涂、肌理更重 |
| **景深** | 中等 | 强浅景深 |

**两套画风不要混用**——要哪套就用哪套的词，别各拿一半。

## 四、适用场景

- **通用生图（类别 2）** ✔
- **不要**拿去训大肥鱼的角色 LoRA（会让角色跟着变暗、变写实）✘

## 五、实测反馈（2026-10-17 首次测试）

**成功的部分**：
- 黑底 + 背景暖色散景 ✔；
- 头发多层高光与边缘光 ✔；
- **眼睛自发光（蓝光）非常明显** ✔；
- 厚涂质感、浅景深 ✔；
- 精细度极高 ✔。

**副作用**：`(detailed wet skin) + (skin highlights)` 组合会让模型**加口水 / 唾液**。
**修正**：负面加 `(drooling:1.4), (saliva:1.35), (spit:1.3), (open mouth:1.15)`，把 `detailed wet skin` 降到 1.15。

**结论**：**配方可用**，画风复现成功；只需补一条防口水的负面。

## 六、笔触特点详析（2026-10-17 二次学习）

### 1. 边缘处理——三种硬度并存

| 部位 | 边缘硬度 | 做法 |
| --- | --- | --- |
| **发丝外侧** | **最锐** | 硬边 + 几根**半透明飞丝**散出去，制造空气感 |
| **皮肤轮廓** | **柔** | 与背景交界处晕开（sfumato），不是一条线 |
| **皮革 / 金属** | **极锐** | 硬边高光，反光处直接留白 |

### 2. 高光——细长条，不是点

- **形状**：**细长条状 / 弧形**，顺着结构的走向铺；
- **颜色分离**：受光面**暖（橙黄）**，背光反射**冷（蓝青）**，同一根发丝上两种都有；
- **位置**：只在**骨骼凸起处**——颧骨、鼻梁、下颌、锁骨、肩峰。

### 3. 阴影——硬软并用 + 深闭塞

- **投影**（cast shadow）：**硬**，边界清楚；
- **明暗交界**（form shadow）：**柔**，慢慢过渡；
- **闭塞区**（AO）：极深——下巴下面、发丝根部、领口里面**几乎纯黑**。

### 4. 色彩——冷暖对撞，高饱和只在眼睛

```
暗部   偏冷：深蓝、蓝紫、墨绿
亮部   偏暖：橙黄、奶油、蜜色
眼睛   唯一的高饱和区（自发光）
```
**整张画的色彩纪律很严**——除了眼睛，其他地方都是低饱和的冷暖灰。

### 5. 笔触走向——顺结构，有色块感

- 笔触**顺着结构走**（脸颊顺着颧骨、头发顺着发流）；
- **不是均匀渐变**，而是**一块一块的颜色**，块与块之间有可见的边界；
- 皮肤上有**细小的杂色点**（不是噪点，是肤色变化）。

### 6. 景深——前景强虚化

近景的手 / 物体**几乎完全糊掉**，只有**轮廓和颜色**，制造「贴着镜头」的压迫感。

### 7. 眼睛——发光来自虹膜内部

- 虹膜**有内发光**（中心亮、向边缘暗），不是外部打光；
- **睫毛一根根画**，上睫毛浓密且分叉；
- 瞳孔里有**环境反射**（能看到背景的一小块光）。

### 8. 可加进提示词的笔触关键词

```
(visible brushstrokes:1.25), (blocky color shapes:1.2), (color blocking:1.2),
(hard edge highlights:1.25), (elongated highlights:1.2), (dual tone highlights:1.2),
(deep ambient occlusion:1.25), (strong cast shadows:1.2), (soft form shadows:1.2),
(cool shadows warm highlights:1.25), (low saturation except eyes:1.2),
(flying hair strands:1.25), (hair strands catching the light:1.25),
(internal glow in the iris:1.25), (detailed eyelashes:1.3),
(foreground heavily blurred:1.25),
(skin color variation:1.2), (subtle skin texture:1.2)
```

## 七、重要结论：这套画风达不到，瓶颈在底模（2026-10-17 实测）

**两次尝试都失败了**：

| 尝试 | 做法 | 结果 |
| --- | --- | --- |
| 第一次 | feiyu 权重 0.35 + 全套暗调写实词 | **偏平涂**，颜色块硬 |
| 第二次 | feiyu 权重降到 0.2 + 强化 `realistic rendering / volumetric shading` + 负面狠压 `cel shading` | **反而更平** |

**根因**：
**Illustrious-XL 这个底模本身就是「动漫平涂向」的**。它的渲染上限就在那儿——
**提示词能改变「画什么」，改不了「怎么画」**。

**参考图那套画风的实际来源**：写实向底模（或专门的画风 LoRA）——不是靠提示词堆出来的。

**要真正拿到那套画风，只有三条路**：
1. **换写实向底模**（如 AWPainting、Pony Realism、NoobAI 一类）——最快；
2. **训一个画风 LoRA**（拿 20–40 张参考图，用这套暗调厚涂的图训）——最贴；
3. **接受现状**——用 Illustrious 画，画风就是动漫向。

**教训**：**画风的瓶颈在底模，不在提示词。** 下次别再花时间在词上找补。

## ✅ 破案：那套画风的底模是 AWPainting（2026-10-17）

**换底模 `AWPainting_v1.2`（1.99 GB）之后，画风一次到位**——
写实厚涂、暗调、强轮廓光、发光眼睛、湿润皮肤、皮革质感、强景深，**全对**。

**关键事实**：
| 项 | 值 |
| --- | --- |
| 底模 | `AWPainting_v1.2.safetensors`（**1.99 GB，SD1.5 系**） |
| 分辨率 | **512x768 → Hires 2x → 1024x1536** |
| 采样 | DPM++ 2M SDE + Karras / 32 步 / CFG 7 |
| LoRA | **不挂**（feiyu 是 SDXL 的，与 SD1.5 不兼容） |

**和 Illustrious 的分工**：
| 用途 | 用哪个底模 |
| --- | --- |
| **大肥鱼角色图**（角色一致性优先） | **Illustrious-XL-v2.0 + feiyu LoRA** |
| **写实暗调画风**（氛围优先、不绑角色） | **AWPainting_v1.2** |

**结论**：**画风的瓶颈确实在底模**——之前用 Illustrious 堆再多写实词也白搭，**换个底模立刻就好**。

**教训（再强调一次）**：**画风不对，先怀疑底模，别死磕提示词。**

---

## 八、⭐ 核心本质（2026-10-17 主人点破，**最重要的一条**）

> 主人的原话：「有没有发现新的素材库是**二次元的脸和角色**，但是**身体的皮肤纹理很真实**，**光影、透视、遮挡都很三次元**」

**这一句点破了整套画风的本质** —— 它是一个**混合体**，不是单纯的「二次元」也不是「写实」：

| 部位 | 处理方式 | 说明 |
| --- | --- | --- |
| **脸 / 五官** | **二次元** | 大眼、简鼻、小嘴、尖下巴——**动漫比例，绝不写实化** |
| **身体 / 皮肤** | **写实** | **真实的皮肤纹理、皮下透光、肌肉起伏、脂肪起伏** |
| **光影** | **三次元** | **真实物理光**：单一光源、硬阴影、环境反射、色彩随距离衰减 |
| **透视** | **三次元** | **真实镜头焦段**：近大远小、透视缩短、畸变——像真相机拍的 |
| **遮挡** | **三次元** | **真实空间前后关系**：物体真的挡住物体，不是图层叠 |

**所以正确的描述是**：**「二次元角色」+「三次元摄影/渲染」**（2.5D / semi-realistic）。

### 这对提示词的影响（很重要）

**过去我犯的错**：把 `realistic / photorealistic / 3d` 加在整体上 → **连脸一起推成真人** ✗
**正确做法**：**把「写实」限定在身体和光影上，把「二次元」锁在脸上** ✓

```
【脸】anime face, 2d face, anime style face, large anime eyes, simplified nose
     负面：(realistic face:1.4), (3d face:1.35), (photorealistic face:1.4)

【身体】realistic body rendering, detailed skin texture, subsurface scattering,
       realistic skin shading, anatomical detail, muscle definition

【光/透视/遮挡】cinematic lighting, realistic lighting, photographic perspective,
       real camera lens, natural occlusion, realistic depth, foreshortening
```

**一句话**：**脸归二次元，身子和光归三次元。** 混在一起说就会两头不讨好。

### 验证结果（2026-10-17，两张实测）

**A. 半身交叉手臂（服装遮住身体）** → 脸锁住了二次元、光影到位，**但皮肤纹理看不到**。

**B. 露肩回头（露出肩背）** → **三条同时成立**：
- **脸**：大眼、简鼻，**纯二次元**；
- **身体**：**肩胛骨、脊柱沟、锁骨、皮肤渐变全部真实**；
- **光影/透视/遮挡**：强侧逆光、回头视角的透视自然、外套搭肩的遮挡正确、金色散景景深。

**结论**：**主人的表述完全准确**——这套画风的本质就是「**二次元的脸 + 写实的身体 + 三次元的光**」。
**`feiyu_style` LoRA 学到的正是这个组合**，不是单纯的「光影风格」。

**写提示词时的正确分工**：
```
脸      (anime face:1.35), (2d face:1.3), (large anime eyes:1.3)      + 负面压 realistic face
身体    (realistic skin texture:1.4), (subsurface scattering:1.35), (anatomical detail:1.3)
光/透视 (cinematic lighting:1.4), (photographic perspective:1.3), (natural occlusion:1.25)
```
**注意**：如果只要脸，**服装别遮太多**——皮肤纹理是这套画风的半壁，遮住了就只剩「二次元脸 + 强光」。

### ⚠️ 皮肤纹理丢失的排查与解决（2026-10-17）

**症状**：同一套画风，`皮肤纹理验证` 那张皮肤写实，后面几张却退回动漫平涂。

**两个真正的原因**：

**① 负面词堆太多，反而稀释了条件**
我为了「压掉平涂」加了 `(flat colors:1.45), (cel shading:1.45), (flat shading:1.4), (vector art:1.4), (anime screencap:1.35), (simple shading:1.35)`。
**结果画风更平**——和「堆写实词反而不写实」是同一个现象。
**处理**：负面从 700+ 字符砍到 **424**，只留质量词、防串角色、合规底线、防口水、防脸写实。

**② 缺了「织物贴皮肤」这个上下文**
成功那张有 `(jacket slipping off her shoulders:1.35)`——**外套搭在皮肤上**，模型为了画清「织物与皮肤的接触关系」，被迫去渲染真实材质。
我后来把外套挪到小臂上（离开身体），**上下文没了，皮肤就平了**。
**处理**：**保留外套搭肩**，只把权重提到 1.4 让它滑得更低。

**结论 / 可复用规则**：
> **画风是脆的，动得越多漂得越远。**
> **想保住某个画风，最有效的做法是：找一个已经成功过的 prompt，只改必要的一两处，其余原封不动。**
> **不要用「加一堆负面」去修画风**——那是反效果。

**本次最终配置**：正面沿用成功配方 + 只改两处（外套位置 1.35→1.4、加 `(sideboob slightly visible:1.1)`），负面精简到 424 字符。**皮肤纹理恢复。**

### ⚠️ 第三次验证：去掉所有衣物后，皮肤写实仍然退化（2026-10-17）

**尝试**：先靠 `glossy/oily/shiny` 提光泽 → 失败（过曝 + 更平）；
**再试**：用「头发贴肤 + 汗珠 + 强侧光渐变」替代「织物贴肤」的上下文 → **仍然偏平**。

**结论（重要）**：
> **Illustrious + `feiyu_style` 这套组合，在「没有参照物贴在皮肤上」的情况下，皮肤渲染会退回动漫平涂。**
> **这是当前底模 + 当前 LoRA 组合的能力上限，不是提示词的问题。**

**证据链**：
| 场景 | 皮肤表现 |
| --- | --- |
| 外套搭肩 + 回头看 | ✅ 写实（肩胛骨、脊柱沟清楚） |
| 外套挂小臂 + 正面 | ❌ 平涂 |
| 全裸 + 抱胸 + 头发贴肤 + 汗 | ❌ 平涂（稍有光泽） |

**要再往上走，只有三条路**：
1. **接受**——这套组合就是动漫向，写实皮肤只在「有织物/物体接触皮肤」时出现；
2. **训一个「写实皮肤」LoRA**——用真实质感的皮肤特写（20–40 张）单独训，权重叠加时能补上这一层；
3. **后期修**——用 `sd_inpaint` 局部重绘皮肤区域，配「写实皮肤」提示词。

### ✅ 解决方案：训练 `feiyu_skin` LoRA（2026-10-17 成功）

**结论**：**「没有参照物时皮肤会退化」这个问题，靠训 LoRA 解决了。**

**`feiyu_skin_v1` 训练配置**：
```
素材    140 张（Danbooru：shiny_skin / collarbone / wet_skin，全部 rating:general）
触发词  feiyu_skin
rank    32 / alpha 16
分辨率  1024 · epoch 8 · 140×2×8 = 2240 步
学习率  unet 8e-5 / TE 4e-5
耗时    约 36 分钟
```
**标注**：`feiyu_skin, 1girl, solo, (detailed skin:1.3), (realistic skin texture:1.35), (skin shading:1.25), (skin highlights:1.25), subsurface scattering, smooth skin gradient, close-up on skin`

**验证（叠在两个 LoRA 上出全裸抱胸）**：
```
<lora:feiyu_style_v1:0.85> <lora:feiyu_skin_v1:0.85> feiyu_style, feiyu_skin, ...
```
**结果**：**锁骨、胸口、肩部的皮肤出现明确的质感与柔和反光**，比训练前明显改善；抱胸遮挡合规（乳头未出现）。

**当前完整 LoRA 栈（画写实画风的角色时）**：
```
feiyu_style_v1  :0.85   画风（二次元脸 + 三次元光）
feiyu_skin_v1   :0.85   皮肤质感
（大肥鱼本体的图，则挂 feiyu_earfin_v4 / hand_v3 / body_v2 那一组）
```

### 方案② 实测：RealVisXL + feiyu_animeface（2026-10-17 深夜）

**做法**：底模换 `RealVisXL_V4.0`（写实向）、用 23 张脸特训 `feiyu_animeface_v1` 把脸拉回二次元。

**结果**：**一半成功、一半失败**。

| 维度 | 结果 |
| --- | --- |
| **皮肤质感** | ✅ **写实了**（布料、皮肤的柔和度都对） |
| **脸** | ⚠️ **仍偏写实**（眼睛变窄、鼻子有立体感），二次元比例没完全拉回来 |
| **角色特征** | ❌ **鲸鳍耳、鲸尾全丢了**，头发还被画短了 |
| **腮红** | ⚠️ 过重 |

**根因（关键结论）**：
> **LoRA 不跨底模通用。**
> `feiyu_earfin_v4 / hand_v3 / body_v2` 是在 **Illustrious-XL** 上训的，**搬到 RealVisXL 上就基本失效**——所以耳朵和尾巴全丢。
> 同理 `feiyu_animeface_v1` 是在 RealVisXL 上训的，**在 Illustrious 上也不会灵**。

**这解释了为什么方案②「理论上最对」却在实操上更贵**：
**换底模 = 之前所有角色 LoRA 全部作废，必须在新底模上重训一整套。**

**三条选择**：
1. **在 RealVisXL 上重训全部角色 LoRA**（耳朵/手/身材/脸，4 个）——最彻底，但要 3–4 轮训练；
2. **退回方案①**（Illustrious + 写实皮肤 LoRA），**接受皮肤的上限**；
3. **折中**：Illustrious 为底，**把 `feiyu_skin_v1` 的素材换成 AWPainting 生成的真实质感图**再训一版。

### ✅✅ RealVisXL 全套 LoRA 重训完成 + 叠加规则（2026-10-18 凌晨）

**重训产出**（全部在 RealVisXL_V4.0 上）：
```
feiyu_animeface_v1   脸（23 张脸特写）
feiyu_earfin_v5      耳（32 张）
feiyu_hand_v4        手（63 张）
feiyu_body_v3        身材（128 张）
feiyu_style_v2       画风（23 张）
```
**loss 全部正常收敛**（0.086 ~ 0.17，无 nan/inf）。

## ⚠️ 关键规则：写实底模上，LoRA 权重总和必须 ≤ 1.0～1.2

**实测三组**：
| 配置 | 权重总和 | 结果 |
| --- | --- | --- |
| animeface 0.8 + earfin 0.85（+ 4 个别的） | **4.25** | ❌ 碎片化色块 |
| animeface 0.8 + earfin 0.85 | **1.65** | ❌ **纯黑** |
| **animeface 0.5 + earfin 0.5** | **1.0** | ✅ **完美** |

**原因**：这几个 LoRA 都在写实底模上用二次元素材训，**每个都在学同一个共享任务——「把写实改造成动漫」**。挂两个就是同一件事做两遍，**过度修正直接把画面打死**。
**这和 Illustrious 系不同**：底模本来就是二次元的，各 LoRA 只管自己那块特征，不会共享任务。

**另外发现**：`feiyu_earfin_v5` 单独挂（0.8）时**脸就已经是二次元的**——因为它的 32 张素材本身就是二次元图，**顺带把脸也学进去了**。所以 `animeface` 不是必需，**但降权搭着用效果更稳**。

**成功配方（RealVisXL 底模）**：
```
<lora:feiyu_animeface_v1:0.5> <lora:feiyu_earfin_v5:0.5>
（其余 LoRA 要加就继续摊薄总预算，总额守住 1.0–1.2）
采样：DPM++ 2M SDE + Karras / 36 步 / CFG 6 / 896x1216 → Hires 1.5x
```
