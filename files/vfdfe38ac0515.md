# 手绘感（Painterly / Hand-drawn）提升方案

> 2026-10-18 研究整理。触发点：主人指出成图「AI 感太重、太光滑」，要手绘笔触。

## 一、问题的本质

**AI 图「太光滑」的来源有三个**：

| 来源 | 表现 | 修法 |
| --- | --- | --- |
| **提示词没要笔触** | 模型默认走「干净数字绘」 | 加传统媒材词 |
| **Hires 修复磨平** | 二次采样把笔触抹匀 | **降 denoise、换 upscaler** |
| **素材本身没笔触** | 训出来的 LoRA 也不会有 | 素材要选**看得见笔触**的 |

## 二、提示词层

**正面**：
```
(traditional media:1.3), (painterly:1.35), (visible brushstrokes:1.4),
(canvas texture:1.3), (impasto:1.25), (thick paint:1.25), (layered pigments:1.25),
(imperfect lineart:1.2), (sketchy lines:1.25), (rough edges:1.2),
(color bleeding:1.2), (paper texture:1.2), (subtle grain:1.15),
(varied line weight:1.2), (hand-drawn:1.25)
```

**负面（关键，要压掉「数字光滑感」）**：
```
(3d render:1.35), (smooth digital:1.3), (plastic:1.3), (overpolished:1.3),
(airbrushed:1.25), (digital painting:1.2), (clean gradients:1.2)
```

## 三、采样层（**最容易忽略、效果最直接**）

```
Hires denoising  : 0.4  →  0.25~0.30    ← 降！高 denoise 会把笔触磨平
Hires upscaler   : R-ESRGAN 4x+ Anime6B  ✗
                   换成 R-ESRGAN 4x+  或 latent   ✓  (Anime6B 会平滑)
CFG              : 6.5  →  5.5~6       ← 略降，减少「过度渲染」
steps            : 40   →  42~46
```

## 四、训练层（LoRA 素材的选择）

**核心原则：素材必须「看得见笔触」。**
参考社区同类 LoRA（`Textured Painterly Style` / `layered_pigments` / `Jagged_BrushWorks`）的做法：
- 它们**基于有明显肌理的插画**（油画、厚涂、水彩），**不是干净的平涂**；
- 学到的主要是**画布纹理 + 笔触可见度**这两件事；
- 对「本来就支持 painterly 的底模」起调节作用，对「不支持」的底模**加上这个特性**。

**落到我们的数据集**：
现有素材（暗调写实厚涂那 23 张 + 各角色集的二次元图）**本来就带笔触**，
**所以不需要换素材，只要在标注里把「笔触」写出来**——
**标注写什么，触发词就学什么。**

**标注模板**：
```
feiyu_toon, 1girl, solo, (painterly:1.3), (visible brushstrokes:1.3),
(traditional media:1.25), (canvas texture:1.2), (varied line weight:1.2),
<原有的角色特征词>
```

## 五、其它可试的手段

1. **挂现成的笔触 LoRA**（`Textured Painterly Style` / `layered_pigments`）—— 不用自己训；
2. **后期加纸纹 / 噪点**（局部重绘或外部处理）；
3. **降低 hires 倍率**（1.5 → 1.25）—— 少一次重采样就少一次磨平。
