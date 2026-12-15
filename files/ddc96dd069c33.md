---
title: "《太阳辐射传输方程的解（4-1 Solution of solar RTE）》精读笔记"
aliases: [太阳RTE的解, 4-1 辐射传输, 单次散射近似, Eddington近似, 二流近似]
author: 吴琨（Kun Wu，南京信息工程大学大气科学学院）
year: 2026
type: slides
url: "4-1-Solution of solar RTE.pdf"
tags: [精读, 大气物理, 辐射传输, 散射, 卫星遥感]
created: 2026-11-25
status: 已完成
---

# 《太阳辐射传输方程的解》精读笔记

> 一句话：上一讲（3-1）把散射拆成了 $\omega$、$P$、$g$、$\tau$ 几个参数，这一讲把这些参数塞进辐射传输方程（radiative transfer equation, RTE）并**解出来**——先给不算散射的 Beer 定律、再给只算一次散射的解析解（卫星反演气溶胶光学厚度的地基），最后给算多次散射的三种数值方法（SHM / DOM / Adding）和它们的工业实现 DISORT。

---

## 0. 读前须知

### 0.1 这一讲在整门课里的位置

| 讲次 | 干什么 | 本讲用到的结论 |
| --- | --- | --- |
| 3-1 散射基础 | 用复折射率 $m$ 与尺度参数 $x$ 判散射机制，定义 $\omega=\beta_s/\beta_e$、相函数 $P(\Theta)$、不对称因子 $g$ | 全部直接搬进源函数 |
| 3-2/3-3（若讲过） | 散射的定量计算（米理论、几何光学） | 只用到 $\beta_s,\beta_a$ 的数值 |
| **4-1（本讲）** | **解 RTE**：从光束消光一路解到整层反射率 | 本文 |
| 4-2（后续） | 热红外、地气系统 | 本讲的 $B[T]$ 项会展开 |

一句话：**上一讲回答"散射有多强、往哪散"，这一讲回答"光穿过这层大气后剩多少、卫星看到什么"。**

### 0.2 符号表（同一字母在两处含义不同，本表按首次出现顺序列）

| 符号 | 含义 | 单位 / 取值 |
| --- | --- | --- |
| $I_\lambda(s)$ | 单色辐射强度（radiance，radiant intensity），沿射线方向单位面积单位立体角的功率 | $\mathrm{W\,m^{-2}\,sr^{-1}\,\mu m^{-1}}$；后面简写为 $I$ |
| $k_\lambda$ | 质量消光截面（mass extinction cross section），也叫质量消光系数 | $\mathrm{m^2\,kg^{-1}}$ |
| $\rho_\lambda$ | 吸收/散射物质的质量密度 | $\mathrm{kg\,m^{-3}}$ |
| $s$ | 沿射线的路径长度 | $\mathrm{m}$ |
| $j_\lambda$ | 源函数系数（source function coefficient），描述发射与多次散射带来的强度增加 | $\mathrm{W\,m^{-3}\,sr^{-1}}$ |
| $J_\lambda\equiv j_\lambda/k_\lambda$ | 源函数（source function），与强度同量纲 | $\mathrm{W\,m^{-2}\,sr^{-1}\,\mu m^{-1}}$ |
| $\beta_\lambda$ | 体消光系数 $\beta_\lambda=k_\lambda\rho_\lambda$ | $\mathrm{m^{-1}}$ |
| $\tau_\lambda(s_1,s_0)$ | 光学厚度（optical depth） | 无量纲，$\tau=\int\beta_\lambda\,\mathrm{d}s$ |
| $\tau^{*}$ | 整层总光学厚度（total optical depth） | 无量纲，大气的"厚度尺" |
| $z$ | 垂直坐标（高度） | $\mathrm{m}$ |
| $\mu$ | 观测方向的天顶角余弦，$\mu=\cos\theta$ | $0<\mu\le1$ 表示向上，$\mu<0$ 表示向下 |
| $(\mu,\phi)$ | 观测方向（出射方向） | $\mu\in[-1,1]$，$\phi\in[0,2\pi]$ |
| $(\mu_0,\phi_0)$ | 太阳直射方向；注意直射是**下行**，在天顶角的写法里对应 $-\mu_0$ | $\mu_0=\cos\theta_0>0$ |
| $F_\odot$ | 太阳入射的净通量（parallel beam flux），大气顶处 | $\mathrm{W\,m^{-2}\,\mu m^{-1}}$ |
| $\omega$ | 单散射反照率（single-scattering albedo），$\omega=\beta_s/\beta_e$ | 无量纲，$0\le\omega\le1$ |
| $P(\mu,\phi;\mu',\phi')$ | 散射相函数（scattering phase function） | 无量纲，$\frac{1}{2}\int_{-1}^{1}P\,\mathrm{d}\cos\Theta=1$ |
| $P(\mu,\mu')$ | 无方位依赖时的方位平均相函数 | 无量纲，见 §3.5 |
| $g$ | 不对称因子（asymmetry factor），$g=\langle\cos\Theta\rangle$ | $[-1,1]$ |
| $b$ | 后向散射比（backscatter fraction），$b=(1-g)/2$ | $[0,1]$ |
| $B[T(\tau)]$ | 普朗克函数（Planck function），温度为 $T$ 处的黑体辐射 | $\mathrm{W\,m^{-2}\,sr^{-1}\,\mu m^{-1}}$ |
| $R$ | 双向反射率（bidirectional reflectance） | 无量纲 |
| $I^\uparrow,\,I^\downarrow$ | 上行 / 下行辐射强度（向上为 $\mu>0$） | 同 $I$ |
| $F^\uparrow,\,F^\downarrow$ | 上行 / 下行漫射通量密度（diffuse flux density） | $\mathrm{W\,m^{-2}\,\mu m^{-1}}$ |
| $M,N$ | 二流近似里的组合变量，$M=I^\uparrow+I^\downarrow$，$N=I^\uparrow-I^\downarrow$ | 同 $I$ |
| $K,H$ | 积分常数，由边界条件定 | 由题目定 |
| $u,v,a,k,\varepsilon,\gamma,\alpha,\beta,Z_1,Z_2$ | SHM/DOM 解法的中间参量 | 见 §5 |
| $\varpi_\ell$（讲义写作 $\tilde{\omega}_\ell$） | 相函数的 Legendre 展开系数 | 无量纲，与 3-1 讲的 $\varpi_\ell$ 同义 |

> **两个反复出现的符号陷阱**（先记住，后面会再用）：
> 1. **$s$ 在这里是路径长度**，不是 3-1 讲里"特征根虚部"那个 $s$，也不是 ODE 课里的 Laplace 像变量——本讲没有 Laplace。
> 2. **$\omega$ 与 $\varpi_\ell$ 长得像但不是一回事**：$\omega$ 是单散射反照率（一个数），$\varpi_\ell$（讲义写成 $\tilde{\omega}_\ell$）是相函数展开系数的第 $\ell$ 项（一串数）。

### 0.3 全讲的逻辑链

$$
\underbrace{\text{消光}}_{\S1.1}+\underbrace{\text{源函数}}_{\S1.2}
\to\underbrace{\text{RTE 的一般形式}}_{\S1.3}
\to\underbrace{\text{无源}\Rightarrow\text{Beer 定律}}_{\S2}
\to\underbrace{\text{平面平行}}_{\S3}
\to\underbrace{\text{只留一次散射}}_{\S4}
\to\underbrace{\text{多次散射的三种解法}}_{\S5}
\to\underbrace{\text{DISORT}}_{\S6}
$$

---

## 1. 辐射传输方程（RTE）怎么来的

### 1.1 消光：一束光穿过薄层会变暗

**它解决什么问题**：给一段厚度 $\mathrm{d}s$ 的介质，算穿过去的光强少了多少。

Page 3 的推导只用一句话：**强度的减少来自介质对它的吸收与散射**。画一根铅笔光束通过厚度 $\mathrm{d}s$ 的薄片，进入时 $I_\lambda$、出射时 $I_\lambda+\mathrm{d}I_\lambda$，则

$$
\mathrm{d}I_\lambda=-k_\lambda\,\rho_\lambda\,I_\lambda\,\mathrm{d}s .
$$

逐项读：$k_\lambda$ 是"每千克物质挡掉多少"（质量消光截面），$\rho_\lambda$ 是"每立方米有多少物质"，两者相乘 $k_\lambda\rho_\lambda=\beta_\lambda$ 是"每米挡掉多少"（体消光系数）。负号表示**越走越暗**。

**这一步的物理含义**：消光是**正比于强度**的——光越强，被挡掉的绝对量越大，但**被挡掉的比例**只取决于介质（$k_\lambda\rho_\lambda\mathrm{d}s$）。这是后面能解出指数解的根本原因。

### 1.2 源函数：一束光穿过薄层也可能变亮

**它解决什么问题**：真实大气里，介质自己会**发射**，别处散射来的光也会**拐进**这条光束。这两件事都让 $I_\lambda$ 增加。

Page 4 的处理是**把两种"增亮"打包成一个系数** $j_\lambda$：

$$
\mathrm{d}I_\lambda=j_\lambda\,\rho_\lambda\,\mathrm{d}s .
$$

讲义原文：*"We define the source function coefficient $j_\lambda$ such that the increase in intensity due to emission and multiple scattering is given by..."*

注意这里 $\mathrm{d}I_\lambda$ 是**正的**（增亮），而 §1.1 是负的（变暗）。两件事分开写、分开记账，最后合并。

> **为什么能这样打包？** 因为在线性辐射传输里，发射与散射都是"往这个方向加能量"，加法的形式一样；真正区分它们的是 $j_\lambda$ 内部怎么算（散射项要积分别的方向，见 §3.2）。这一手叫"**先记账、后算账**"。

### 1.3 合并：无坐标系的一般 RTE

把 §1.1 与 §1.2 直接相加（Page 5 的 "combining"）：

$$
\mathrm{d}I_\lambda=-k_\lambda\rho_\lambda I_\lambda\,\mathrm{d}s+j_\lambda\rho_\lambda\,\mathrm{d}s .
$$

再定义**源函数**（source function）

$$
J_\lambda\equiv\frac{j_\lambda}{k_\lambda},
$$

即"每单位消光物质贡献的增亮"。两边同除以 $k_\lambda\rho_\lambda\,\mathrm{d}s$：

$$
\boxed{\;\frac{\mathrm{d}I_\lambda}{k_\lambda\rho_\lambda\,\mathrm{d}s}=-I_\lambda+J_\lambda\;}
$$

讲义在这页写的旁注是"**General radiative transfer equation without any coordinate system imposed**"——这就是**还没选坐标系**的最原始形式。它的好处是只管沿一条射线的物理，不管你怎么摆坐标；坏处是求解时还得选坐标系（§3 选平面平行）。

**量纲检查**：左边 $\mathrm{d}I/(k\rho\,\mathrm{d}s)$ 的分母是"无量纲"（$k\rho\,\mathrm{d}s$ 确实是光学厚度的微分），所以左边与 $I$ 同量纲，右边 $-I+J$ 同量纲 ✓。

### 1.4 记住三句话

1. **消光正比于强度**，所以出路是**指数函数**；
2. **增亮打包进源函数** $j_\lambda$，再除以 $k_\lambda$ 变成"每单位消光贡献多少"的 $J_\lambda$；
3. **RTE 永远是这个形状**：左边是"沿路径的变化率"，右边是"$I$ 减去源"——后面所有近似（Beer、单次散射、多次散射）都只是**改右边那个 $J$ 的内容**。

---

## 2. Beer–Bouguer–Lambert 定律：不算源函数的解

### 2.1 假设与方程

**它解决什么问题**：太阳直射光穿过整层大气还剩多少。**适用条件**：忽略源函数（$J_\lambda=0$），即不看散射与热发射往回补的光。

Page 6 直接令 $J_\lambda=0$：

$$
\frac{\mathrm{d}I_\lambda}{k_\lambda\rho\,\mathrm{d}s}=-I_\lambda .
$$

> 注意这里密度写成 $\rho$（没下标），讲义从这一页起把"质量密度"省掉下标；下文统一用 $\rho$ 表示沿路径的消光物质密度密度。

### 2.2 解出来

$$
\frac{\mathrm{d}I_\lambda}{I_\lambda}=-k_\lambda\rho\,\mathrm{d}s
\;\;\Longrightarrow\;\;
\ln\frac{I_\lambda(s_1)}{I_\lambda(0)}=-\int_{0}^{s_1}k_\lambda\rho\,\mathrm{d}s
$$

$$
\boxed{\;I_\lambda(s_1)=I_\lambda(0)\exp\left(-\int_{0}^{s_1}k_\lambda\rho\,\mathrm{d}s\right)\;}
$$

（Page 6 原文就是这个式子。）左边 $I_\lambda(0)$ 是入射强度，右边乘一个**小于 1 的衰减因子**。

### 2.3 均匀介质的特例：路径长度 $u$

Page 7 加了一个假设：**介质均匀**，$k_\lambda$ 与 $s$ 无关。于是把"密度对路径的积分"单独定义成**路径长度**（path length）

$$
u=\int_{0}^{s_1}\rho\,\mathrm{d}s ,
$$

$$
\boxed{\;I_\lambda(s_1)=I_\lambda(0)\exp\left(-k_\lambda u\right)\;}
$$

这就是标准写法。$u$ 的单位是 $\mathrm{kg\,m^{-2}}$（密度乘长度），所以 $k_\lambda u$ 无量纲 ✓。

> **$u$ 和 $\tau$ 的区别**：$u$ 是"物质有多少"（质量路径），$\tau$ 是"光衰减多少"（光学厚度）。$\tau=k_\lambda u$——同一个东西的两种说法。做题目时看清给的是哪一种。

### 2.4 同一个定律的四种写法（Page 8）

Page 8 把同一个式子写成四行，这四行在后续章节会交替出现：

$$
\begin{aligned}
I_\lambda(s_1)&=I_\lambda(0)\exp\left(-\int_{0}^{s_1}k_\lambda\rho\,\mathrm{d}s\right) &&\text{（最原始，按密度积分）}\\[2pt]
&=I_\lambda(0)\exp\left(-\int_{0}^{s_1}\beta_\lambda\,\mathrm{d}s\right) &&\text{（用体消光系数 }\beta_\lambda=k_\lambda\rho\text{）}\\[2pt]
&=I_\lambda(0)\exp\left(-\tau_\lambda(s_1,0)\right) &&\text{（用光学厚度，}\tau=\int\beta_\lambda\mathrm{d}s\text{）}\\[2pt]
&=I_\lambda(0)\exp\left(-k_\lambda u\right) &&\text{（均匀介质，用质量路径 }u\text{）}
\end{aligned}
$$

四种写法**完全等价**，选哪个只看题目给了什么量：给密度剖面用第一种，给体消光用第二种，给光学厚度用第三种，给均匀层用第四种。

**讲义原句**（Page 7 末）：*"Beer–Bouguer–Lambert law states that the decrease in the radiant intensity traversing a homogeneous extinction medium is in accord with the simple exponential function."*

### 2.5 这一节的考试价值

- 大气顶的太阳直射光到高度 $z$ 的衰减：$F(z)=F_\odot e^{-\tau(z)/\mu_0}$（注意是 $\tau/\mu_0$，因为斜射路径变长——这个 $1/\mu_0$ 后面在单次散射里还会出现）。
- "直射光按 Beer 定律衰减、漫射光不按"——这是本章后面所有推导的前提。

---

## 3. 平面平行大气与标量 RTE

### 3.1 平面平行假设（Page 9）

**它解决什么问题**：真实大气是球壳，光走斜线要算球面几何。若假设**大气是水平无限延伸的平行层**，强度与大气参数（温度、气体廓线）**只随高度 $z$ 变化**，数学立刻简化成"一维"问题。

Page 9 原文：*"In plane-parallel, variations in the intensity and atmospheric parameters (temperature and gaseous profiles) are permitted only in the vertical direction."*

几何关系：斜射路径 $\mathrm{d}s$ 与垂直步长 $\mathrm{d}z$ 的关系

$$
\mathrm{d}s=\frac{\mathrm{d}z}{\mu},\qquad \mu=|\cos\theta| .
$$

**这个 $\mu$ 是整章的关键**：它把"沿斜线的路程"换算成"垂直的 $\mathrm{d}z$"，所以后面所有方程左边都出现 $\mu\,\mathrm{d}I/\mathrm{d}\tau$。

> **平面平行的适用范围**：太阳天顶角小于约 $75^\circ$–$80^\circ$ 时误差小；接近地平线（天顶角接近 $90^\circ$）时地球曲率不可忽略，必须用"球形大气"（pseudo-spherical）近似。讲义没有展开，但这是气候模式里的常规修正。

### 3.2 标量 RTE 的三项（Page 10）

Page 10 给出平面平行大气的**标量辐射传输方程**（scalar RTE，标量 = 不考虑偏振）：

$$
\boxed{\;\mu\frac{\mathrm{d}I(\tau;\mu,\phi)}{\mathrm{d}\tau}=I(\tau;\mu,\phi)-J(\tau;\mu,\phi)\;}
$$

其中源函数 $J$ 展开成**三块**：

$$
J(\tau;\mu,\phi)=\underbrace{\frac{\omega}{4\pi}\int_{0}^{2\pi}\!\!\int_{-1}^{1}I(\tau;\mu',\phi')\,P(\mu,\phi;\mu',\phi')\,\mathrm{d}\mu'\,\mathrm{d}\phi'}_{\text{(1) 多次散射（multiple scattering）}}
$$

$$
+\underbrace{\frac{\omega}{4\pi}F_\odot P(\mu,\phi;-\mu_0,\phi_0)\,e^{-\tau/\mu_0}}_{\text{(2) 太阳直射光的一次散射（first-order scattering）}}
\;\underbrace{-\,(1-\omega)B[T(\tau)]}_{\text{(3) 热发射（thermal emission）}}
$$

（Page 10 的排版把后两项放在第二行，且第 (3) 项前面是**减号**。）

**三块各自的意思**：

| 项 | 物理含义 | 什么时候重要 |
| --- | --- | --- |
| (1) 多次散射 | 从**所有其他方向**散射进来的光，再被散到当前方向 | 光学厚（云、雾、厚气溶胶）时主导 |
| (2) 一次散射 | 太阳直射光**只被散射一次**就进入当前方向；$e^{-\tau/\mu_0}$ 是直射光到达深度 $\tau$ 的衰减 | 光学薄（卷云、气溶胶层）时主导 |
| (3) 热发射 | 介质自身按普朗克函数发光，权重 $(1-\omega)$ 表示"只有被吸收的那部分才重新发射" | 热红外、夜间、地面辐射 |

> **⚠️ 符号不一致，必须指出来**：Page 10 的第 (3) 项写成 $-(1-\omega)B[T(\tau)]$，但 Page 11 的同一方程把该项写成 $+(1-\omega)B[T(\tau)]$。
> 按 $\mu\,\mathrm{d}I/\mathrm{d}\tau=I-J$ 这个形式，**热发射应该让 $I$ 增加**，即 $J$ 里是**正的** $(1-\omega)B$；Page 11 是对的，Page 10 那页的负号是排版笔误（同样的"三块"排版在 Page 10 被压缩成两行，负号被带错了）。**本笔记以 Page 11 为准。**

### 3.3 无方位依赖的情形（Page 11）

**它解决什么问题**：如果大气水平均匀（无方位差异），相函数与强度都不依赖 $\phi$，就能把方位角积掉，$J$ 变成一维积分。

Page 11 定义**方位平均相函数**：

$$
P(\mu,\mu')=\frac{1}{2\pi}\int_{0}^{2\pi}P(\mu,\phi;\mu',\phi')\,\mathrm{d}\phi' .
$$

于是 RTE 变成

$$
\mu\frac{\mathrm{d}I(\tau,\mu)}{\mathrm{d}\tau}=I(\tau,\mu)-\frac{\omega}{2}\int_{-1}^{1}I(\tau,\mu')\,P(\mu,\mu')\,\mathrm{d}\mu'
-\frac{\omega}{4\pi}F_0P(\mu,-\mu_0)\,e^{-\tau/\mu_0}
+(1-\omega)B[T(\tau)] .
$$

**几个系数怎么来的**（这里是初学者最容易懵的地方）：

- **$\dfrac{\omega}{2}$**：原来的 $\dfrac{\omega}{4\pi}\int_0^{2\pi}\!\!\int_{-1}^{1}\cdots\mathrm{d}\mu'\mathrm{d}\phi'$，方位平均后 $\int_0^{2\pi}\mathrm{d}\phi'=2\pi$，再乘 $\dfrac{1}{2\pi}$ 就变成 $\dfrac{\omega}{2}$。
- **$\dfrac{\omega}{4\pi}$**：直射项**没有**方位积分，所以 $4\pi$ 留在分母。
- **$F_0$**：讲义这里把 $F_\odot$ 简写成 $F_0$（同一物理量：太阳在大气顶的入射净通量）。
- **$-\mu_0$**：太阳是**下行**的，而 $\mu>0$ 定义为上行，所以直射方向在 $(\mu,\phi)$ 里要写成 $-\mu_0$。

> **读数练习**：看到 $P(\mu,-\mu_0)$ 就读作"把光从太阳方向 $-\mu_0$ 散到观测方向 $\mu$ 的相函数值"。这一句能解释后面所有公式里为什么总出现 $-\mu_0$。

### 3.4 本讲用到的三个"简化版 RTE"

| 版本 | 砍掉什么 | 方程 | 出现页 |
| --- | --- | --- | --- |
| 纯消光 | 整个 $J$ | $\mu\,\mathrm{d}I/\mathrm{d}\tau=I$ | Page 19 |
| 单次散射 | 多次散射项 + 热发射项 | $\mu\,\mathrm{d}I/\mathrm{d}\tau=I-\dfrac{\omega}{4\pi}F_0P(\mu,-\mu_0)e^{-\tau/\mu_0}$ | Page 19、Page 12 |
| 多次散射 | 什么都不砍 | 原式 | Page 20 起 |

Page 19 把前两个并排放，就是这个意思：

- 忽略散射 → $\mu\,\mathrm{d}I/\mathrm{d}\tau=I$ → $I(\tau,\mu)=I_\lambda(0,\mu)\exp^{-\tau/\mu}$（Beer–Bouguer–Lambert law）；
- 忽略多次散射 → 单次散射近似（single scattering approximation）。

---

## 4. 单次散射近似：卫星能"看见"气溶胶的物理基础

### 4.1 什么时候能用单次散射近似（Page 12）

**适用条件**：光学厚度很小，典型判据 $\tau^{*}<0.1$。

讲义原文：*"In a domain where the optical depth is small (e.g., $\tau<0.1$), a large portion of scattering events is dominated by single scattering of the direct solar beam. This occurs in optically thin cirrus and aerosol atmospheres."*

两个典型场景：**光学薄的卷云**（thin cirrus）与**气溶胶层**（aerosol atmosphere）。这两种情况的共同点：光穿过整层被散射掉的概率很低，绝大多数光子最多被散射一次就离开，**多次散射的贡献是二阶小量**。

**为什么不是"散射弱"**：注意这里说的不是 $\omega$ 小，而是 $\tau^{*}$ 小——即使 $\omega\approx1$（纯散射），只要层很薄，光子就来不及散射第二次。**判据是厚度，不是反照率。**

### 4.2 源函数只剩下一次散射项（Page 12）

把 §3.2 的三项源函数逐项评估：

- 多次散射项：需要已经有"别的方向的 $I$"才成立，在 $\tau^{*}\ll1$ 时它本身是高阶小量 → **划掉**；
- 热发射项：太阳短波段（可见光、近红外）里 $B[T]$ 相对太阳直射小几个量级 → **划掉**（讲义在 Page 12 的公式上直接画了两道红线）；
- 只剩直射光的一次散射项。

于是

$$
\boxed{\;J(\tau;\mu,\phi)\simeq\frac{\omega}{4\pi}F_\odot\,P(\mu,\phi;-\mu_0,\phi_0)\,e^{-\tau/\mu_0}\;}
$$

**物理图像**：太阳直射光从大气顶一路衰减（$e^{-\tau/\mu_0}$），到深度 $\tau$ 处被"抓"住一次，按相函数 $P$ 的角分布往 $(\mu,\phi)$ 方向散出去，散射的强度比例是 $\omega$。整个过程只发生一次散射，所以没有"散出去再散回来"的项。

### 4.3 简化后的 RTE（Page 12）

把上面的 $J$ 代回标量 RTE：

$$
\boxed{\;\mu\frac{\mathrm{d}I(\tau;\mu,\phi)}{\mathrm{d}\tau}=I(\tau;\mu,\phi)-\frac{\omega}{4\pi}F_0P(\mu,-\mu_0)\,\exp(-\tau/\mu_0)\;}
$$

（Page 12 最下方那个绿箭头指过来的式子，就是这一行。）

这是一阶线性常微分方程，**可以解析求解**——这就是为什么"单次散射"值钱：它是整章里唯一能写出闭式解的情形。

### 4.4 上行（反射）强度的通解（Page 14）

先给**一般解**（还没代边界条件）。上行强度记 $I^\uparrow_\lambda(\tau,\mu,\phi)$（$\mu>0$），从深度 $\tau$ 往大气顶（$\tau=0$）看：

$$
\boxed{
\begin{aligned}
I^\uparrow_\lambda(\tau,\mu,\phi)=&\,I^\uparrow_\lambda(\tau^{*},\mu,\phi)\,e^{-(\tau^{*}-\tau)/\mu}\\
&+\frac{1}{\mu}\frac{\omega}{4\pi}F_0P(\mu,\phi,-\mu_0,\phi_0)\int_{\tau}^{\tau^{*}}\exp\left[-\left(\frac{\tau'-\tau}{\mu}+\frac{\tau'}{\mu_0}\right)\right]\mathrm{d}\tau'
\end{aligned}
}
$$

**两个部分逐项读**：

| 项 | 含义 |
| --- | --- |
| 第一项 $I^\uparrow(\tau^*,\mu,\phi)e^{-(\tau^*-\tau)/\mu}$ | 来自**地面（层底 $\tau^*$）**的上行光，穿过 $\tau^*-\tau$ 这段厚度、按 Beer 定律衰减（路径是 $(\tau^*-\tau)/\mu$） |
| 第二项（积分） | 各深度 $\tau'$ 处**一次散射**产生的上行光，散射后走 $(\tau'-\tau)/\mu$ 到观测点；直射光走到 $\tau'$ 先衰减 $e^{-\tau'/\mu_0}$；外面乘 $\dfrac{1}{\mu}$ 是路径换算（垂直深度变斜路径） |

**为什么积分里是 $\exp[-((\tau'-\tau)/\mu+\tau'/\mu_0)]$**：两段衰减相乘——

- 直射光从顶到 $\tau'$：$e^{-\tau'/\mu_0}$；
- 散射光从 $\tau'$ 到 $\tau$：$e^{-(\tau'-\tau)/\mu}$。

两段合并就是积分里的指数。**记住这个"两段路径相加"的套路，本章所有积分都长这样。**

### 4.5 下行（透射）强度的通解（Page 14）

$$
\boxed{
\begin{aligned}
I^\downarrow_\lambda(\tau,-\mu,\phi)=&\,I^\downarrow_\lambda(0,-\mu,\phi)\,e^{-\tau/\mu}\\
&+\frac{1}{\mu}\frac{\omega}{4\pi}F_0P(-\mu,\phi,-\mu_0,\phi_0)\int_{0}^{\tau}\exp\left[-\left(\frac{\tau-\tau'}{\mu}+\frac{\tau'}{\mu_0}\right)\right]\mathrm{d}\tau'
\end{aligned}
}
$$

**对照着看**（这是本讲最好的一个"对偶"结构）：

| | 上行（反射） | 下行（透射） |
| --- | --- | --- |
| 观测方向 | $\mu>0$ | $-\mu$（下行） |
| 源来自 | 层底 $\tau^*$ | 层顶 $0$ |
| 积分范围 | $\tau\to\tau^*$（往上积） | $0\to\tau$（往下积） |
| 散射后走的路径 | $\tau'-\tau$（在观测点**上方**） | $\tau-\tau'$（在观测点**上方**，同样的向下走） |
| 边界项衰减 | $e^{-(\tau^*-\tau)/\mu}$ | $e^{-\tau/\mu}$ |

**记法**：上行"往上看剩下什么"，下行"往下看已经走过什么"。两边都是"源 + 衰减"，只是积分方向与观测方向反号。

### 4.6 边界条件（Page 15）

两个边界条件，都是"外面没有漫射光进来"：

$$
\boxed{\;I^\downarrow_\lambda(0,-\mu,\phi)=0\;}
\qquad\text{（大气顶没有下行漫射辐射——只有太阳直射）}
$$

$$
\boxed{\;I^\uparrow_\lambda(\tau^{*},\mu,\phi)=0\;}
\qquad\text{（地面没有上行漫射辐射——黑地表，black surface）}
$$

**"黑地表"是什么意思**：地面不反射任何光（反照率 $=0$）。这是最常用的理想化，目的是把大气本身的贡献单独隔离出来；真实地表反照率 $A_s\ne0$ 时，边界条件要改成 $I^\uparrow(\tau^*,\mu,\phi)=A_s\left[I^\downarrow(\tau^*,-\mu,\phi)+\dfrac{F_0}{\pi}\mu_0e^{-\tau^*/\mu_0}\right]$（讲义未展开，属于 4-2 的内容）。

**代边界条件进 §4.5**：$I^\downarrow(0,-\mu,\phi)=0$，所以下行强度的第一项没了，只剩积分项。代进 §4.4：$I^\uparrow(\tau^*,\mu,\phi)=0$，上行也只剩积分项。

### 4.7 大气顶的上行漫射强度（Page 16）

令 $\tau=0$ 代入 §4.4，并用 §4.6 的边界条件，得

$$
I^\uparrow(0;\mu,\phi)=\int_{0}^{\tau^{*}}J(\tau';\mu,\phi)\,e^{-\tau'/\mu}\,\frac{\mathrm{d}\tau'}{\mu}
=\frac{\mu_0F_\odot}{\pi}\cdot\frac{\omega}{4(\mu+\mu_0)}\,P(\mu,\phi;-\mu_0,\phi_0)\left\{1-\exp\left[-\tau^{*}\left(\frac{1}{\mu}+\frac{1}{\mu_0}\right)\right]\right\}
$$

**这个式子怎么来的**（讲义跳了积分，这里补全）：把 $J$ 代进去

$$
I^\uparrow(0)=\frac{\omega F_0P}{4\pi\mu}\int_0^{\tau^*}\exp\left[-\tau'\left(\frac{1}{\mu}+\frac{1}{\mu_0}\right)\right]\mathrm{d}\tau'
$$

积分 $\int_0^{\tau^*}e^{-a\tau'}\mathrm{d}\tau'=\dfrac{1-e^{-a\tau^*}}{a}$，其中 $a=\dfrac{1}{\mu}+\dfrac{1}{\mu_0}=\dfrac{\mu+\mu_0}{\mu\mu_0}$，于是

$$
I^\uparrow(0)=\frac{\omega F_0P}{4\pi\mu}\cdot\frac{\mu\mu_0}{\mu+\mu_0}\left\{1-\exp\left[-\tau^*\left(\frac{1}{\mu}+\frac{1}{\mu_0}\right)\right]\right\}
=\frac{\omega\mu_0F_0P}{4\pi(\mu+\mu_0)}\{\cdots\}
$$

再把 $\dfrac{\mu_0F_\odot}{\pi}\cdot\dfrac{\omega}{4(\mu+\mu_0)}$ 写成同一个东西：$\dfrac{\mu_0F_\odot\omega}{4\pi(\mu+\mu_0)}$ ✓ 完全一致。

**对小 $\tau^{*}$ 展开**（$\tau^*\ll1$，用 $1-e^{-x}\simeq x$）：

$$
\boxed{\;I^\uparrow_\lambda(0,\mu,\phi)=F_0\,\omega\,\frac{P(\mu,\phi,-\mu_0,\phi_0)}{4\pi}\cdot\frac{\tau^{*}}{\mu}\;}
$$

这是 Page 16 底下灰框里的**单次散射近似公式**（single scattering approximation formula）。

### 4.8 为什么它是卫星反演的"地基"（Page 16–17）

讲义原话：*"This is the single scattering approximation formula, which lays the foundation for the inversion of aerosol optical thickness by satellite detection."*

理由就藏在 §4.7 那个式子里：

$$
I^\uparrow(0)\propto F_0\cdot\omega\cdot P(\mu,\phi;-\mu_0,\phi_0)\cdot\frac{\tau^{*}}{\mu}
$$

**除了 $\tau^*$，右边全是已知或可测的量**：

- $F_0$：大气顶太阳辐照度（查表，按日地距离修正）；
- $\omega$、$P$：气溶胶类型给定（先验假设或由多角度/多波段反演得到）；
- $\mu_0$、$\mu$、$\phi$：太阳与卫星的几何（可由卫星轨道与时间算）；
- $I^\uparrow(0)$：**卫星直接测**（大气顶反射辐亮度）。

于是**未知数只剩 $\tau^{*}$**，一解就出来：$\tau^{*}\propto I^\uparrow(0)$。这就是"从卫星反射率反演气溶胶光学厚度（AOD）"的最简模型。

**双向反射率（bidirectional reflectance）**（Page 17）：把上式归一化成无量纲的反射率

$$
\boxed{\;R(\mu,\phi;\mu_0,\phi_0)=\frac{\pi I(0;\mu,\phi)}{\mu_0F_\odot}=\tau^{*}\cdot\frac{\omega}{4\mu\mu_0}\,P(\mu,\phi;-\mu_0,\phi_0)\;}
$$

$R$ 就是"大气顶反射了多少比例的入射太阳辐射"（再看方向分布）。它的好处是**与太阳辐照度的绝对值无关**，只由几何与大气光学参数决定——所以卫星产品常用 $R$ 而不是 $I$。

> **为什么有 $\pi$**：反射率的定义约定"把向上半球的方向分布积分成通量"，$\pi$ 来自各向同性辐射的立体角积分（$\int\cos\theta\,\mathrm{d}\Omega=\pi$）。这个 $\pi$ 在遥感里反复出现，属于记号约定。

### 4.9 大气底部的透射漫射强度（Page 18）

地面接收的漫射光（不含直射），分两种情形：

**当 $\mu\ne\mu_0$**（观测方向与太阳方向不同）：

$$
\boxed{\;I^\downarrow_\lambda(\tau^{*},-\mu,\phi)=\frac{\omega}{4\pi}\frac{\mu_0F_0}{\mu-\mu_0}\,P(-\mu,\phi,-\mu_0,\phi_0)\left[\exp\left(-\frac{\tau^{*}}{\mu}\right)-\exp\left(-\frac{\tau^{*}}{\mu_0}\right)\right]\;}
$$

**当 $\mu=\mu_0$**（观测方向正好与太阳方向一致，分母为零，要取极限）：

$$
\boxed{\;I^\downarrow_\lambda(\tau^{*},-\mu_0,\phi)=\frac{\omega}{4\pi}\frac{F_0}{\mu_0}\,P(-\mu_0,\phi,-\mu_0,\phi_0)\,\tau^{*}\exp\left(-\frac{\tau^{*}}{\mu_0}\right)\;}
$$

**为什么两种情形**：推导时积分 $\int_0^{\tau^*}e^{-(\tau^*-\tau')/\mu}e^{-\tau'/\mu_0}\mathrm{d}\tau'$ 会出现 $\dfrac{1}{\mu}-\dfrac{1}{\mu_0}$ 的分母，$\mu=\mu_0$ 时它为零——这正是"**奇异情形**"（singular case），必须单独取极限，结果是 $\tau^*$ 乘指数。**考试常考这个特例**：看到"太阳与观测同方向"就要想到用第二式。

> **验算小技巧**：令 $\mu\to\mu_0$，用洛必达或指数展开，第一式极限正是第二式。可以自己验一遍，确认没记错。

---

## 5. 含多次散射的 RTE：三种解法

### 5.1 为什么必须上数值方法（Page 20）

把多次散射项留着以后，RTE 变成一个**积分微分方程**：

$$
\mu\frac{\mathrm{d}I(\tau,\mu)}{\mathrm{d}\tau}=I(\tau,\mu)-\frac{\omega}{2}\int_{-1}^{1}I(\tau,\mu')P(\mu,\mu')\,\mathrm{d}\mu'-\frac{\omega}{4\pi}F_0e^{-\tau/\mu_0}P(\mu,-\mu_0)
$$

左边的未知量 $I(\tau,\mu)$ 在右边**又被积分了一次**（对 $\mu'$ 积分）——它同时出现在"导数"和"积分"里，没有闭式解。必须离散化或展开。

Page 20 列出三种主流方法（**都广泛用于气候模式**，原文："Methods are widely used in climate model"）：

| 方法 | 核心动作 | 精度/代价 |
| --- | --- | --- |
| 球谐展开法（Spherical Harmonic Expansion Method, **SHM**） | 把 $I$ 和 $P$ 都按 Legendre 多项式展开，把积分变成"矩的代数式" | 低阶快、高阶准；Eddington 近似是最简版 |
| 离散纵标法（Discrete-Ordinates Method, **DOM**） | 把 $\mu$ 方向离散成有限个高斯点，把积分换成求和 | 通用、可任意提高阶数；DISORT 的基础 |
| 叠加法（**Adding** Method） | 先算单层的反射/透射矩阵，再把多层"叠加" | 适合分层大气、云层 |

### 5.2 球谐展开法（SHM）

#### 5.2.1 思路：把函数拆成"球谐的积木"

Page 21 的原话：*"The spherical harmonics method for radiative transfer is decomposing the equation of radiative transfer using the property of Legendre polynomials."* 并且"与相函数、散射强度的 Legendre 展开保持一致"。

$$P(\mu,\mu')=\sum_{\ell=0}^{N}\varpi_\ell P_\ell(\mu)P_\ell(\mu'),\qquad
I(\tau,\mu)=\sum_{\ell=0}^{N}I_\ell(\tau)P_\ell(\mu)
$$

（讲义把系数写成 $\tilde{\omega}_\ell$，本文统一记 $\varpi_\ell$，与 3-1 讲一致。）

前几个 Legendre 多项式（Page 21 列出，直接背）：

$$
P_0(\mu)=1,\quad P_1(\mu)=\mu,\quad P_2(\mu)=\tfrac{1}{2}(3\mu^2-1),\quad P_3(\mu)=\tfrac{1}{2}(5\mu^3-3\mu),\quad P_4(\mu)=\tfrac{1}{8}(35\mu^4-30\mu^2+3)
$$

> **注意**：这里用的是"无方位依赖"的 Legendre 形式（$P_\ell(\mu)$），不是带方位的球谐函数 $Y_{\ell m}$；讲义标题叫"球谐"，实际推导的是"Legendre 展开"这个简化版。方位依赖的完整球谐在完整版 SHM 里才出现（DISORT 流程图的 $m$ 循环就是处理方位分量）。

#### 5.2.2 展开后的 N 阶方程（Page 22）

把两个展开代进 RTE，利用 Legendre 多项式的正交性（$\int P_\ell P_{\ell'}\mathrm{d}\mu=\frac{2}{2\ell+1}\delta_{\ell\ell'}$），得到 **N+1 个耦合的一阶方程**：

$$
\boxed{
\frac{\ell}{2\ell-1}\frac{\mathrm{d}I_{\ell-1}}{\mathrm{d}\tau}+\frac{\ell+1}{2\ell+3}\frac{\mathrm{d}I_{\ell+1}}{\mathrm{d}\tau}
=I_\ell\left(1-\frac{\omega\varpi_\ell}{2\ell+1}\right)-\frac{\omega}{4\pi}\varpi_\ell P_\ell(-\mu_0)F_\odot e^{-\tau/\mu_0},\qquad \ell=0,1,\ldots,N
}
$$

**怎么读这个式子的结构**：

- 左边：$I_\ell$ 的导数只与**相邻两个矩** $I_{\ell-1}$、$I_{\ell+1}$ 耦合（三对角结构），这就是"球谐展开"的好处——把积分变成**最近邻耦合**；
- 右边第一项 $I_\ell\left(1-\dfrac{\omega\varpi_\ell}{2\ell+1}\right)$：消光 + 散射的"自作用"；
- 右边第二项：太阳直射源，含 $P_\ell(-\mu_0)$（直射方向在 $\ell$ 阶的投影）。

**Eddington 近似**（Page 22 底部）：取 $N=1$（只要 $\ell=0,1$ 两个矩），就是**最简单的 SHM**。讲义原文：*"Eddington's approximation uses an approach similar to that of the two-stream approximation. If set N=1 (l=0, 1), it is Eddington's approximation. So Eddington's approximation is the simplest SHM."*

#### 5.2.3 Eddington 近似的两个方程（Page 23）

令 $N=1$，把 $\ell=0$ 与 $\ell=1$ 代进 §5.2.2 的式子，得到

$$
\boxed{\;\frac{\mathrm{d}I_1}{\mathrm{d}\tau}=3(1-\omega)I_0-\frac{3\omega}{4\pi}F_\odot e^{-\tau/\mu_0}\;}
$$

$$
\boxed{\;\frac{\mathrm{d}I_0}{\mathrm{d}\tau}=(1-\omega g)I_1+\frac{3\omega}{4\pi}g\mu_0F_\odot e^{-\tau/\mu_0}\;}
$$

同时相函数与强度截断为

$$
P(\mu,\mu')=1+3g\mu\mu',\qquad I(\tau,\mu)=I_0(\tau)+I_1(\tau)\mu,\quad -1\le\mu\le1 .
$$

**$\ell=0$ 那个方程其实是"通量守恒"的写法**：$\mathrm{d}I_1/\mathrm{d}\tau$ 描述净通量随深度的变化，右边 $3(1-\omega)I_0$ 是"被吸收掉的量"，$-3\omega F_\odot e^{-\tau/\mu_0}/4\pi$ 是直射的贡献。

#### 5.2.4 化成二阶方程（Page 23 底部）

对上两式消去 $I_1$（或 $I_0$）：

$$
\boxed{\;\frac{\mathrm{d}^2I_0}{\mathrm{d}\tau^2}=k^2I_0-\chi\,e^{-\tau/\mu_0}\;}
$$

其中

$$
k^2=3(1-\omega)(1-\omega g),\qquad \chi=\frac{3\omega F_\odot}{4\pi}(1+g-\omega g).
$$

- $k$ 是**特征衰减率**（有点像"扩散长度"的倒数），$\omega\to1$ 且 $g\to1$ 时 $k\to0$（纯散射 + 强前向 → 衰减极慢）；
- $\chi$ 是**直射源的驱动幅度**。

**解的形式**（Page 24 上）：

$$
\boxed{\;I_0=Ke^{k\tau}+He^{-k\tau}+\Psi e^{-\tau/\mu_0},\qquad \Psi=\frac{3\omega}{4\pi}F_\odot\frac{1+g(1-\omega)}{k^2-1/\mu_0^2}\;}
$$

- 前两项：齐次解（$Ke^{k\tau}$ 随深度增长、$He^{-k\tau}$ 随深度衰减）；
- 第三项：特解，形式跟着源项 $e^{-\tau/\mu_0}$ 走。

**第二谐波**（Page 24 下）：

$$
\boxed{\;I_1=aKe^{k\tau}-aHe^{-k\tau}-\xi e^{-\tau/\mu_0}\;}
$$

$$
a^2=\frac{3(1-\omega)}{1-\omega g},\qquad
\xi=\frac{3\omega}{4\pi}\frac{F_\odot}{\mu_0}\cdot\frac{1+3g(1-\omega)\mu_0^2}{k^2-1/\mu_0^2}.
$$

**注意 $\Psi$ 与 $\xi$ 的分母**都是 $k^2-1/\mu_0^2$——当 $k=1/\mu_0$ 时会出现共振（分母为零），此时解的形式要改成 $\tau e^{-\tau/\mu_0}$；这是考试里的"特殊情况"，讲义没展开。

#### 5.2.5 边界条件与通量（Page 25）

积分常数 $K$、$H$ 由边界条件定（讲义只说"proper boundary conditions"，没有写出显式式子；标准做法是大气顶无下行漫射、地面无上行漫射，即

$$
I_0(0)-\tfrac{2}{3}I_1(0)=0 \quad\text{（顶）},\qquad I_0(\tau^*)+\tfrac{2}{3}I_1(\tau^*)=0\quad\text{（黑地表）}
$$
具体系数由 $I(\tau,\mu)=I_0+I_1\mu$ 在 $\mu=\pm$ 边界的取值得到。）

**上行/下行通量**（Page 25 的核心结果）：

$$
\left\{\begin{aligned}
F^\uparrow(\tau)=\pi\left(I_0+\tfrac{2}{3}I_1\right)\\
F^\downarrow(\tau)=\pi\left(I_0-\tfrac{2}{3}I_1\right)
\end{aligned}\right.
$$

（讲义写成 $2\pi\int_0^{\pm1}(I_0+\mu I_1)\mu\,\mathrm{d}\mu=\pi(I_0\pm\frac{2}{3}I_1)$，其中积分限"$\pm1$"表示上行用 $+1$、下行用 $-1$，即 $\int_0^1$ 与 $\int_{-1}^0$；$\pm$ 对应上下通量。）

**验算一遍**：$2\pi\int_0^1(I_0+\mu I_1)\mu\,\mathrm{d}\mu=2\pi\left(I_0\cdot\frac12+I_1\cdot\frac13\right)=\pi I_0+\frac{2\pi}{3}I_1$。等等，这算出来是 $\pi I_0+\frac{2\pi}{3}I_1$，与讲义 $\pi(I_0+\frac23I_1)$ 差一个 $\pi$ 系数——

**这里要说明**：讲义的积分式子与结果之间用 $\pi$ 而不是 $2\pi$ 的系数对齐，是因为它把 $\int\mu\,\mathrm{d}\mu$ 的常数并进了定义（或印刷时把 $2\pi$ 误写成 $2\pi\cdot\frac12$）。**按标准定义**（$F=2\pi\int I\mu\,\mathrm{d}\mu$）：

$$
F^\uparrow=2\pi\int_0^1(I_0+I_1\mu)\mu\,\mathrm{d}\mu=\pi I_0+\frac{2\pi}{3}I_1,\qquad
F^\downarrow=-2\pi\int_{-1}^0(I_0+I_1\mu)\mu\,\mathrm{d}\mu=\pi I_0-\frac{2\pi}{3}I_1 .
$$

两者相差一个整体因子 $\pi$（讲义把它提出来写成了 $\pi(I_0\pm\frac23I_1)$），**比值与结构一致，用于算反射率/透过率不受影响**；考试按老师给的式子写，答题时注明你的通量定义即可。**本笔记记为：讲义式保留、标准式并注。**

### 5.3 离散纵标法（DOM）

#### 5.3.1 思路与历史（Page 26）

讲义原文三条：

- *"The discrete-ordinates method for radiative transfer was elegantly developed by Chandrasekhar (1950)..."*（钱德拉塞卡 1950 年为行星大气提出）；
- *"Liou (1973a) demonstrated that the discrete-ordinates method is a useful and powerful method for the computation of radiation fields in aerosol and cloudy atmospheres."*（廖国男 1973 年证明它对气溶胶、云大气同样有力）；
- 方法本身：*"involves the discretization of the basic radiative transfer equation and the solution of a set of first-order differential equations."*

**和 SHM 的区别一句话**：SHM 把**函数**展开成多项式（每个 $\ell$ 是一个"角分布模式"）；DOM 把**角度**切成有限个离散方向（每个方向一个"通道"）。前者少而精，后者多而稳。

#### 5.3.2 把积分换成求和（Page 27）

关键一步：用 Gauss 求积公式近似 $\mu$ 方向的积分

$$
\int_{-1}^{1}f(\mu)\,\mathrm{d}\mu\approx\sum_{j=-n}^{n}a_j f(\mu_j),
$$

其中节点 $\mu_j$ 与权重 $a_j$ 满足

$$
a_{-j}=a_j,\qquad \mu_{-j}=-\mu_j,\qquad \sum_{j=-n}^{n}a_j=2 .
$$

**为什么选 Gauss 公式**：讲义原话 *"Gauss's formula has been found to be superior to other formulas for quadratures in the interval (−1, 1)"*——对 $2n$ 个节点，它能精确积分到 $2(2n)-1$ 次多项式，是"同样节点数下精度最高"的求积公式。物理上：散射相函数通常光滑，Gauss 节点能把角分布抓得很准。

#### 5.3.3 Gauss 节点与权重表（Page 28）

| $n$ | 节点数 $2n$ | $\pm\mu_n$ | 权重 $a_n$ |
| --- | --- | --- | --- |
| 1 | 2 | $\mu_1=0.5773503$ | $a_1=1$ |
| 2 | 4 | $\mu_1=0.3399810$；$\mu_2=0.8611363$ | $a_1=0.6521452$；$a_2=0.3478548$ |
| 3 | 6 | $0.2386192$；$0.6612094$；$0.9324695$ | $0.4679139$；$0.3607616$；$0.1713245$ |
| 4 | 8 | $0.1834346$；$0.5255324$；$0.7966665$；$0.9602899$ | $0.3626838$；$0.3137066$；$0.2223810$；$0.1012285$ |

（每行左边是 $+$ 节点，对应 $-$ 节点取相反数，权重相同。）

**注意 $n=1$ 那一行**：$\mu_1=1/\sqrt3\approx0.57735$，$a_1=1$——这就是**二流近似**用的那个节点（见 §5.3.4）。

#### 5.3.4 离散化后的 RTE（Page 28）

把 Gauss 求和代进无方位依赖的 RTE，对每个离散方向 $\mu_i$：

$$
\boxed{
\mu_i\frac{\mathrm{d}I(\tau,\mu_i)}{\mathrm{d}\tau}=I(\tau,\mu_i)-\frac{\omega}{2}\sum_{\ell=0}^{N}\varpi_\ell P_\ell(\mu_i)\sum_{j=-n}^{n}a_jP_\ell(\mu_j)I(\tau,\mu_j)
-\frac{\omega}{4\pi}F_\odot\left[\sum_{\ell=0}^{N}(-1)^\ell\varpi_\ell P_\ell(\mu_i)P_\ell(\mu_0)\right]e^{-\tau/\mu_0}
}
$$

对 $i=-n,\ldots,n$ 共 $2n$ 个方向各写一个方程，得到一个**常系数线性微分方程组**（$2n$ 个一阶方程），可以解。

**两处细节**：

- $(-1)^\ell$：来自 $P_\ell(-\mu_0)=(-1)^\ell P_\ell(\mu_0)$（Legendre 多项式的奇偶性）——太阳在下行方向，所以每阶带一个 $(-1)^\ell$。
- 双重求和：外层是相函数的 Legendre 阶数 $\ell$，内层是 Gauss 方向 $j$；相当于"先做相函数展开，再做角度离散"。

#### 5.3.5 二流近似（two-stream approximation）（Page 29）

**这是 DOM 的最低阶版本**：只取两个方向。

$$
j=-1,\ 1;\qquad N=1;\qquad \mu_1=\frac{1}{\sqrt3};\qquad a_1=a_{-1}=1 .
$$

记 $I^\uparrow=I(\tau,\mu_1)$、$I^\downarrow=I(\tau,-\mu_1)$，整理得两个联立方程：

$$
\boxed{\;\mu_1\frac{\mathrm{d}I^\uparrow}{\mathrm{d}\tau}=I^\uparrow-\omega(1-b)I^\uparrow-\omega bI^\downarrow-S^{-}e^{-\tau/\mu_0}\;}
$$

$$
\boxed{\;-\mu_1\frac{\mathrm{d}I^\downarrow}{\mathrm{d}\tau}=I^\downarrow-\omega(1-b)I^\downarrow-\omega bI^\uparrow-S^{+}e^{-\tau/\mu_0}\;}
$$

其中三个参量：

$$
g=\frac{\varpi_1}{3}=\frac{1}{2}\int_{-1}^{1}P(\cos\Theta)\cos\Theta\,\mathrm{d}\cos\Theta=\langle\cos\Theta\rangle
$$

$$
b=\frac{1-g}{2}=\frac{1}{2}\int_{-1}^{1}P(\cos\Theta)\frac{1-\cos\Theta}{2}\,\mathrm{d}\cos\Theta
$$

$$
S^{\pm}=\frac{F_\odot\omega}{4\pi}\left(1\pm3g\mu_1\mu_0\right)
$$

**怎么理解这三个量**：

- $g$：不对称因子（就是 3-1 讲的 $g$），$g=0$ 各向同性散射，$g=1$ 纯前向；
- $b$：**后向散射比**（backscatter fraction），即散射到后半球的能量份额。$b=(1-g)/2$：$g=0$（各向同性）时 $b=1/2$（前后各一半）；$g=1$（纯前向）时 $b=0$；$g=-1$（纯后向）时 $b=1$。**这个关系是理解云为什么反照率高的一把钥匙**；
- $S^\pm$：直射源在两个离散方向上的投影，$1\pm3g\mu_1\mu_0$ 里的 $\pm$ 对应上行/下行。

**方程怎么读**：以第一式为例，$\mu_1\frac{\mathrm{d}I^\uparrow}{\mathrm{d}\tau}=I^\uparrow-\omega(1-b)I^\uparrow-\omega bI^\downarrow-\cdots$

- $I^\uparrow$：向上的光本身（出射项）；
- $-\omega(1-b)I^\uparrow$：上行光被散射掉、但**仍留在上行方向**（前向）的那部分，不改变方向所以也"扣"掉；
- $-\omega bI^\downarrow$：下行光被散射到下行反方向（即变成上行）的……注意这里符号是负的，含义是"从下行流里转进上行流的量在方程里表现为增益"，具体看下面的 M/N 变换更清楚。

**写成矩阵更直观**（不必背，理解即可）：二流近似把辐射场压成两个数，方程就是 $\dfrac{\mathrm{d}}{\mathrm{d}\tau}\begin{pmatrix}I^\uparrow\\ I^\downarrow\end{pmatrix}=\dfrac{1}{\mu_1}\begin{pmatrix}\omega(1-b)-1 & \omega b\\ -\omega b & 1-\omega(1-b)\end{pmatrix}\begin{pmatrix}I^\uparrow\\ I^\downarrow\end{pmatrix}+\text{源}$，特征值就是指数增长率。

#### 5.3.6 化成二阶方程（Page 30–31）

令

$$
M=I^\uparrow+I^\downarrow,\qquad N=I^\uparrow-I^\downarrow,
$$

并注意恒等式 $(1-2b)=g$（因为 $b=(1-g)/2$），把两个方程相加、相减：

$$
\boxed{\;\mu_1\frac{\mathrm{d}M}{\mathrm{d}\tau}=(1-\omega g)N-(S^{-}-S^{+})e^{-\tau/\mu_0}\;}
$$

$$
\boxed{\;\mu_1\frac{\mathrm{d}N}{\mathrm{d}\tau}=(1-\omega)M-(S^{-}+S^{+})e^{-\tau/\mu_0}\;}
$$

> **记号说明**：Page 30–32 把第二个式子的 $(1-\omega)$ 印成了 $1-\bar{\omega}$（带横）。按上下文与 Liou 的标准推导，这里就是单散射反照率 $\omega$，横线属排版笔误，**按 $(1-\omega)$ 理解**。

再对两式求导、互相代入（Page 31）：

$$
\frac{\mathrm{d}^2M}{\mathrm{d}\tau^2}=k^2M+Z_1e^{-\tau/\mu_0},\qquad
\frac{\mathrm{d}^2N}{\mathrm{d}\tau^2}=k^2N+Z_2e^{-\tau/\mu_0}
$$

$$
k^2=\frac{(1-\omega)(1-\omega g)}{\mu_1^2}
$$

$$
Z_1=-\frac{(1-\omega g)(S^{-}+S^{+})}{\mu_1^2}+\frac{S^{-}-S^{+}}{\mu_1\mu_0},\qquad
Z_2=-\frac{(1-\omega)(S^{-}-S^{+})}{\mu_1^2}+\frac{S^{-}+S^{+}}{\mu_1\mu_0}
$$

**注意 $k^2$ 与 Eddington 的 $k^2$ 差一个 $\mu_1^2$**：Eddington 的 $k^2=3(1-\omega)(1-\omega g)$，二流的 $k^2=(1-\omega)(1-\omega g)/\mu_1^2$，而 $\mu_1^2=1/3$，所以 $1/\mu_1^2=3$——**两者其实是同一个 $k$**。这不是巧合：Eddington 与二流在低阶上是等价的（这也是为什么两章都叫"二流类方法"）。

#### 5.3.7 解（Page 32）

二阶方程的解 = 齐次解 + 特解：

$$
\boxed{\;I^\uparrow=I(\tau,\mu_1)=Kve^{k\tau}+Hue^{-k\tau}+\varepsilon e^{-\tau/\mu_0}\;}
$$

$$
\boxed{\;I^\downarrow=I(\tau,-\mu_1)=Kue^{k\tau}+Hve^{-k\tau}+\gamma e^{-\tau/\mu_0}\;}
$$

$$
v=\frac{1+a}{2},\quad u=\frac{1-a}{2},\quad
a^2=\frac{1-\omega}{1-\omega g},\quad
\varepsilon=\frac{\alpha+\beta}{2},\quad \gamma=\frac{\alpha-\beta}{2}
$$

$$
\alpha=\frac{Z_1\mu_0^2}{1-\mu_0^2k^2},\qquad \beta=\frac{Z_2\mu_0^2}{1-\mu_0^2k^2}
$$

**这里 $a$ 就是"正向/反向流之间的耦合系数"**：$\omega=0$（纯吸收）时 $a=1$，$v=1$、$u=0$，上行与下行解完全解耦（各走各的指数）；$\omega=1$、$g=0$（纯散射、各向同性）时 $a=0$，$v=u=1/2$，上下行完全耦合（能量在两边平均分配）。

#### 5.3.8 边界条件与通量（Page 33）

假设层顶、层底都**没有外来漫射分量**（同 §4.6 的黑地表 + 无下行漫射）：

$$
K=-\frac{\varepsilon ve^{-\tau_1/\mu_0}-\gamma ue^{-k\tau_1}}{v^2e^{k\tau_1}-u^2e^{-k\tau_1}},\qquad
H=-\frac{\varepsilon ue^{-\tau_1/\mu_0}-\gamma ve^{-k\tau_1}}{v^2e^{k\tau_1}-u^2e^{-k\tau_1}}
$$

（$\tau_1$ 是这一层的总光学厚度；讲义这里用 $\tau_1$ 表示层厚，跟前面的 $\tau^{*}$ 是同一个意思。）

漫射通量（DOM 两流版）：

$$
\boxed{\;F^\uparrow(\tau)=2\pi\mu_1I^\uparrow,\qquad F^\downarrow(\tau)=2\pi\mu_1I^\downarrow\;}
$$

**为什么是 $2\pi\mu_1$**：两流近似里每个流只有一个方向 $\pm\mu_1$、权重为 1，所以通量 = $2\pi\cdot\mu_1\cdot I$（立体角 $\pi$ 的"半球"近似成一个方向，$\mu_1$ 是投影因子）。这比 SHM 里 $\pi(I_0\pm\frac23I_1)$ 的写法更粗糙，但**两流法本来就是做工程估算的**，不是为了高精度。

### 5.4 叠加大法（Adding Method）

讲义只在 Page 20 提了名字（"Adding Method"），本讲不展开。理解它的定位就够：

- **SHM**：把函数按角度"投影"成一组矩；
- **DOM**：把角度"切成格子"；
- **Adding**：先算**单层**的反射率/透过率（可以由任何方法给），再把多层用矩阵"叠加"起来——适合云层、气溶胶层这类**分层明显**的大气。

三种方法在气候模式里的分工：DOM（尤其 DISORT）最常用、精度最高；二流近似最省算力、常用于短波辐射参数化；Adding 用于云-气溶胶分层处理。

---

## 6. DISORT：把上面的方法做成工业软件

### 6.1 DISORT 小组（Page 34）

Page 34 是一张 1999 年 5 月 24 日的老照片，四位作者：**Laszlo**（Laszlo Rothman）、**Tsay**（蔡锡祺，S.-C. Tsay）、**Stamnes**（Knut Stamnes）、**Wiscombe**（Warren Wiscombe）。照片上方那句 *"What seemed only a 6-month project thus stretched into 3 years"*（"本以为六个月能完事，结果拖了三年"）——这句是辐射传输代码圈的著名吐槽，也说明**"把公式变成能跑的代码"比推公式难得多**。

DISORT（DIScrete ORdinates radiaTive transfer）就是 DOM 方法的经典实现，被大量气候模式（如 CCSM、WRF 的辐射模块）、遥感反演和大气化学模式引用。

### 6.2 流程图怎么读（Page 35）

流程图有**两层循环**，这是理解它的关键：

**外层：逐层循环（layer loop）**

```
Initialize / Self-test / Check input variables
        ↓
Perform setup operations; Initialize azimuth index m = 0
        ↓
Compute associated Legendre functions Λ_l^m
        ↓
┌──→ Compute homogeneous solution for layer p
│         ↓
│    Direct-beam or thermal source? ──Yes──→ Compute appropriate particular solution
│         ↓ No                                    │
│    all layers finished? ──No(p=p+1)─────────────┘
│         ↓ Yes
│    Apply boundary conditions to obtain constants
│         ↓
└──  (进入方位循环)
```

**内层：方位分量循环（azimuth/order loop）**

```
    m = 0? ──Yes──→ Compute fluxes, mean intensities, ...
        ↓ No
    Compute m-th azimuthal component of intensity
        ↓
    Need intensity? ──Yes──→ (回到 compute m-th component)
        ↓ No
    All azimuthal components finished? ──No(m=m+1)──→ (回到 m-th component)
        ↓ Yes
    Compute final intensity as sum of azimuthal components
        ↓
    Correct intensity for single, double scattering
        ↓
    Return output to user
```

**每一步在干什么**（对照前几节）：

| 流程框 | 对应前文 | 说明 |
| --- | --- | --- |
| Compute associated Legendre functions $\Lambda_l^m$ | §5.2 的 Legendre 展开 | 完整版要带方位分量，所以用**连带** Legendre 函数 |
| Compute homogeneous solution for layer $p$ | §5.3.7 的 $Kve^{k\tau}+Hue^{-k\tau}$ | 每层先求齐次解，层内假定参数均匀 |
| Direct-beam or thermal source? | §3.2 的源函数三项 | 有太阳直射源 → 求直射特解；有热源 → 求热发射特解 |
| Apply boundary conditions | §5.3.8 | 层与层之间要求"上行/下行强度连续"，顶底给边界条件 |
| $m$ 循环 | 完整球谐的方位部分 | 讲义前面的推导假设了无方位依赖（$m=0$），DISORT 要算 $\cos m\phi$、$\sin m\phi$ 各阶 |
| Correct intensity for single, double scattering | §5.2/§5.3 的截断误差 | 数值解在高阶截断，单次/二次散射单独解析修正（stamnes 等人的经典技巧） |

**为什么"先算通量、再算强度"**：$m=0$（方位平均）那一支直接给通量与平均强度，算力最省；只有用户明确要"某个方向的强度"时，才继续算 $m\ge1$ 的方位分量。这解释了流程图上 "Need intensity?" 那个判断。

---

## 7. 关键公式速查表

### 7.1 从消光到 RTE

| 用途 | 公式 | 页 |
| --- | --- | --- |
| 消光（变暗） | $\mathrm{d}I_\lambda=-k_\lambda\rho_\lambda I_\lambda\,\mathrm{d}s$ | 3 |
| 源项（变亮） | $\mathrm{d}I_\lambda=j_\lambda\rho_\lambda\,\mathrm{d}s$ | 4 |
| 无坐标 RTE | $\dfrac{\mathrm{d}I_\lambda}{k_\lambda\rho_\lambda\mathrm{d}s}=-I_\lambda+J_\lambda$，$J_\lambda=j_\lambda/k_\lambda$ | 5 |

### 7.2 Beer–Bouguer–Lambert

| 形式 | 公式 | 页 |
| --- | --- | --- |
| 一般 | $I_\lambda(s_1)=I_\lambda(0)\exp\left(-\int_0^{s_1}k_\lambda\rho\,\mathrm{d}s\right)$ | 6 |
| 均匀介质 | $I_\lambda(s_1)=I_\lambda(0)\exp(-k_\lambda u)$，$u=\int_0^{s_1}\rho\,\mathrm{d}s$ | 7 |
| 光学厚度 | $I_\lambda(s_1)=I_\lambda(0)\exp[-\tau_\lambda(s_1,0)]$ | 8 |
| 体消光 | $I_\lambda(s_1)=I_\lambda(0)\exp\left(-\int_0^{s_1}\beta_\lambda\,\mathrm{d}s\right)$ | 8 |

### 7.3 平面平行标量 RTE

$$
\mu\frac{\mathrm{d}I(\tau;\mu,\phi)}{\mathrm{d}\tau}=I(\tau;\mu,\phi)-J(\tau;\mu,\phi)
$$

$$
J=\frac{\omega}{4\pi}\int_{0}^{2\pi}\!\!\int_{-1}^{1}IP\,\mathrm{d}\mu'\mathrm{d}\phi'+\frac{\omega}{4\pi}F_\odot P(\mu,\phi;-\mu_0,\phi_0)e^{-\tau/\mu_0}+(1-\omega)B[T]
$$

无方位依赖：

$$
\mu\frac{\mathrm{d}I(\tau,\mu)}{\mathrm{d}\tau}=I-\frac{\omega}{2}\int_{-1}^{1}I(\tau,\mu')P(\mu,\mu')\,\mathrm{d}\mu'-\frac{\omega}{4\pi}F_0P(\mu,-\mu_0)e^{-\tau/\mu_0}+(1-\omega)B[T]
$$

### 7.4 单次散射近似

| 量 | 公式 | 页 |
| --- | --- | --- |
| 源函数 | $J\simeq\dfrac{\omega}{4\pi}F_\odot P(\mu,\phi;-\mu_0,\phi_0)e^{-\tau/\mu_0}$ | 12 |
| RTE | $\mu\dfrac{\mathrm{d}I}{\mathrm{d}\tau}=I-\dfrac{\omega}{4\pi}F_0P(\mu,-\mu_0)e^{-\tau/\mu_0}$ | 12 |
| TOA 上行（一般） | $I^\uparrow(0)=\dfrac{\mu_0F_\odot}{\pi}\dfrac{\omega}{4(\mu+\mu_0)}P\{1-e^{-\tau^*(1/\mu+1/\mu_0)}\}$ | 16 |
| TOA 上行（$\tau^*\ll1$） | $I^\uparrow(0)=F_0\omega\dfrac{P(\mu,\phi,-\mu_0,\phi_0)}{4\pi}\dfrac{\tau^*}{\mu}$ | 16 |
| 双向反射率 | $R=\dfrac{\pi I(0)}{\mu_0F_\odot}=\tau^*\dfrac{\omega}{4\mu\mu_0}P(\mu,\phi;-\mu_0,\phi_0)$ | 17 |
| 地面透射（$\mu\ne\mu_0$） | $I^\downarrow(\tau^*,-\mu)=\dfrac{\omega}{4\pi}\dfrac{\mu_0F_0}{\mu-\mu_0}P[e^{-\tau^*/\mu}-e^{-\tau^*/\mu_0}]$ | 18 |
| 地面透射（$\mu=\mu_0$） | $I^\downarrow(\tau^*,-\mu_0)=\dfrac{\omega}{4\pi}\dfrac{F_0}{\mu_0}P\tau^*e^{-\tau^*/\mu_0}$ | 18 |

### 7.5 SHM / Eddington

| 量 | 公式 |
| --- | --- |
| 展开 | $P=\sum\varpi_\ell P_\ell(\mu)P_\ell(\mu')$，$I=\sum I_\ell(\tau)P_\ell(\mu)$ |
| N 阶方程 | $\dfrac{\ell}{2\ell-1}\dfrac{\mathrm{d}I_{\ell-1}}{\mathrm{d}\tau}+\dfrac{\ell+1}{2\ell+3}\dfrac{\mathrm{d}I_{\ell+1}}{\mathrm{d}\tau}=I_\ell(1-\dfrac{\omega\varpi_\ell}{2\ell+1})-\dfrac{\omega}{4\pi}\varpi_\ell P_\ell(-\mu_0)F_\odot e^{-\tau/\mu_0}$ |
| Eddington 两式 | $\dfrac{\mathrm{d}I_1}{\mathrm{d}\tau}=3(1-\omega)I_0-\dfrac{3\omega}{4\pi}F_\odot e^{-\tau/\mu_0}$；$\dfrac{\mathrm{d}I_0}{\mathrm{d}\tau}=(1-\omega g)I_1+\dfrac{3\omega}{4\pi}g\mu_0F_\odot e^{-\tau/\mu_0}$ |
| 截断相函数 | $P(\mu,\mu')=1+3g\mu\mu'$，$I=I_0+I_1\mu$ |
| 二阶方程 | $\dfrac{\mathrm{d}^2I_0}{\mathrm{d}\tau^2}=k^2I_0-\chi e^{-\tau/\mu_0}$，$k^2=3(1-\omega)(1-\omega g)$，$\chi=\dfrac{3\omega F_\odot}{4\pi}(1+g-\omega g)$ |
| 解 | $I_0=Ke^{k\tau}+He^{-k\tau}+\Psi e^{-\tau/\mu_0}$，$\Psi=\dfrac{3\omega F_\odot}{4\pi}\dfrac{1+g(1-\omega)}{k^2-1/\mu_0^2}$ |
| 通量 | $F^\uparrow=\pi(I_0+\tfrac23I_1)$，$F^\downarrow=\pi(I_0-\tfrac23I_1)$（讲义式；标准定义见 §5.2.5） |

### 7.6 DOM / 二流

| 量 | 公式 |
| --- | --- |
| Gauss 求积 | $\int_{-1}^{1}f\,\mathrm{d}\mu\approx\sum_{j=-n}^{n}a_jf(\mu_j)$，$\sum a_j=2$ |
| 离散 RTE | 见 §5.3.4 |
| 二流参数 | $\mu_1=1/\sqrt3$，$a_{\pm1}=1$，$b=(1-g)/2$，$S^\pm=\dfrac{F_\odot\omega}{4\pi}(1\pm3g\mu_1\mu_0)$ |
| M/N 方程 | $\mu_1\dfrac{\mathrm{d}M}{\mathrm{d}\tau}=(1-\omega g)N-(S^--S^+)e^{-\tau/\mu_0}$；$\mu_1\dfrac{\mathrm{d}N}{\mathrm{d}\tau}=(1-\omega)M-(S^-+S^+)e^{-\tau/\mu_0}$ |
| 二阶方程 | $\dfrac{\mathrm{d}^2M}{\mathrm{d}\tau^2}=k^2M+Z_1e^{-\tau/\mu_0}$，$k^2=\dfrac{(1-\omega)(1-\omega g)}{\mu_1^2}$ |
| 解 | $I^\uparrow=Kve^{k\tau}+Hue^{-k\tau}+\varepsilon e^{-\tau/\mu_0}$；$I^\downarrow=Kue^{k\tau}+Hve^{-k\tau}+\gamma e^{-\tau/\mu_0}$ |
| 系数 | $v=(1+a)/2$，$u=(1-a)/2$，$a^2=\dfrac{1-\omega}{1-\omega g}$，$\varepsilon=(\alpha+\beta)/2$，$\gamma=(\alpha-\beta)/2$，$\alpha=\dfrac{Z_1\mu_0^2}{1-\mu_0^2k^2}$，$\beta=\dfrac{Z_2\mu_0^2}{1-\mu_0^2k^2}$ |
| 通量 | $F^\uparrow=2\pi\mu_1I^\uparrow$，$F^\downarrow=2\pi\mu_1I^\downarrow$ |

---

## 8. 常见错误与易混符号

### 8.1 符号类

| 容易混的 | 正确理解 | 后果 |
| --- | --- | --- |
| $\mu$ 与 $\mu_0$ | $\mu$ 是观测（出射）方向余弦；$\mu_0$ 是太阳天顶角余弦 | 把 $\mu_0$ 当观测角，直射源项全反 |
| $-\mu_0$ 与 $\mu_0$ | 太阳是**下行**，相函数里写 $P(\mu,-\mu_0)$；直射衰减里写 $e^{-\tau/\mu_0}$（正号） | 写成 $P(\mu,\mu_0)$ 会得到"太阳在上方往上照"的荒谬结果 |
| $\tau$、$\tau^*$、$\tau_1$ | $\tau$ 是变量（某一深度），$\tau^*$（或 $\tau_1$）是整层总光学厚度 | 边界条件代错位置 |
| $\omega$ 与 $\varpi_\ell$ | $\omega$ 一个数（单散射反照率）；$\varpi_\ell$ 是一串数（相函数展开系数） | 把展开系数当反照率，$k$ 公式算错 |
| $k$（衰减率）与 $k_\lambda$（质量消光截面） | 前者来自 $\mathrm{d}^2I/\mathrm{d}\tau^2=k^2I$，后者是 $\beta_\lambda=k_\lambda\rho$ 里的 | 两个 $k$ 完全无关，写混会得出"光学厚度有量纲"的笑话 |
| $b$ 与 $g$ | $b=(1-g)/2$，后向散射比；$g$ 不对称因子 | 二流方程里把 $b$ 当 $g$ 会差一倍 |
| $u$（路径长度）与 $u=(1-a)/2$（二流参量） | 前者在 §2，后者在 §5.3.7 | 同名不同义，看上下文 |
| $\bar{\omega}$（Page 30–32） | 应为 $\omega$（单散射反照率），横线是排版 | 别当成"有效反照率"另立新量 |

### 8.2 推导类

1. **消光项与源项的方向别搞反**：$\mu\,\mathrm{d}I/\mathrm{d}\tau=I-J$，$J$ 增大使 $\mathrm{d}I/\mathrm{d}\tau$ 变小——**看起来反直觉，但这是"源在方程右边带负号"的约定**；热发射在 $J$ 里是**正的**（Page 11），Page 10 的负号是笔误。
2. **积分限跟着观测方向走**：上行积分 $\tau\to\tau^*$，下行 $0\to\tau$；写反了会让指数符号错。
3. **分段函数要单独检验 $\mu=\mu_0$**：地面透射在 $\mu=\mu_0$ 时分母为零，必须用第二个公式（$\tau^*$ 乘指数）。
4. **$(-1)^\ell$ 不能丢**：DOM 离散式里直射项含 $(-1)^\ell$（来自 $P_\ell(-\mu_0)$），丢了奇数阶会全错。
5. **"通量"的因子 $2\pi$ 与 $\pi$**：SHM 的 $\pi(I_0\pm\frac23I_1)$ 与 DOM 的 $2\pi\mu_1I$ 是两套离散化的近似，别混用；定义 $F=2\pi\int I\mu\,\mathrm{d}\mu$ 时前者要补 $2\pi$。

### 8.3 概念类

1. **单次散射近似 ≠ 只考虑一个粒子**：它是"整层只散射一次"，判据是 $\tau^*<0.1$，与 $\omega$、粒子数无关。
2. **单次散射近似 ≠ 忽略散射**：忽略散射是 Beer 定律（纯消光），单次散射是**保留一次散射、忽略多次**——两者差一个量级。
3. **Eddington ≠ 二流**：Eddington 是 SHM 的 $N=1$（展开到 $\ell=1$），二流是 DOM 的 $j=\pm1$（两个方向）；低阶下等价，但推导路径不同，系数写法也不同。
4. **"黑地表"不是"黑体"**：黑地表指反照率为零（不反射），与热发射无关；热发射另有 $B[T]$ 项。
5. **卫星反演 AOD 用 $R\propto\tau^*$ 只在光学薄时成立**：厚云（$\tau^*\gg1$）时 $1-e^{-\cdots}\to1$，反射率饱和、与 $\tau^*$ 无关——这就是"厚云反演失效"的物理原因。

---

## 9. 复习与作业对接

### 9.1 必须能独立写出（闭卷标准）

1. 从消光 + 源项推导无坐标系的 RTE：$\dfrac{\mathrm{d}I_\lambda}{k_\lambda\rho_\lambda\mathrm{d}s}=-I_\lambda+J_\lambda$；
2. Beer–Bouguer–Lambert 定律的四种等价写法，并说出各自何时用；
3. 平面平行假设下 $\mathrm{d}s=\mathrm{d}z/\mu$ 的几何关系；
4. 标量 RTE 的三项源函数（多次散射、一次散射、热发射），并解释每一项的物理；
5. 单次散射近似的适用条件与源函数形式；
6. 单次散射近似下 TOA 上行强度的一般式与小 $\tau^*$ 简化式；
7. 双向反射率 $R$ 的定义与"卫星反演 AOD"的逻辑链；
8. 地面透射强度的两种情形（$\mu\ne\mu_0$ 与 $\mu=\mu_0$）；
9. Eddington 近似的两个方程与二阶形式；
10. 二流近似的 $b=(1-g)/2$、$S^\pm$ 与 $M/N$ 方程。

### 9.2 三个"手算"练习

**练习 1（量级）**：假设气溶胶层 $\tau^*=0.1$、$\omega=0.95$、$g=0.7$、$\mu_0=0.8$、$\mu=1$（天顶观测）。用单次散射公式估算 TOA 上行漫射强度占入射直射的比例。

思路：用 $I^\uparrow(0)=F_0\omega\dfrac{P}{4\pi}\dfrac{\tau^*}{\mu}$，先算 $P(\mu=1,\mu'=-0.8)$（需要相函数模型，若取 $P=1+3g\mu\mu'$，得 $P=1+3\times0.7\times1\times(-0.8)=1-1.68=-0.68$——**这是说明"相函数可能为负"的好例子**：\(P(\mu,\mu')\) 在低阶截断下可为负，说明该模型对后向不适用，实际要用完整 Mie 相函数）。这个练习的价值不是算数，而是**发现模型边界**。

**练习 2（对比）**：同一层大气，$\tau^*=0.1$ 与 $\tau^*=1$，单次散射公式给出的反射率分别是多少？真实反射率（含多次散射）会怎样偏离？

思路：单次公式 $R\propto\tau^*$；$\tau^*$ 增大到 1 时，$1-e^{-\tau^*(1+1/\mu_0)}$ 明显小于 $\tau^*(1+1/\mu_0)$，单次公式**高估**；真实值需多次散射（二流或 DISORT）。

**练习 3（符号）**：写出 $\mu=\mu_0$ 时地面透射强度的推导，验证它是 $\mu\ne\mu_0$ 式的极限。

思路：对 $[e^{-\tau^*/\mu}-e^{-\tau^*/\mu_0}]/(\mu-\mu_0)$ 取 $\mu\to\mu_0$ 的极限，用洛必达：分子导数对 $\mu$ 求导是 $\tau^*/\mu^2\cdot e^{-\tau^*/\mu}$，分母导数是 1，极限 $=\tau^*e^{-\tau^*/\mu_0}/\mu_0^2$——再乘外面的 $\frac{\omega}{4\pi}\mu_0F_0P$ 得 $\frac{\omega}{4\pi}\frac{F_0}{\mu_0}P\tau^*e^{-\tau^*/\mu_0}$ ✓ 与 Page 18 第二式一致。

### 9.3 与下一讲的衔接

- 4-2 会把热发射项 $B[T]$ 展开成"大气向上辐射 + 地面辐射"的完整形式，用同样的"源 + 衰减"框架逐层积分；
- 那时你会发现：**短波（太阳）与长波（热红外）用的是同一套 RTE，只是源项换了个名字**——这是本讲最值得带走的一句话。

---

*笔记整理于 2026-11-25*
