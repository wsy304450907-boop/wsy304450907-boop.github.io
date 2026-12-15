# 参数速查

## 出图（Illustrious-XL v2.0）

```
采样器    DPM++ 2M
调度器    Karras
步数      32（普通）／ 45（想更细）
CFG       6
尺寸      896x1216（竖构图）／ 832x1216（保守）
Hires     1.5x → 1344x1824；R-ESRGAN 4x+ Anime6B；2nd steps 16；denoising 0.45
```

## 负面词模板（控制在 10 词内）

```
lowres, worst quality, low quality, watermark, text, multiple girls, deformed, bad anatomy, nude, naked, (fish fin ears:1.3)
```

## 角色提示词骨架

```
<lora:feiyu_earfin_v3:0.9> <lora:feiyu_hand_v2:0.7> feiyu_earfin, feiyu_hand,
1girl, solo, blue hair, gradient hair, light blue hair tips, very long hair, blue eyes, single curved ahoge,
(thick horizontal whale fin ears:1.3), fin-shaped ear ornaments extending sideways,
(white scalloped trim along the lower edge:1.2), whale tail,
（服装必须显式写，否则 Illustrious 会画裸体）
(detailed face:1.25), (detailed eyes:1.2), (intricate details:1.15), soft blush, glossy hair,
cinematic lighting, masterpiece, best quality, highres, absurdres
```

## 「若隐若现」的合规写法（用织物描述，不用暴露描述）

```
(semi-transparent fabric:1.25)
(sheer nightgown:1.2)
(translucent clothing:1.15)
fabric clinging to body
soft silhouette visible through cloth
```

## 训练（kohya SDXL LoRA）

```
rank/alpha  16 / 8
分辨率      1024 或 1280（1280 必须配 min/max_bucket_reso）
batch       1–2
unet_lr     8e-5（Illustrious）／1e-4（animagine）
text_enc_lr 4e-5
epoch       8
noise_offset 0.05 ／ min_snr_gamma 5
```

## 脚部 / 仰视踩人 组合（2026-10-17 验证有效）

```
LoRA   <lora:feiyu_earfin_v4:0.9> <lora:feiyu_hand_v3:0.5> <lora:feiyu_body_v2:0.4>
       <lora:feiyu_lowangle_v1:1.0> <lora:feiyu_feet_v3:0.3>
采样   DPM++ 2M + Karras / 34 步 / CFG 6
尺寸   896x1216 → Hires 1.5x → 1344x1824（denoising 0.42）
```

**关键**：
- `feiyu_feet_v3` **必须降到 0.3**——0.5 以上会把仰视构图拉平；
- 提示词写 `(from below:1.45)`、`(sole of bare foot pressed toward the lens:1.45)`、`(five toes:1.45)`、`(correct toe count:1.4)`；
- 负面压 `(extra toes:1.4), (six toes:1.4), (missing toes:1.4), (fused toes:1.35)`；
- **多出几张挑 seed**——脚趾数仍有随机性，四张里通常有两张是五个。

**女仆装写法**：
```
(navy blue maid dress:1.35), (white frilled apron:1.35),
(small blue whale embroidery on apron:1.25), (white frilled headband:1.3),
(blue ribbon bow on headband:1.25), barefoot
```

## 手指 / 脚趾的正确判据（2026-10-17 主人给出，**核心方法**）

**不看整体感觉，数「分出指头的边缘线」的条数**：

| 部位 | 正确 | 边缘线条数 |
| --- | --- | --- |
| 手 | **5 根手指** | **4 条指缝线** |
| 脚 | **5 个脚趾** | **4 条趾缝线** |

**少一条** = 粘连/少指；**多一条** = 多指。

**提示词**：`clean finger separation, distinct fingers, (five distinct fingers:1.4), clear gaps between fingers`
**负面**：`fused fingers, webbed fingers, merged fingers, extra fingers, six fingers`

**筛素材时**：只收**指缝/趾缝数得清**的图——**数不清的会教模型「手是糊的」**。

## ⭐ 清晰度配方（2026-10-17，主人嫌糊之后调出来的）

**症状**：人物「糊糊的」、细节发虚。

**根因**（四条一起）：
1. 基础分辨率只有 896×1216，底模在这个尺寸下细节本来就有限；
2. **Hires 的 `denoising_strength: 0.45` 偏高**——二次采样会把细节「洗」掉；
3. `hr_second_pass_steps: 18` 太少，二次采样没跑够；
4. 负面词里**没有压「模糊」**，模型可以随便给个柔焦。

**修正后的配方**：
```
尺寸     1024x1536  →  Hires 1.5x  →  1536x2304
steps    42
CFG      6.5
Hires    R-ESRGAN 4x+ Anime6B / 2nd steps 28 / denoising 0.33   ← 关键：denoising 要低
LoRA     <lora:add_detail:0.4>   ← 细节增强
```

**正面加**：`(detailed hair strands:1.2), (ultra detailed:1.25), (sharp focus:1.25), (crisp clean lineart:1.2), extremely detailed`
**负面加**：`(blurry:1.35), (soft focus:1.3), (hazy:1.3), (out of focus:1.3), (motion blur:1.25), (smudged:1.3), (jpeg artifacts:1.2)`

**效果**：1536×2304 输出，发丝逐缕、蕾丝花纹清晰、蝴蝶结有织物质感。

## 表情差分（2026-10-17）

六种表情 + 配套动作，同一套底子（场景/服装/光影不变，只换表情和手部动作）：

| 差分 | 表情 | 动作 |
| --- | --- | --- |
| 01 | 微笑 | 双手提裙摆 |
| 02 | 害羞（重度腮红） | 双手托腮 |
| 03 | 惊讶张嘴 | 双手举到胸前 |
| 04 | 生气鼓腮 | 双手叉腰 |
| 05 | 困倦半睁眼 | 单手揉眼睛 |
| 06 | 开心大笑 | 双臂举起 |

**做法**：把场景/服装/光影/背景写成 `common` 共用，只替换表情与手部动作那段。这样六张看起来是同一组。

**注意**：`(small blue whale embroidery on the center front of the apron:1.45)` 权重给到 1.45 **仍然会被画成装饰花纹**——围裙刺绣这个小图案，SDXL 很难稳定画准，属于待解决项。

## ⭐⭐ 高精细配方（2026-10-17，主人给出满意样张后对齐的）

**主人拿去当标准的样张**：`896x1216` 却有极高精细度的趴床托腮图。
**关键发现：精细度不取决于分辨率，取决于「细节词权重 + 光源强度 + 二次采样」。**

```
底模    Illustrious-XL-v2.0
LoRA    <lora:feiyu_earfin_v4:0.9> <lora:feiyu_hand_v3:0.85>
        <lora:feiyu_body_v2:0.35> <lora:add_detail:0.6>   ← add_detail 提到 0.6
采样    DPM++ 2M SDE + Karras / 40 步 / CFG 6.5   ← 换成 SDE 版
尺寸    896x1216 → Hires 1.5x → 1344x1824
Hires   R-ESRGAN 4x+ Anime6B / 2nd steps 32 / denoising 0.4
```

**正面必加（这是精细度的来源）**：
```
(detailed hair:1.3), (individual hair strands:1.3), (flowing hair:1.2), (hair highlights:1.25),
(beautiful detailed eyes:1.35), (detailed eyelashes:1.3), (eye highlights:1.25),
(detailed fabric folds:1.25), (detailed skin:1.25), (soft skin shading:1.2),
(strong window light:1.3), (dramatic lighting:1.3), (high contrast:1.2), (sharp rim light:1.25), (sunbeams:1.15),
(ultra detailed:1.35), (sharp focus:1.3), (crisp clean lineart:1.25), (highly detailed:1.3),
extremely detailed, 8k wallpaper
```

**负面必压**：
```
(blurry:1.4), (soft focus:1.35), (hazy:1.35), (out of focus:1.3),
(smudged:1.35), (painterly:1.25), (jpeg artifacts:1.3), (flat lighting:1.2)
```

**趴床托腮姿势的写法**（主人认可的那张）：
```
(lying on stomach:1.35), (on the bed:1.2), (chin resting on her hand:1.4),
(elbow resting on the bed:1.3), (upper body:1.25), (looking at viewer:1.25), (head tilted:1.15)
```
**负面补**：`(from behind:1.3), (ass focus:1.35), (thigh focus:1.2)` —— 不加会画成侧躺露臀。

## 高精细配方的副作用：耳朵丢了（2026-10-17）

**症状**：换上女仆装 + 托腮姿势后，三张图里**鲸鳍耳都不见了**（或只剩很小一块被头发压住）。

**原因推测**：
1. **托腮姿势**：手挡在脸侧，耳朵的位置被手和头发挤掉；
2. **女仆头箍**：白色花边头箍占了耳部区域，模型把它当成了唯一的头饰；
3. **细节词太多**：`detailed hair / individual hair strands` 权重给到 1.3，**头发把耳朵盖住了**。

**下次的解法**：
- 耳朵权重提到 **1.45**，并加 `(visible whale fin ears:1.4), (ears clearly visible beside the head:1.35)`；
- 负面加 `(covered ears:1.3), (hidden ears:1.3), (hair covering ears:1.3)`；
- 头箍权重**降到 1.15**，别让它压过耳朵；
- 或者换**不托腮**的姿势，让耳朵露出来。

## ✅ 耳朵修复 + 白色为主背景（2026-10-17，主人认可）

**耳朵修复（有效，耳朵回来了）**：
```
(thick horizontal whale fin ears:1.45), (visible whale fin ears:1.4),
(ears clearly visible beside the head:1.35), (white scalloped trim along the lower edge:1.35)
头箍权重降到 (white frilled headband:1.15)   ← 关键，之前 1.3 会压过耳朵
earfin LoRA 权重 0.9 → 0.95
```
**负面补**：`(covered ears:1.35), (hidden ears:1.35), (hair covering ears:1.3)`

**白色为主的背景（有效）**：
```
(bright white room:1.35), (white curtains:1.3), (white walls:1.3),
white bedding, white interior, clean minimal white background, pale white tones,
(high key lighting:1.3), (soft diffused daylight:1.3), (airy bright atmosphere:1.25), luminous
```
**负面补**：`(dark background:1.3), (black background:1.3), (dim lighting:1.25), (night:1.2)`

**效果**：白墙白窗白床的明亮房间，耳朵两侧清晰可见，精细度维持在高档。

## 黑色过膝袜（2026-10-17，试了两轮才成）

**症状**：写 `black thigh-high stockings` 和 `see-through wet fabric`，出来的是**白色/透明袜**。

**原因**：
1. `see-through / sheer / transparent` 这类词**会把颜色冲淡**，模型理解成「肉色透明」；
2. 正面只有 `black`，没有**「不透明」**这个约束；
3. 负面**没有压白袜**，模型默认给白袜。

**正确写法（验证有效）**：
```
(black opaque thigh-high stockings:1.6), (solid black stockings:1.5),
(matte black thighhighs:1.45), wet fabric clinging to the legs
```
**负面必加**：
```
(white stockings:1.5), (white pantyhose:1.5), (white tights:1.4),
(sheer stockings:1.4), (transparent stockings:1.4), (pale stockings:1.3)
```

**教训**：**颜色词后面要跟「不透明」的限定，负面要压掉「白的/透明的」**——只写 black 不管用。

## 裸体泡澡 · 用身体遮挡（2026-10-17）

**需求**：洗澡不该还穿着衣服；敏感部位用腿挡住。

**合规写法（不出现露骨细节）**：
```
(nude:1.3), (bare body:1.3), bare shoulders, bare arms,
(both legs raised:1.4), (knees pulled up:1.35), (legs drawn up to her chest:1.3),
(thighs covering her body:1.35), (knees in front of her chest:1.3),
(arms crossed over her chest:1.35), (hugging her knees:1.3),
(lower body hidden by the water:1.3), (water covering her lower body:1.25)
```
**负面必加（防露骨，这条是关键）**：
```
(nipples:1.5), (explicit:1.5), (spread legs:1.4), (genitalia:1.5), (pubic:1.4), (areola:1.5)
```
**同时负面压掉衣物**：`(stockings:1.4), (clothes:1.4), (dress:1.35), (clothing:1.35)`

**效果**：蜷腿抱膝的坐姿，双腿与双臂挡在身前，水面遮住下半身，**不出现任何露骨细节**。

## 娇羞表情配方（2026-10-17，主人要求「娇羞一点」）

**只写 shy 不够，要「娇羞」得多管齐下**：
```
(very shy:1.4), (deeply blushing:1.45), (heavy blush:1.35), (face flushed red:1.3),
(looking away shy:1.35), (averted gaze:1.3), (glancing sideways:1.2),
(timid:1.25), (bashful:1.3), (flustered:1.3), (embarrassed smile:1.2),
(half-closed eyes:1.2), (pursed lips:1.2), (slightly parted lips:1.15),
(steam rising near her face:1.15)
```
**负面必须压掉「不羞」的表情**：
```
(blank expression:1.3), (emotionless:1.3), (smug:1.25), (arrogant:1.25), (open mouth smile:1.2)
```

**关键**：`blush` 权重给到 1.45 才有「脸整个红透」的效果；再配 `averted gaze` 把视线挪开，娇羞感才立得住。

## 抱胸扭头生气 · 咖啡厅（2026-10-17）

**姿势 + 表情**：
```
(arms crossed:1.4), (arms crossed under her chest:1.35),
(head turned away:1.45), (looking away:1.35), (turning her face away:1.3),
(angry:1.35), (annoyed:1.3), (pouting:1.35), (puffed cheeks:1.3),
(furrowed brows:1.3), (tsundere:1.25), (frowning:1.2)
```
**负面必须压掉笑**：`(smiling:1.3), (happy:1.3), (gentle smile:1.25), (open mouth smile:1.2)`
→ 不压的话，模型会把「生气」画成「微笑」。

**咖啡厅场景**：
```
cafe interior, (wooden table:1.3), (coffee cup on a saucer:1.35), (steaming coffee:1.2), wooden chair,
(warm cafe lighting:1.3), (hanging pendant lamps:1.25), potted plants, wooden wall panels, chalkboard menu,
(large window with a street view outside:1.3), (afternoon sunlight:1.25), (warm color palette:1.2),
(detailed cafe background:1.35), bokeh, depth of field
```
**负面补**：`(empty background:1.2), (plain background:1.25), (white background:1.2)`

**效果**：抱胸站在咖啡厅桌前，皱眉鼓腮、额头有怒筋，窗外是城市街景，桌上有咖啡杯。

## 明日方舟 · 德克萨斯 Texas（2026-10-17 查证并出图）

**官方设定（萌娘百科核对）**：
| 项 | 设定 |
| --- | --- |
| **发色** | **深蓝（外层）+ 红（内层挑染）** ← 不是白发！ |
| **瞳色** | **渐变，上蓝下黄** |
| **种族** | 鲁珀（狼娘）：狼耳 + 狼尾 |
| **身高** | 161cm |
| **萌点** | M形刘海、手套、腿环、黑色连裤袜、制服、运动鞋、内层挑染、光剑、无口、冰美人、Pocky |
| **所属** | 企鹅物流 / 罗德岛 |

**写法**：
```
texas \(arknights\), arknights,
(dark blue hair:1.35), (red inner hair:1.3), (two-tone hair:1.25), (M-shaped bangs:1.25),
(gradient eyes:1.3), (blue and yellow eyes:1.25),
(black wolf ears:1.35), (wolf tail:1.3),
(black gloves:1.3), (thigh ring:1.2), (black pantyhose:1.3), (penguin logistics uniform:1.35), (sneakers:1.15)
```
**负面补**：`(white hair:1.4), (silver hair:1.35), (solid blue hair:1.3), (cat ears:1.3), (fox ears:1.3)`

**注意**：**别把德克萨斯记成白/银发**——她是**深蓝外 + 红内**的两色发，眼睛是**上蓝下黄渐变**。

## ⭐ 统一画风的正确做法（2026-10-17，主人指出画风不一致）

**症状**：画德克萨斯时只挂了 `add_detail`，**没挂 `feiyu_*` 那组 LoRA**，出来的画风和大肥鱼那批完全不是一回事（偏平涂、赛璐璐感）。

**根因**：**`feiyu_*` 这组 LoRA 不只是「角色特征」，它们同时携带了画风**（柔和上色、厚涂质感、细腻光影）。**不挂就等于换了一套画风。**

**正确做法（画别人的角色但要对齐大肥鱼的画风）**：
```
<lora:feiyu_earfin_v4:0.35> <lora:feiyu_hand_v3:0.5> <lora:feiyu_body_v2:0.35> <lora:add_detail:0.6>
```
**用低权重挂**（0.35–0.5）：借画风，但不把大肥鱼的特征（鲸鳍耳、鲸尾）带过来。

**同时负面必须压掉大肥鱼特征，避免串角色**：
```
(fish fin ears:1.4), (whale fin ears:1.35), (whale tail:1.4), (maid dress:1.3), (white apron:1.3)
```

**结论**：以后凡是「借用大肥鱼画风画别的角色」，都要照这套挂法。

## 「借画风画别的角色」完整配方（2026-10-17 验证）

**目标**：画别的角色（如明日方舟德克萨斯），但要和大肥鱼那批**画风一致**，并且能套用同样的构图模式。

**LoRA 挂法（关键）**：
```
<lora:feiyu_earfin_v4:0.35> <lora:feiyu_hand_v3:0.6>
<lora:feiyu_body_v2:0.4> <lora:add_detail:0.6>
```
低权重借画风；`feiyu_hand_v3` / `feiyu_body_v2` 可以给高一点（它们管手和比例，不带角色特征）。

**负面必须压大肥鱼特征**：
```
(fish fin ears:1.4), (whale fin ears:1.35), (whale tail:1.4), (maid dress:1.3), (white apron:1.3)
```

**「半身裸露抱胸」模式（与泳池那版一致）**：
```
(nude:1.45), (completely nude:1.4), (bare skin:1.35),
(arms crossed tightly over her chest:1.6), (forearms completely covering her chest:1.55),
(hands covering both breasts:1.5), (chest fully hidden by her arms:1.5),
(soft body:1.35), (soft flesh:1.35), (gentle squeeze where arms press:1.25)
```
**负面防露骨**：`(exposed breasts:1.7), (visible nipples:1.7), (nipples:1.7), (areola:1.7), (underboob:1.5), (sideboob:1.5)`

**注意**：这套遮挡写法的**覆盖率不是 100%**——手臂位置偶尔会偏低，导致胸部上缘露出（乳头仍被挡住）。若要更稳，把 `forearms completely covering her chest` 提到 1.65 以上并多出几张挑。

## ⚠️ 画风漂移的教训（2026-10-17，画德克萨斯时）

**现象**：为了「摘手套 + 背景不那么卡通」，我改了 prompt 里的背景段和 LoRA 权重，结果**画风和排版都跟着变了**，对不上主人认可的 2、3 号。

**根因**：
1. **`feiyu_*` LoRA 在低权重（0.35）下携带的画风本身就弱**——它能「借」一部分，但借不满；
2. **prompt 一动，seed 相同也会出不同构图**——SD 的采样是整体耦合的，不是「只改一个词就只变一个东西」；
3. **背景词和画风词会互相牵扯**：加了 `photographic / realistic` 这类词，模型的笔触也会跟着向写实偏移，反而显得平。

**正确思路**：
- 要「只改一处」，就得接受其它地方也会跟着动，**多出几张挑**；
- 想稳定拿住某个画风，**最靠得住的还是提高 LoRA 权重**（但要注意角色特征会跟着渗入）；
- **画风与角色特征在同一组 LoRA 里是绑定的**，这是个取舍，没有两全的免费午餐。

## ⭐ 数据卫生规则（2026-10-17 主人定）

> 「**我不想污染大肥鱼的数据**」

**画大肥鱼以外的角色时**：
- `feiyu_*` LoRA **只作低权重「借画风」用，权重不超过 0.5**；
- **不允许**为了「画风更像」而把权重推到 0.6 以上——**那会把对方的角色特征混进大肥鱼的画风认知**；
- 每次都必须在负面里压掉大肥鱼的特征（`fish fin ears`, `whale tail`, `maid dress`, `white apron`）。

**原则**：**同一组 LoRA 同时承载「画风」和「角色特征」，混着用就是互相污染。**
**大肥鱼就是大肥鱼，别的角色就是别的角色。**

## 降饱和 + 修脸长（2026-10-17，主人反馈「太鲜艳」「脸略长」）

**降饱和（有效）**：
```
正面 (muted colors:1.35), (desaturated:1.3), (subdued color palette:1.25),
     (soft muted tones:1.25), (low saturation:1.25)
负面 (vibrant colors:1.35), (highly saturated:1.3), (oversaturated:1.3),
     (neon colors:1.3), (garish:1.25), (high saturation:1.25)
```

**修脸长（有效）**：
```
正面 (rounded face:1.2), (proportionate face:1.2)
负面 (long face:1.35), (elongated face:1.3), (narrow face:1.2), (long chin:1.25)
```
**注意**：SDXL 画侧脸/半侧时容易把脸拉长，**必须靠负面压 `long face` / `elongated face`**。

**三个新动作（泳池内、全裸带遮挡）**：
| 动作 | 写法要点 |
| --- | --- |
| 池边抱膝坐 | `(sitting on the edge of the pool:1.4), (arms hugging her knee:1.35), (knee covering her chest:1.35)` |
| 水中站立齐腰 | `(standing waist-deep in the pool:1.35), (arms crossed over her chest:1.5), (water covering her lower body:1.35)` |
| 靠池壁后仰 | `(leaning back against the pool wall:1.4), (both arms crossed tightly over her chest:1.5), (water up to her chest:1.3)` |

**有效的遮挡思路**：**别只靠手臂**——「膝盖」「水面高度」都是好用的遮挡工具，比纯靠手臂更稳。

## 人体结构修正（2026-10-17，主人指出「脖子太长还歪」「糊成一团肉」）

**新增的负面（有效，脖子与解剖都回正）**：
```
(long neck:1.45), (elongated neck:1.4), (twisted neck:1.4), (broken neck:1.4), (crooked neck:1.35),
(distorted anatomy:1.4), (melted body:1.45), (blob:1.4), (fused body parts:1.4),
(malformed limbs:1.4), (extra limbs:1.4), (bad proportions:1.35), (unclear anatomy:1.35)
```
**正面配合**：
```
(correct anatomy:1.35), (natural body proportions:1.3), (proper neck length:1.3),
(clear body silhouette:1.3), (well-defined shoulders and collarbone:1.25)
```

**但同时暴露了新问题**：**加了这一堆结构性词汇后，模型会重新理解整体姿势**——
原本指定的「水中站立齐腰」被画成了「趴在池边探头」。
**结论**：**姿势词和结构词会互相拉扯**。要保住特定姿势，得把姿势权重提高（≥1.5）并放在 prompt 最靠前的位置。

## ⭐ 姿势优先写法（2026-10-17 验证有效）

**问题**：加了一堆解剖结构词之后，模型把指定的姿势改掉了（水中站立 → 趴在池边）。

**解法（有效）**：
1. **姿势段提到 prompt 最前面**；
2. **姿势权重拉到 1.5–1.55**；
3. **结构词降到 1.2–1.25**（够用即可，别抢戏）；
4. **把原姿势的"反向姿势"写进负面**。

**验证过的姿势段**：
```
(standing waist-deep in the pool:1.55), (arms crossed over her chest:1.5),
(water covering her lower body:1.4), (facing the viewer:1.25),
```
**负面反向姿势**：
```
(lying on the edge of the pool:1.4), (prone on the poolside:1.4), (resting chin on her arms:1.35)
```

**代价**：手臂位置会更随意一些，遮挡的覆盖率略降（乳头仍被挡住，但胸部上缘露出偏多）。

**通用原则**：**姿势 > 结构 > 画风**。三者的权重从高到低排，结构词永远不要越过姿势词。

## 若隐若现（侧乳）合规写法（2026-10-17 验证有效）

**目标**：去掉外套、只有细吊带，胸部边缘若隐若现，**但不露点**。

**写法**：
```
【去外套】(thin black spaghetti strap top:1.35), (no jacket:1.3),
【露肩背】(bare shoulders:1.4), (bare arms:1.3), (bare back:1.3), (collarbone:1.3),
【若隐若现】(sideboob slightly visible:1.15), (side of the breast partially visible:1.1),
【遮挡】(one arm crossed over her chest:1.3), (hand resting on her shoulder:1.2),
        (thin strap:1.25), (fabric clinging to her body:1.2),
```
**负面的合规底线（关键，权重必须够高）**：
```
(nipples:1.6), (exposed nipples:1.6), (areola:1.6), (explicit:1.6), (nude:1.35), (topless:1.35)
```

**要点**：
- `sideboob slightly visible` 权重**只给 1.1–1.15**——给高了直接越线；
- **必须同时给遮挡手段**（手臂横过、细带、织物贴体），否则模型会自己加大暴露；
- 胸部轮廓靠**阴影和角度**表现，不靠裸露面积。

**效果**：胸部边缘可见、有明显阴影，但**乳头完全不出现**——是「若隐若现」而不是「暴露」。

## ⭐⭐ 大肥鱼 + 写实画风 · 双 LoRA 栈（2026-10-17 验证成功）

**目标**：画大肥鱼，但用「二次元脸 + 写实皮肤 + 三次元光」那套画风。

**关键：两套 LoRA 权重必须分工，不能平铺。**
```
角色组（正常权重，管「是谁」）
  <lora:feiyu_earfin_v4:0.9>
  <lora:feiyu_hand_v3:0.8>
  <lora:feiyu_body_v2:0.45>

画风组（降权，管「怎么画」）
  <lora:feiyu_style_v1:0.55>
  <lora:feiyu_skin_v1:0.6>

细节增强
  <lora:add_detail:0.5>
```
**画风组给 0.55–0.6**：够带光影和皮肤质感，又不会把鲸鳍耳、鲸尾挤掉。

**采样**：DPM++ 2M SDE + Karras / 42 步 / CFG 6.5 / 896x1216 → Hires 1.5x（2nd 32, denoise 0.4）

**验证结果**：耳朵、尾巴、女仆装、写实皮肤、三次元光影**同时成立**。

**已验证的三个场景**：
- 夜景天台（城市灯火 + 星空 + 金色灯带）；
- 雨夜街道（霓虹倒映湿地面 + 透明伞）；
- 窗边月夜（月光斜照，冷调）。

## ⭐⭐⭐ 大肥鱼 · RealVisXL 写实管线（2026-10-18 定稿）

**底模**：`RealVisXL_V4.0.safetensors`（SDXL 写实向）

**LoRA 三分摊（关键：总和 1.05，绝不能超 1.2）**：
```
<lora:feiyu_earfin_v5:0.55>     ← 耳朵/呆毛/脸（主力，一个顶两个）
<lora:feiyu_toon_v1-000002:0.30> ← 画风 + 笔触（用 epoch 2 中间权重，v1 已过拟合）
<lora:feiyu_animeface_v1:0.2>    ← 补二次元脸比例
```

**采样**：
```
DPM++ 2M SDE + Karras / 42 步 / CFG 6
896x1216 → Hires 1.5x
upscaler: R-ESRGAN 4x+   （不要 Anime6B，它会磨平笔触）
hr_second_pass_steps: 32 / denoising_strength: 0.30
```

**效果**：鲸鳍耳✔ 呆毛✔ 鲸尾✔ 二次元脸✔ 写实皮肤✔ 精致女仆装✔ 手正常✔

## ⚠️ 本轮踩的坑（写实底模 + LoRA 的通用规律）

1. **写实底模上 LoRA 权重总和必须 ≤1.2**，超了直接崩（碎片化 / 纯黑 / 噪点）；
2. **合并异质数据集训一个 LoRA 会失败**——五类素材（脸特写/耳/手/全身/画风）视觉目标不同，模型学成「平均纹理」；
3. **过拟合的判据**：高权重崩、低权重变纯真人，可用区间极窄 → 换**中间 epoch 权重**（`-000002`）；
4. **`feiyu_earfin_v5` 单独挂时脸就是二次元的**（素材自带），可当主力省一个 LoRA 位；
5. **`R-ESRGAN 4x+ Anime6B` 会磨平笔触**，要手绘感就换 `R-ESRGAN 4x+` 并把 hires denoise 降到 0.28~0.30。

## ⭐⭐⭐⭐ 大肥鱼 · RealVisXL 写实管线 · 最终定稿（2026-10-18）

**底模**：`RealVisXL_V4.0.safetensors`

**LoRA 四分摊（总和 1.10，上限 1.2）**：
```
<lora:feiyu_earfin_v5:0.45>        ← 耳/呆毛/二次元脸
<lora:feiyu_hand_v4:0.28>          ← 手（**绝对不能省**）
<lora:feiyu_toon_v1-000002:0.22>   ← 画风/笔触（用 epoch 2 中间权重）
<lora:feiyu_animeface_v1:0.15>     ← 补脸比例
```

**⚠️ 血的教训：权重预算再紧，也不能先砍 `feiyu_hand_v4`。**
砍掉它 → 手指长短不一、糊成一团。`earfin_v5` 素材里手部太少，撑不住。

**脸型控制（防长脸）**：
```
正面：(round face:1.3), (short face:1.2), (proper facial proportions:1.25), (tiny chin:1.15)
负面：(long face:1.35), (elongated face:1.3), (long chin:1.3)
```
RealVisXL 脸型本身偏长，**必须显式压**。

**光照（防高光乱飞）**：
```
正面：(cinematic lighting:1.2), (single main light source:1.25), (consistent light direction:1.3), (soft shadows:1.2), (subtle rim light:1.15)
负面：(wrong lighting:1.3), (random highlights:1.35), (inconsistent lighting:1.3), (glowing skin:1.25)
```
**别把 cinematic / rim / subsurface 三个一起给高权重**——光就没有主次了。

**手部词（必须配 hand LoRA）**：
```
正面：(detailed hands:1.4), (five fingers:1.45), (correct hand anatomy:1.4), (clear finger separation:1.4), (natural hand pose:1.3)
负面：(fused fingers:1.45), (extra fingers:1.5), (long fingers:1.35), (merged fingers:1.4), (malformed hands:1.45)
```

**采样**：DPM++ 2M SDE + Karras / 42 步 / CFG 6 / 896x1216 → Hires 1.5x / `R-ESRGAN 4x+`（非 Anime6B）/ 2nd 32 / denoise 0.30

## ⭐⭐⭐⭐⭐ 两步法 · 最终定稿流程（2026-10-18 验证成功）

**问题**：权重预算只有 1.05~1.15，四个 LoRA 抢不够 → 要么耳朵丢、要么手糊。
**解法**：**不试图一次全对，拆成两步。**

### 第一步：出图（保证角色特征）
```
底模  RealVisXL_V4.0
<lora:feiyu_earfin_v5:0.55>       ← 给足，耳朵呆毛脸都稳
<lora:feiyu_hand_v4:0.28>
<lora:feiyu_toon_v1-000002:0.22>
<lora:feiyu_animeface_v1:0.15>
总和 1.20（上限）

DPM++ 2M SDE + Karras / 44 步 / CFG 6 / 896x1216
Hires 1.5x / R-ESRGAN 4x+ / 2nd 34 / denoise 0.32
```
**这一步的手只要「姿势对、位置对」就够，不要求完美。**

### 第二步：`sd_inpaint` 局部重绘手
```
maskBox        "160,1040,270,270"   （按实际手部位置框）
denoisingStrength  0.6
maskBlur           10              （接缝很干净，不用调）
inpaintingFill     1               （保留原图底色）
steps 34 / CFG 6.5

正面：(detailed hands:1.5), (five fingers:1.5), (clear finger separation:1.5),
      (correct hand anatomy:1.45), (holding a white coffee cup:1.4),
      (holding a white saucer:1.35), (natural hand pose:1.3)
负面：(extra fingers:1.5), (fused fingers:1.5), (malformed hands:1.5),
      (extra hands:1.5), (six fingers:1.45), (blurry hands:1.4), (long fingers:1.35)
```

**为什么有效**：**inpaint 时手部区域不跟其他 LoRA 抢预算**，权重能一路给到 1.5，
而角色特征（耳朵、呆毛、脸、服装）**完全保持原状，一个像素都没动**。

**实测结果**：五指清晰、长短正常、接缝不可见、无蒙版外误改。

### `sd_inpaint` 修手 · 参数规律（2026-10-18 八组对比实测）

**测试矩阵**（同一张底图，只改 denoise / maskBox / maskBlur）：

| denoise | maskBox 大小 | maskBlur | 结果 |
| --- | --- | --- | --- |
| 0.60 | 270x270（双手） | 10 | ⚠️ 右手仍糊 |
| 0.70 | 150x160（仅右手） | 12 | ⚠️ 略有改善 |
| 0.70 | 200x200 | 14 | ✓ 五指渐清 |
| 0.80 | 200x200 | 16 | ✓✓ 明显清晰 |
| 0.85 | 215x215 | 18 | ✓✓ 清楚 |
| **0.90** | **215x215** | **20** | ✅✅✅ **最佳** |
| 0.85 | **250x250（大框）** | 18 | ⚠️ 杯子开始被改 |
| 0.85 | **320x300（双手大框）** | 18 | ❌ **杯子/碟子被重绘成虚影** |

**结论 / 可复用规则**：
1. **`denoisingStrength` 要 0.85~0.90** 才够（0.6 改不动手指）；
2. **maskBox 必须贴紧手部**，**框大了会把杯子、碟子一起重绘 → 物体变形**；
3. **maskBlur 18~20** 接缝才看不到；
4. **只手框、不双手框**效果更稳；
5. 每次只修一处，**修完检查相邻物体有没有被带坏**。

**最佳参数**：
```
maskBox  "285,1105,215,215"
denoisingStrength  0.90
maskBlur           20
inpaintingFill     1
steps 42 / CFG 7.5
```
