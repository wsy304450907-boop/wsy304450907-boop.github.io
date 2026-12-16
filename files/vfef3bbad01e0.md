---
title: "《偏微分方程（Partial Differential Equations）》学习笔记"
aliases: [PDE 学习笔记, 偏微分方程笔记]
author: Vahid Darvish（讲义作者）
year: 2026
type: notes
url: "PDE.pdf"
tags: [学习笔记, 偏微分方程, 波动方程, 扩散方程, 分离变量]
created: 2026-11-26
status: 已完成
---

# 偏微分方程（PDE）学习笔记

> 一句话说清这门课：把「一个量同时随位置和时间变化」的规律写成方程，再顺着某个特殊方向把它拆成一元问题——先学怎么拆（特征线法、坐标法），再用拆法把弦的振动解出来（D'Alembert 解），最后给所有二阶方程挂上「双曲 / 抛物 / 椭圆」三块牌子。

---

## 0. 读前须知

### 0.1 这门课到底在学什么（30 秒版）

常微分方程（ODE）里只有一个自变量，解是一条曲线；偏微分方程（PDE）里有两个甚至更多自变量，解是一张曲面。**多出来的那个自变量不是负担，而是全部难度的来源**：你不能像 ODE 那样「一次积一下就完事」，得先找到一条能把多变量问题压回单变量的路。

整门课的技术主线只有一句：**找方向，沿着这个方向上方程退化成一元问题。** 这句话在第 1 章叫「特征线法」，在第 2 章叫「特征变量 / 行波分解」，在第 3 章以后会变成「分离变量」——名字不同，思路是同一个。

本笔记第一部分覆盖讲义 PDF Page 1–35：第 1 章（一阶 PDE、特征线法、坐标法）与第 2 章（弦振动建模、D'Alembert 解、因果性、二阶方程分类、能量守恒）。

### 0.2 前置自查（过不了就先回去补）

| 前置技能 | 在本部分用在哪 | 自查题 |
| --- | --- | --- |
| 多元链式法则 | 坐标法、特征变量换元（第 1、2 章全是） | $u=u(\alpha,\beta)$，$\alpha=x+y$，求 $u_x$ |
| 方向导数 $D_\alpha u=\nabla u\cdot\alpha$ | 把 $u_t+cu_x$ 读成内积 | 写出 $(1,2)$ 方向的方向导数 |
| 一阶线性 ODE + 积分因子 | 习题 9、习题 10 | 解 $u'+\tfrac12u=e^{x}$ |
| 二阶常系数 ODE 特征根 | 「常系数 PDE 找指数解」的代数版 | 解 $u''-3u'-4u=0$ |
| 分部积分 | 第 2.7 节能量守恒 | $\int u_tu_{xx}\,dx$ 分部一次 |
| 三角和差化积 | 第 2.4 节例题 | 化简 $\sin(a+b)-\sin(a-b)$ |
| 一元二次方程求根 | 第 2.6 节判别式分类 | 判别式 $b^2-4ac$ 的符号含义 |

### 0.3 全课符号表（第一次出现就记牢，后面复用不再解释）

先记住最要紧的一条：**$u(x,t)$ 里 $x$ 和 $t$ 的地位完全不同。** $x$ 是空间坐标，标签「在哪」；$t$ 是时间，标签「何时」。$u(x,t)$ 的意思是「在位置 $x$、时刻 $t$ 这个量取多少」。对一个固定的 $t$，$u(\cdot,t)$ 是一整条空间剖面（像一张照片）；固定 $x$，$u(x,\cdot)$ 是这个点的历史（像一段录像）。**PDE 同时描述所有照片和所有录像。**

| 符号 | 是什么 | 取值范围 / 单位 | 备注 |
| --- | --- | --- | --- |
| $x$ | 一维空间坐标 | 无界弦 $x\in(-\infty,\infty)$；有界弦 $x\in[0,L]$ | 本部分主要是无界 |
| $t$ | 时间 | $t\ge 0$（波动问题）；$t>0$ | 只有抛物型对 $t$ 是一阶 |
| $y$ | 第二个自变量（不出现时间时充当另一空间方向） | $y\in\mathbb{R}$ | 第 1 章用它代替 $t$ |
| $u(x,t)$ | 未知函数；第 2 章里是弦的横向位移 | 实数，二阶连续可微 | 第 1 章里泛指「被求解的量」 |
| $u_x,u_t,u_{xx},u_{xt}$ | 偏导记号，下标表示对谁求导 | — | $u_{xt}=u_{tx}$（混合偏导可换序） |
| $c$ | **波速**（wave speed） | $c=\sqrt{T/\rho}>0$，m/s | ⚠️ 第 2.6 节分类里另有同名字母，见下 |
| $T$ | 张力（tension） | $T>0$，N（牛顿） | 弦绷得越紧波越快 |
| $\rho$ | 线密度（linear density） | $\rho>0$，kg/m | 单位长度质量 |
| $k$ 或 $\kappa$ | **扩散率**（diffusivity） | $k>0$，m²/s | 热/扩散方程 $u_t=ku_{xx}$ 用，本部分只在热方程处点名，正文不展开 |
| $\varphi(x)$ | 初始位移（initial deflection） | 有界、二阶可微 | 第 2 章初值问题的主角 |
| $\psi(x)$ | 初始速度（initial velocity） | 一阶可微 | 第 2 章初值问题的主角 |
| $f,g$ | 任意二阶可微函数 | 具体形式由初值条件定 | 「任意」是重点，不是未知常数 |
| $\alpha,\beta$ | 特征变量（characteristic variables） | 由方程定 | 换元后让方程只含 $u_{\alpha\beta}$ |
| $A,B,C$ | 二阶项系数：$Au_{xx}+Bu_{xy}+Cu_{yy}$ | 常数 | 讲义原文写小写 $a,b,c$，本笔记改大写避免与波速 $c$ 撞车 |
| $\Delta$ | 判别式 | $\Delta=B^2-4AC$ | $\Delta>0$ 双曲、$=0$ 抛物、$<0$ 椭圆 |
| $E$ | 总能量 | $E\ge 0$，J（焦耳） | 第 2.7 节 |
| $L$ | 弦长 | $L>0$，m | 有界弦用，第 3 章起 |

**三个字母的多重身份警钟（考试最常混）：**

1. $c$ 在本部分有两种身份：**波速** $c=\sqrt{T/\rho}$（第 2 章），以及**分类一般形式里 $u_{yy}$ 的系数**（讲义第 2.6 节原文写作 $c$）。本笔记把后一个改为 $C$，看到 $\Delta=B^2-4AC$ 就知道这是分类系数，不是波速。
2. 第 1 章习题 8/习题 10 里的 $a,b,c$ 是**一阶方程或低阶项的系数**，与分类系数、波速都无关，按上下文认。
3. $t$ 在第 1 章常常写成 $y$（因为第 1 章先讲一般两个自变量，还没引入时间）；看到 $u_t+cu_x=0$ 就知道第一个自变量是时间、第二个是空间。

### 0.4 三类方程地图：先认牌子，再选工具

类比：进医院先挂号分科室——挂错科室，后面的检查全白做。二阶线性方程先分三类，因为**三类方程的性质、该配的定解条件、能用的解法完全不同**。

| 类型 | 判别式 $\Delta=B^2-4AC$ | 代表方程 | 物理过程 | 扰动传播 | 定解条件 | 本部分在哪里 |
| --- | --- | --- | --- | --- | --- | --- |
| 双曲型（hyperbolic） | $\Delta>0$ | $u_{tt}-c^2u_{xx}=0$（波动） | 振动、声、光：**有**有限速度的传播 | 速度恰好 $c$，有清晰波前 | 两个初值（位移 + 速度） | 第 2 章主战场 |
| 抛物型（parabolic） | $\Delta=0$ | $u_t-ku_{xx}=0$（热传导） | 扩散、热：扰动**瞬间**传到无穷远 | 无有限波前，无限快 | 一个初值 + 边界 | 第 3 章起（本部分只点名） |
| 椭圆型（elliptic） | $\Delta<0$ | $u_{xx}+u_{yy}=0$（Laplace） | 平衡态、稳态温度、静电势 | 没有「传播」，只有整片平衡 | 一整圈边界值 | 第 2.6 节分类时露面 |

这三类不是数学家的洁癖：**你要的两个初值条件只有双曲型配得上**。给热方程配两个初值会过定，给 Laplace 配初始条件则毫无意义——它压根没有时间。

### 0.5 页码约定

正文里所有「Page n」均指**讲义 PDF 的第 n 页**；讲义的印刷页码 = PDF 页 − 4（例如 PDF Page 20 就是印刷页 16）。引用具体结论时会标页，方便回查原文。凡讲义没证明、只用了一句话带过的地方，本笔记会写「讲义未证明」或「讲义跳步」。

---

## 1. 第 1 章 偏微分方程入门

### 1.1 什么叫偏微分方程（阶、线性、齐次）

**它解决什么问题：** 你手里有一堆方程，长得一个比一个吓人。在动手解之前，先得给每个方程贴三个标签——几阶、线不线性、齐不齐次——因为**这三个标签直接决定你能不能用叠加原理、能不能套现成解法**。类比：修车之前先看这是汽油车还是电车，工具完全不同。

#### 1.1.1 定义与阶

**它解决什么问题：** 一堆方程摆在面前，你得先知道哪个是「大的」、哪个是「小的」——阶就是方程的「重量级」。

含未知函数 $u$ 及其偏导数的方程叫**偏微分方程**。一般写法（Page 1）：

$$
F(x,y,u,u_x,u_y)=0
$$

**阶（order）** = 方程中出现的**最高阶偏导的阶数**。这个定义简单，但判的时候只看「最高的那一个」，别看别的：

- $u_x+xu_y=0$：最高是 $u_x$（一阶）→ 一阶；
- $u_x+x+uu_y=0$：还是只有一阶偏导 → 一阶（非线性，但阶不变）；
- $u_{xx}-c^2u_{yy}=0$：出现 $u_{xx}$ → 二阶；
- $u_{xx}-c^2u_{tt}=0$：二阶（这是波动方程，下一章的主角）。

> 注意：阶只看**偏导的阶数**，与方程里有没有 $u$ 的平方、有没有常数项无关。$u_x+x+uu_y=0$ 里那个 $x$ 是自变量，不影响阶。

#### 1.1.2 线性：算子判据（核心判据，必须背）

**它解决什么问题：** 线性是「能不能用叠加原理」的开关。开关一开，复杂解可以拆成简单解相加；开关一关，所有现成套路作废。类比：线性像「调音量旋钮」——按两倍输入，出两倍输出；非线性像「捏橡皮泥」，捏两下形状就变了。

把方程写成 $Lu=g$ 的形式，$L$ 叫**微分算子**（就是「求导 + 乘只含 $x,y$ 的系数」这一套动作打包）。**线性**的定义（Page 3–4）：

$$
L(au+bv)=aLu+bLv,\qquad a,b\in\mathbb{R}\ \text{为常数}
$$

讲义原文把等号前写成「$?=$」，表示这是要验证的等式（Page 3–4）。

**判据的关键细节：** 这里的 $a,b$ 必须是**常数**，不能依赖 $x,y$。这条限制是「线性」的严格含义；判题时只要盯住「**系数里有没有未知函数 $u$ 本身**」就够了。

逐个过一遍（这是理解线性的最快办法）：

| 算子 $L$ | 对应方程 | 线性？ | 原因 |
| --- | --- | --- | --- |
| $\partial_x+\partial_y$ | $u_x+u_y=0$ | 是 | 对 $au+bv$ 逐项拆开，恰好等于 $aLu+bLv$ |
| $\partial_x+u\partial_y$ | $u_x+uu_y=0$ | **否** | 系数里出现 $u$，展开出 $a^2uu_y$、$ab\,uv_y$ 等交叉项 |
| $\partial_x+y\partial_y$ | $u_x+yu_y=0$ | 是 | 系数 $y$ 只依赖自变量 |
| $\partial_x^2+\partial_y^2$ | $u_{xx}+u_{yy}=0$ | 是 | 二阶但仍是线性组合 |
| $\partial_t-\partial_x^2$ | $u_t-u_{xx}+1=0$ | 是 | 逐项拆：$L(au+bv)=a(u_t-u_{xx})+b(v_t-v_{xx})$ |
| 含 $(\cdot)^3$ | $u_{tt}-u_{xx}+u^3=0$ | **否** | $(au+bv)^3\neq au^3+bv^3$ |

**一句话判据（做题用）：** 把含 $u$ 的项逐项看，若每项都是「只含 $x,y$ 的系数 $\times$ $u$ 或某个偏导的**一次方**」，且彼此相加，就线性；出现 $u\cdot u_x$、$u^2$、$\sin u$、$\sqrt{u}$、$u$ 除以 $u$，就非线性。

#### 1.1.3 齐次（homogeneous）

**它解决什么问题：** 齐次/非齐次决定解的结构是「纯通解」还是「通解 + 特解」。类比：齐次方程像「账单为零」，你只需要找所有能抵消的摆法；非齐次像「账上有笔欠款」，得先还清欠款（特解），再谈其他摆法。

若 $Lu=0$，方程**齐次**（homogeneous）；若 $Lu=g\neq 0$，**非齐次**（Page 5）。

- $u_x+u_y=0$：齐次。
- $u_t-u_{xx}+1=0$：写成 $Lu=-1\neq 0$，非齐次。

> **讲义笔误（已核）**：Page 5 原文写「If $Lu=0$ then our PDE is non-homogeneous.」——与同页自己的例子「$Lu=0\Rightarrow$ homogeneous」自相矛盾。正确说法是 $Lu=0$ ⇒ 齐次。以正确说法为准。

**关于「齐次」的两个边界：** ① 齐次是相对**线性算子**说的，非线性方程一般不谈齐次/非齐次；② 齐次只要求右端为零，左边的系数可以依赖 $x,y$。

#### 例题 1.1（Page 5，习题 1）判断线性

**原题：** 下列算子哪些线性？a. $Lu=u_x+xu_y$；b. $Lu=u_x+uu_y$。

**解 a：** 取 $a,b$ 为常数，

$$
L(au+bv)=(au_x+bv_x)+x(au_y+bv_y)=a(u_x+xu_y)+b(v_x+xv_y)=aLu+bLv
$$

⇒ **线性**。关键点：系数 $x$ 只依赖自变量，不碰 $u$。

**解 b：**

$$
L(au+bv)=au_x+bv_x+(au+bv)(au_y+bv_y)
$$

把 $(au+bv)(au_y+bv_y)$ 乘开：

$$
=a^2uu_y+ab\,uv_y+ab\,vu_y+b^2vv_y
$$

这些交叉项 $a^2uu_y$、$ab(uv_y+vu_y)$、$b^2vv_y$ 不可能整体等于 $aLu+bLv$（例如取 $a=b=1,v=0$，左边多出 $u\cdot u_y$，右边没有）⇒ **非线性**。根因一句话：**$uu_y$ 里系数是未知函数 $u$ 本身**。

#### 例题 1.2（Page 5，习题 2）阶数与类型

**原题：** 给出阶数与类型（非线性 / 线性非齐次 / 线性齐次），说明理由。
a. $u_t-u_{xx}+1=0$；b. $u_t-u_{xxt}+uu_x=0$。

**解 a：** 最高阶偏导是 $u_{xx}$ ⇒ **二阶**。写成

$$
\left(\frac{\partial}{\partial t}-\frac{\partial^2}{\partial x^2}\right)u=-1
$$

算子 $L=\partial_t-\partial_x^2$ 线性（检查：$L(au+bv)=a(u_t-u_{xx})+b(v_t-v_{xx})$，成立），右端 $-1\neq 0$ ⇒ **线性、非齐次**。

**解 b：** 最高阶是 $u_{xxt}$（对 $x$ 两次、对 $t$ 一次）⇒ **三阶**。$uu_x$ 项让方程非线性 ⇒ **非线性**（非线性方程不谈齐次）。

#### 例题 1.3（Page 6）最简单的一阶方程 $2u_t-u_x=0$

**原题：** 解 $2u_t-u_x=0$。

**解：**
**① 化标准形。** 两边除 2：

$$
u_t-\frac{1}{2}u_x=0
$$

对照标准形 $u_t+cu_x=0$，读出 $c=-\dfrac{1}{2}$（等价地，方向向量是 $\left(1,-\tfrac12\right)$）。

**② 解特征 ODE。** 特征方向 $(1,c)=\left(1,-\tfrac12\right)$，斜率

$$
\frac{dt}{dx}=\frac{1}{-\tfrac12}=-2
$$

积分：

$$
t=-2x+k\ \Longrightarrow\ t+2x=k
$$

**③ 写通解。** 每条特征线上 $u$ 为常数，不同特征线给不同常数，所以

$$
u(x,t)=f(t+2x)
$$

**④ 验算。**

$$
u_t=f'(t+2x),\qquad u_x=2f'(t+2x)
$$

$$
2u_t-u_x=2f'(t+2x)-2f'(t+2x)=0\ \checkmark
$$

> 这里 $f$ 是任意可微函数，不是待定常数——**这是 PDE 与 ODE 最直观的区别**：ODE 的通解带常数，PDE 的通解带任意函数。

### 1.2 一阶 PDE 的一般形式

**它解决什么问题：** 要讲「解 PDE」，得先知道 PDE 能长成什么样、一般式里每个位置放什么。类比：学写字先认笔画——所有汉字都拆成横竖撇捺，偏微分方程也能拆成「偏导项 + 低阶项 + 右端」。

一阶 PDE 的一般形式（Page 1）：

$$
F(x,y,u,u_x,u_y)=0
$$

二阶 PDE 的一般形式（Page 2）：

$$
F(x,y,u,u_x,u_y,u_{xx},u_{xy},u_{yy})=0
$$

**怎么读这个式子：** $F$ 是任意的多元函数；$\left(x,y\right)$ 是自变量（可以是空间 + 时间）；$u$ 是未知函数；$u_x,u_y$ 是一阶偏导；$u_{xx},u_{xy},u_{yy}$ 是二阶偏导。方程成立的意思是「把 $u$ 及其偏导代进 $F$，结果恒为零」。

**本课程会遇到的方程清单（Page 2，原表照录）：**

| 方程 | 名称 | 类型提示 |
| --- | --- | --- |
| $u_x+u_y=0$ | transport（输运） | 一阶线性齐次 |
| $u_x+yu_y=0$ | transport（输运） | 一阶线性，变系数 |
| $u_x+uu_y=0$ | shock wave（激波） | 一阶非线性 |
| $u_{xx}+u_{yy}=0$ | Laplace 方程 | 二阶线性、椭圆型 |
| $u_{tt}-u_{xx}+u^3=0$ | wave with interaction（带相互作用的波） | 二阶非线性 |
| $u_t+uu_x+u_{xxx}=0$ | dispersive wave（色散波，KdV 型） | 三阶非线性 |
| $u_{tt}+u_{xxxx}=0$ | vibrating bar（振动梁） | 四阶 |
| $u_t-iu_{xx}=0$ | quantum mechanics（量子力学，$i=\sqrt{-1}$） | 抛物型，复值 |

看这张表要读出三件事：① 一阶方程里 $u_t+cu_x=0$ 是最简单的一类（本笔记第 1.3 节）；② 非线性项（$uu_x$、$u^3$）会带来激波这种新现象，后面单独讲；③ 高阶方程（四阶梁方程）不在本部分范围。

### 1.3 简单输运方程与特征线法

**它解决什么问题：** $u_t+cu_x=0$ 看着像两个变量纠缠在一起，其实藏着一个很强的几何信息：**存在某个方向，$u$ 沿着它根本不变**。找到这个方向，二维问题就退化成一维。类比：河上漂着一片树叶，树叶自己不变形，只是位置在移动——你站在船上跟着它漂，看到的风景（树叶相对船的位置）就是静止的。

#### 1.3.1 把方程读成内积

方程（Page 5–6）：

$$
u_t+cu_x=0,\qquad c=\text{常数（传播速度）},\quad u(x,t)=\text{密度}
$$

其中 $c$ 是**波速**（正值表示向 $x$ 正方向传）。把左边写成向量内积：

$$
u_t+cu_x=(u_t,u_x)\cdot(1,c)=0
$$

而 $(u_t,u_x)$ 正是梯度 $\nabla u$ 的两个分量，所以

$$
\nabla u\cdot(1,c)=0\quad\Longleftrightarrow\quad D_{(1,c)}u=0
$$

**解读：** $D_\alpha u=\nabla u\cdot\alpha$ 是 $u$ 沿方向 $\alpha$ 的变化率（方向导数）。它等于零意味着 **$u$ 沿 $(1,c)$ 方向没有变化**，即 $u$ 在每条平行于 $(1,c)$ 的直线上取同一个常值。这种直线叫**特征线**（characteristic lines，Page 9–10）。

#### 1.3.2 特征线法与解题模板

**步骤清单（背下来，解一切 $u_t+cu_x=0$ 型）：**

1. **化标准形**：把方程整理成 $u_t+cu_x=0$，读出速度 $c$（有系数先除干净，$2u_t-u_x=0$ 的 $c$ 是 $-\tfrac12$ 而不是 $2$）。
2. **写方向**：方向向量 $(1,c)$，特征 ODE 是 $\dfrac{dt}{dx}=\dfrac{1}{c}$（也可写成 $\dfrac{dx}{dt}=c$）。
3. **解出特征线**：积分得 $x-ct=k$（$k$ 是沿一条特征线不变的常数）。
4. **写通解**：$u(x,t)=f(k)=f(x-ct)$，$f$ 任意可微。
5. **有初值时代入**：$u(x,0)=\varphi(x)$ 时 $k=x$，故 $f=\varphi$，得 $u(x,t)=\varphi(x-ct)$——**初值波形整体沿 $x$ 正方向平移，速度 $c$，形状不变**。

**为什么通解是 $f(x-ct)$：** 这是第 4 步的严格理由。方向导数 $D_{(1,c)}u=0$ 的解，在二维情形下必然是「只依赖横跨 $(1,c)$ 的那个坐标」的函数；$x-ct$ 恰好是这个横跨坐标（点积 $(x,t)\cdot(1,-c)=x-ct$，与 $(1,c)$ 正交）。所以一切解都长得像 $f(x-ct)$。

> **写法提醒：** 讲义把通解写成 $f(ct-x)$（Page 10），与 $f(x-ct)$ 等价——因为 $f$ 任意，自变量整体取负只是换了函数名。做题时**两种写法都可以，但整道题要统一**，别前半段 $x-ct$ 后半段 $ct-x$。

#### 1.3.3 变系数情形：$u_t+2xu_x=0$

系数不再是常数，但套路不变：**斜率不再是常数，特征线变成曲线**。

**解（Page 7–8）：** 方向向量 $(1,2x)$，特征 ODE

$$
\frac{dt}{dx}=\frac{1}{2x}
$$

积分：

$$
t=\frac{1}{2}\ln|2x|+k\quad\Longrightarrow\quad k=t-\frac{1}{2}\ln|2x|
$$

通解

$$
u(x,t)=f\!\left(t-\frac{1}{2}\ln|2x|\right)
$$

**导出的第二种等价写法（讲义也给了）：** 把可加常数写成 $\ln k$：

$$
t=\frac{1}{2}\ln|2x|+\ln k=\ln\!\left(|2x|^{1/2}k\right)
\ \Longrightarrow\ e^t=k\sqrt{|2x|}
\ \Longrightarrow\ k=\frac{e^t}{\sqrt{|2x|}}
$$

于是

$$
u(x,t)=g\!\left(\frac{e^t}{\sqrt{|2x|}}\right)
$$

两式是同一族解，只是 $g$ 与 $f$ 的对应关系不同（$g(s)=f(\ln s)$ 一类）。**验算第一种写法：** 记 $s=t-\tfrac12\ln|2x|$，则

$$
s_t=1,\qquad s_x=-\frac{1}{2}\cdot\frac{2}{2x}=-\frac{1}{2x}
$$

$$
u_t=f'(s)\cdot 1,\qquad u_x=f'(s)\cdot\left(-\frac{1}{2x}\right)
$$

$$
u_t+2xu_x=f'(s)-f'(s)=0\ \checkmark
$$

#### 例题 1.4（Page 5，习题 3）$2u_t+3u_x=0$ 带初值

**原题：** 解 $2u_t+3u_x=0$，并满足 $t=0$ 时 $u=\sin x$。

**解：**
**① 化标准形。** 两边除 2：

$$
u_t+\frac{3}{2}u_x=0
$$

读出波速 $c=\dfrac{3}{2}$。

**② 特征线。**

$$
\frac{dt}{dx}=\frac{1}{3/2}=\frac{2}{3}
\ \Longrightarrow\ t=\frac{2}{3}x+k
\ \Longrightarrow\ x-\frac{3}{2}t=\text{const}
$$

**③ 通解。**

$$
u(x,t)=f\!\left(x-\frac{3}{2}t\right)
$$

**④ 代初值。** $u(x,0)=f(x)=\sin x$ ⇒ 取 $f(s)=\sin s$：

$$
\boxed{\,u(x,t)=\sin\!\left(x-\frac{3}{2}t\right)\,}
$$

**⑤ 验算。**

$$
u_t=-\frac{3}{2}\cos\!\left(x-\frac{3}{2}t\right),\qquad u_x=\cos\!\left(x-\frac{3}{2}t\right)
$$

$$
2u_t+3u_x=-3\cos+3\cos=0\ \checkmark
$$

> 讲义自己也给了 $f(2x-3t)$ 的写法：由 $f(2x)=\sin x$ 得 $f(s)=\sin(s/2)$，答案同样是 $\sin\left(x-\tfrac32t\right)$。**同一道题用不同函数记号，答案必须一致**——这是检验自己有没有算错的好办法。

### 1.4 坐标法（坐标变换化简）

**它解决什么问题：** 特征线法长于「沿方向不变」这种情形，但一遇到右端不为零、或带低阶项 $u$ 的方程，就不够顺手。坐标法换了个动作：**不再追着特征线跑，而是把坐标系整个转过去，让方程在新坐标下直接变成一个可以直接积分的一元方程**。类比：照片拍歪了，你硬盯着看很别扭；把照片旋转正过来，一切都清楚了——照片没变，是你换了个看的角度。

#### 1.4.1 对 $au_x+bu_y=0$ 的坐标变换

取

$$
\alpha=ax+by,\qquad \beta=bx-ay
$$

**这个取法不是随手写的（讲义没点明）：** 算梯度 $\nabla\alpha=(a,b)$、$\nabla\beta=(b,-a)$，点积

$$
(a,b)\cdot(b,-a)=ab-ab=0
$$

即两组新坐标方向正交。正交保证变换的雅可比行列式不为零（$a^2+b^2$），换元才合法。

链式法则（逐个记住谁对谁导）：

$$
\alpha_x=a,\quad \alpha_y=b,\quad \beta_x=b,\quad \beta_y=-a
$$

$$
u_x=u_\alpha\alpha_x+u_\beta\beta_x=au_\alpha+bu_\beta,\qquad
u_y=u_\alpha\alpha_y+u_\beta\beta_y=bu_\alpha-au_\beta
$$

代入 $au_x+bu_y=0$：

$$
a(au_\alpha+bu_\beta)+b(bu_\alpha-au_\beta)=a^2u_\alpha+abu_\beta+b^2u_\alpha-abu_\beta=(a^2+b^2)u_\alpha=0
$$

因 $a^2+b^2\neq 0$（$a,b$ 不全为零），得

$$
u_\alpha=0
$$

含义：$u$ 与 $\alpha$ 无关，只是 $\beta$ 的函数：

$$
u=f(\beta)=f(bx-ay)
$$

与特征线法的结论一致——**两条路殊途同归，但坐标法更容易推广**。

#### 1.4.2 坐标法的推广（两个常用变体）

**变体 1：右端不为零（习题 7，Page 7）** 解 $au_x+bu_y=f(x,y)$。

同上变换得

$$
(a^2+b^2)u_\alpha=f(x,y)
$$

把 $\alpha$ 当自变量、$\beta$ 当参数，直接积分：

$$
u=\frac{1}{a^2+b^2}\int f\,d\alpha+g(\beta)
$$

> **讲义跳步（已补）**：积分前必须先把 $f$ 用 $(\alpha,\beta)$ 表示出来再对 $\alpha$ 积——讲义直接写 $\int f(x,y)d\alpha$，省略了换算。另外这是**通解**，因为没有初值条件，积分下限和 $g$ 的常数都留着。

**变体 2：带低阶项（习题 8，Page 7）** 解 $au_x+bu_y+cu=0$。

变换后

$$
(a^2+b^2)u_{x'}+cu=0\qquad(x'=ax+by,\ y'=bx-ay)
$$

把它看成「$u$ 关于 $x'$ 的一阶线性齐次 ODE」（$y'$ 当参数），套积分因子：

$$
u=f(y')\,e^{-cx'/(a^2+b^2)}
$$

回代：

$$
\boxed{\,u(x,y)=f(bx-ay)\,e^{-c(ax+by)/(a^2+b^2)}\,}
$$

> ⚠️ 这里的 $c$ 是**低阶项系数**，不是波速！第 2 章那个 $c$ 才是波速。这正是第 0.3 节符号表要你记牢「同一字母按上下文认」的原因。

#### 例题 1.5（Page 8–9）用坐标法解 $u_x+u_y=1$

**原题：** 解 $u_x+u_y=1$。

**解：**
**① 定坐标。** $a=b=1$，取

$$
\alpha=x+y,\qquad \beta=x-y
$$

**② 链式展开。**

$$
u_x=u_\alpha+u_\beta,\qquad u_y=u_\alpha-u_\beta
$$

**③ 代入。**

$$
(u_\alpha+u_\beta)+(u_\alpha-u_\beta)=2u_\alpha=1
\ \Longrightarrow\ u_\alpha=\frac{1}{2}
$$

**④ 积分。**

$$
u=\frac{1}{2}\alpha+f(\beta)=\frac{1}{2}(x+y)+f(x-y)
$$

**⑤ 验算。**

$$
u_x=\frac{1}{2}+f'(x-y),\qquad u_y=\frac{1}{2}-f'(x-y)
$$

两式相加 $=1$ ✓。**注意**：这个方程非齐次（右端 = 1），但解里没有特解的额外结构——因为常数右端积分出来就是个线性项，已经吃进 $\tfrac12\alpha$ 里了。

#### 例题 1.6（Page 5–6，习题 4）$(1+x^2)u_x+u_y=0$

**原题：** 解 $(1+x^2)u_x+u_y=0$，并画几条特征线。

**解：**
**① 读方向。** 写成内积形式：

$$
\nabla u\cdot(1+x^2,1)=0
$$

**② 特征 ODE。**

$$
\frac{dy}{dx}=\frac{1}{1+x^2}
$$

**③ 积分。**

$$
y=\arctan x+C\ \Longrightarrow\ y-\arctan x=C
$$

**④ 写通解。**

$$
\boxed{\,u(x,y)=f(y-\arctan x)\,}
$$

**验算：** 记 $s=y-\arctan x$，则 $s_x=-\dfrac{1}{1+x^2}$，$s_y=1$：

$$
u_x=-\frac{f'(s)}{1+x^2},\qquad u_y=f'(s)
$$

$$
(1+x^2)u_x+u_y=-(1+x^2)\frac{f'(s)}{1+x^2}+f'(s)=0\ \checkmark
$$

**图形读法：** 特征线族 $y-\arctan x=C$ 是把标准 $\arctan$ 曲线竖直平移得到的一族曲线，每条曲线在 $x\to\pm\infty$ 处趋于水平线。它们互不相交、铺满平面——这正是「特征线」该有的样子（每个点恰好在一条特征线上）。

### 1.5 本章自检清单与常见错误

#### 自检清单（能不看笔记答出来才算过关）

1. 一个方程的最高阶偏导出现在分母里，还算几阶？（答：阶只看分子上的偏导，出现 $u_{xx}$ 就是二阶。）
2. $u_x+xu_y=0$ 为什么线性、$u_x+uu_y=0$ 为什么非线性？差在哪一个字母？
3. 齐次和非齐次的判据是什么？非线性方程需要判齐次吗？
4. $u_t+cu_x=0$ 的特征线方程怎么写？通解为什么要带**任意函数**？
5. 给了初值 $u(x,0)=\varphi(x)$，解是什么？物理上发生了什么？
6. 坐标法里 $\alpha=ax+by$、$\beta=bx-ay$ 为什么能消掉交叉项？靠的是什么条件？
7. 习题 7 的通解为什么是「积分 + 关于 $\beta$ 的任意函数」两件套？
8. 为什么习题 8 的解里会出现指数衰减因子 $e^{-cx'/(a^2+b^2)}$？

#### 常见错误（按出现频率排）

1. **把 $a,b$ 记成可以依赖 $x$**：线性判据里的 $a,b$ 必须是**常数**。更常见的错是只盯「有没有乘 $u$」，忘了系数可以依赖自变量——$xu_y$ 是线性的，$uu_y$ 不是。
2. **以为齐次就是「右边的项全没了」**：齐次只要求 $Lu=0$，左边的低阶项可以有；$u_x+u_y+u=0$ 是齐次的。
3. **特征线方向写反**：$u_t+cu_x=0$ 的方向向量是 $(1,c)$（**$t$ 在前**）。写成 $(c,1)$ 会让斜率变成 $dt/dx=c$，通解写成 $f(t-x/c)$——虽然同族，但和标准答案对不上，阅卷也判你概念不清。
4. **变系数积分丢系数**：$u_t+2xu_x=0$ 得 $t=\tfrac12\ln|2x|+k$，别漏 $\tfrac12$、别丢绝对值。$x<0$ 时 $\ln|2x|$ 与 $\ln(2x)$ 只差常数、可并进 $f$，但写 $\ln(2x)$ 不严谨。
5. **坐标法链式展错**：$\alpha_x=a,\alpha_y=b,\beta_x=b,\beta_y=-a$。最常见的错是 $u_y=bu_\alpha-au_\beta$ 记反，导致 $u_\alpha$ 前系数变成 $a^2-b^2$、看着「也消掉了」——数值碰巧对、逻辑全错。
6. **用初值定 $f$ 时没看定义域**：习题 5 在 $x=0$ 上只能定出 $s\le 0$ 那一段的 $f$，所以唯一性只在 $x^2\le y^2$ 成立。这是「依赖区域」概念的最早雏形，第 2 章会正式讲（第 2.5 节）。
7. **含 $u$ 项直接积分**：$u_\alpha+\tfrac12u=\tfrac12e^\alpha$ 不能当 $u_\alpha=\cdots$ 积，必须用积分因子 $e^{\alpha/2}$，否则丢掉因子。
8. **先不化标准形就读 $c$**：$2u_t-u_x=0$ 的 $c$ 是 $-\tfrac12$，不是 $2$；$2u_t+3u_x=0$ 的 $c$ 是 $\tfrac32$，不是 $3$。

#### 本章练习（讲义原题，按难度递进）

| 题号 | 原题 | 要点 | 本笔记位置 |
| --- | --- | --- | --- |
| 习题 1 | 判断 $u_x+xu_y$、$u_x+uu_y$ 线性与否（Page 5） | 系数是否含 $u$ | 例题 1.1 |
| 习题 2 | $u_t-u_{xx}+1=0$、$u_t-u_{xxt}+uu_x=0$ 的阶与类型（Page 5） | 阶只看最高偏导 | 例题 1.2 |
| 习题 3 | $2u_t+3u_x=0$，$u(x,0)=\sin x$（Page 5） | 先化标准形 | 例题 1.4 |
| 习题 4 | $(1+x^2)u_x+u_y=0$（Page 5–6） | 变系数特征线 | 例题 1.6 |
| 习题 5 | $yu_x+xu_y=0$，$u(0,y)=e^{-y^2}$（Page 6） | 初值只定部分区域 | 例题 1.7 |
| 习题 6 | $(1+t)u_t+xu_x=0$，$u(x,0)=x^5$（Page 6–7） | 沿特征线不变 | 例题 1.8 |
| 习题 7 | $au_x+bu_y=f(x,y)$（Page 7） | 积分前先换元 | 第 1.4.2 节 |
| 习题 8 | $au_x+bu_y+cu=0$（Page 7） | 一阶线性 ODE | 第 1.4.2 节 |
| 习题 9 | $u_x+u_y+u=e^{x+y}$，$u(x,0)=0$（Page 8–9） | 积分因子 | 例题 1.9 |
| 习题 10 | $u_x+2u_y+(2x-y)u=2x^2+3xy-2y^2$（Page 10–11） | 坐标法 + 积分因子 | 例题 1.10 |

#### 例题 1.7（Page 6，习题 5）$yu_x+xu_y=0$ 与唯一性区域

**原题：** a. 解 $yu_x+xu_y=0$，满足 $u(0,y)=e^{-y^2}$；b. 解在 $xy$ 平面的哪个区域唯一确定？

**解 a：**
**① 方向。** $\nabla u\cdot(y,x)=0$，方向向量 $(y,x)$。

**② 特征 ODE。**

$$
\frac{dy}{dx}=\frac{x}{y}\ \Longrightarrow\ y\,dy=x\,dx
$$

**③ 积分。**

$$
\frac{y^2}{2}=\frac{x^2}{2}+C\ \Longrightarrow\ y^2-x^2=2C
$$

记 $s=x^2-y^2$（符号反过来，等价），通解

$$
u=f(x^2-y^2)
$$

**④ 代初值。** 在 $x=0$ 上：

$$
u(0,y)=f(-y^2)=e^{-y^2}
$$

令 $s=-y^2\le 0$，得 $f(s)=e^{s}$（**只对 $s\le 0$ 有定义**——这一步是本题的坑）。

**⑤ 写答案。** 对能追溯到 $x=0$ 的区域（即 $s\le 0$）：

$$
\boxed{\,u(x,y)=e^{x^2-y^2}\ \ (x^2\le y^2)\,}
$$

**验算：**

$$
u_x=2x\,e^{x^2-y^2},\qquad u_y=-2y\,e^{x^2-y^2}
$$

$$
y\,u_x+x\,u_y=2xy\,e^{x^2-y^2}-2xy\,e^{x^2-y^2}=0\ \checkmark
$$

**解 b：** 特征线 $x^2-y^2=s$ 要与初值线 $x=0$ 相交，必须 $s=-y^2\le 0$，即

$$
\boxed{\,x^2\le y^2\,}
$$

物理直觉：初值只沿着「能追到 $x=0$」的特征线往外传。锥外 $x^2>y^2$ 的特征线永远碰不到 $x=0$，那里的解不受初值约束——这就是第 2 章「依赖区域 / 影响区域」的前身。

#### 例题 1.8（Page 6–7，习题 6）$(1+t)u_t+xu_x=0$，$u(x,0)=x^5$

**原题：** 用特征线法解 $(1+t)u_t+xu_x=0$，$x\in\mathbb{R}$，$t>0$，$u(x,0)=x^5$。

**解：**
**① 特征 ODE。** 方向向量 $(1+t,x)$，按 $dx/dt=x/(1+t)$ 写：

$$
\frac{dx}{dt}=\frac{x}{1+t}\ \Longrightarrow\ \frac{dx}{x}=\frac{dt}{1+t}
$$

**② 积分。**

$$
\ln|x|=\ln(1+t)+C\ \Longrightarrow\ x=C(1+t)
$$

**③ 沿特征线 $u$ 为常数。** 参数 $C$ 标记一条特征线，$u$ 在整条线上等于初值：

$$
u(x,t)=u(C,0)=\varphi(C)=\varphi\!\left(\frac{x}{1+t}\right)
$$

**④ 代初值。** $\varphi(x)=x^5$：

$$
\boxed{\,u(x,t)=\left(\frac{x}{1+t}\right)^5\,}
$$

**验算：** 记 $s=x/(1+t)$，则 $s_t=-x/(1+t)^2=-s/(1+t)$，$s_x=1/(1+t)$：

$$
(1+t)u_t+xu_x=(1+t)\varphi'(s)\left(-\frac{s}{1+t}\right)+x\varphi'(s)\frac{1}{1+t}
=-s\varphi'(s)+\frac{x}{1+t}\varphi'(s)=0\ \checkmark
$$

> **讲义跳步（已补）**：从 $x=C(1+t)$ 到 $u=\varphi(x/(1+t))$ 用到了「沿特征线 $u$ 不变」这一核心结论，讲义直接用了，没写这一步——但它正是特征线法的全部内容。

#### 例题 1.9（Page 8–9，习题 9）$u_x+u_y+u=e^{x+y}$，$u(x,0)=0$

**原题：** 解 $u_x+u_y+u=e^{x+y}$，$u(x,0)=0$。

**解：**
**① 换坐标。** $\alpha=x+y$，$\beta=x-y$，则

$$
u_x=u_\alpha+u_\beta,\qquad u_y=u_\alpha-u_\beta
$$

**② 代入。**

$$
2u_\alpha+u=e^{\alpha}
\ \Longrightarrow\ u_\alpha+\frac{1}{2}u=\frac{1}{2}e^{\alpha}
$$

**③ 积分因子。** 标准形 $u'+\tfrac12u=\tfrac12e^\alpha$ 的积分因子是 $e^{\alpha/2}$：

$$
\left(e^{\alpha/2}u\right)'_\alpha=e^{\alpha/2}\cdot\frac{1}{2}e^{\alpha}=\frac{1}{2}e^{3\alpha/2}
$$

**④ 积分。**

$$
e^{\alpha/2}u=\frac{1}{3}e^{3\alpha/2}+f(\beta)
\ \Longrightarrow\ u=\frac{1}{3}e^{\alpha}+f(\beta)e^{-\alpha/2}
$$

回代：

$$
u(x,y)=\frac{1}{3}e^{x+y}+f(x-y)\,e^{-(x+y)/2}
$$

**⑤ 用初值定 $f$。** 令 $y=0$（此时 $\alpha=\beta=x$）：

$$
0=\frac{1}{3}e^{x}+f(x)\,e^{-x/2}\ \Longrightarrow\ f(x)=-\frac{1}{3}e^{3x/2}
$$

**⑥ 拼回。**

$$
u=\frac{1}{3}e^{x+y}-\frac{1}{3}e^{-(x+y)/2}\cdot e^{3(x-y)/2}
$$

指数合并：$-\dfrac{x+y}{2}+\dfrac{3(x-y)}{2}=\dfrac{-x-y+3x-3y}{2}=\dfrac{2x-4y}{2}=x-2y$，所以

$$
\boxed{\,u(x,y)=\frac{1}{3}e^{x+y}-\frac{1}{3}e^{x-2y}\,}
$$

**验算（三项都要对）：**

$$
u_x=\frac{1}{3}e^{x+y}-\frac{1}{3}e^{x-2y},\qquad
u_y=\frac{1}{3}e^{x+y}+\frac{2}{3}e^{x-2y},\qquad
u=\frac{1}{3}e^{x+y}-\frac{1}{3}e^{x-2y}
$$

$e^{x+y}$ 的系数：$\tfrac13+\tfrac13+\tfrac13=1$ ✓；$e^{x-2y}$ 的系数：$-\tfrac13+\tfrac23-\tfrac13=0$ ✓，故和为 $e^{x+y}$ ✓。初值 $u(x,0)=\tfrac13e^x-\tfrac13e^x=0$ ✓。

#### 例题 1.10（Page 10–11，习题 10）坐标法的完整长题

**原题：** 用坐标法解

$$
u_x+2u_y+(2x-y)u=2x^2+3xy-2y^2
$$

**解：**
**① 选坐标。** 由 $u_x+2u_y$ 的系数 $(1,2)$ 取

$$
\alpha=x+2y,\qquad \beta=2x-y
$$

检验正交：$\nabla\alpha=(1,2)$，$\nabla\beta=(2,-1)$，点积 $2-2=0$ ✓。

**② 链式展开。**

$$
u_x=u_\alpha+2u_\beta,\qquad u_y=2u_\alpha-u_\beta
$$

**③ 算左端。** $u_x+2u_y=(u_\alpha+2u_\beta)+2(2u_\alpha-u_\beta)=5u_\alpha$（交叉项正好抵消）。

**④ 右端因式分解。** 这一步是本题设计好的巧合：

$$
2x^2+3xy-2y^2=(x+2y)(2x-y)=\alpha\beta
$$

（验证：$(x+2y)(2x-y)=2x^2-xy+4xy-2y^2=2x^2+3xy-2y^2$ ✓）

**⑤ 方程化简。** 低阶项 $(2x-y)u=\beta u$，所以

$$
5u_\alpha+\beta u=\alpha\beta
\ \Longrightarrow\ u_\alpha+\frac{\beta}{5}u=\frac{\alpha\beta}{5}
$$

这里 $\beta$ 当常数（它与 $\alpha$ 独立）。

**⑥ 积分因子。** 因子 $e^{\beta\alpha/5}$：

$$
\left(e^{\beta\alpha/5}u\right)'_\alpha=\frac{\alpha\beta}{5}e^{\beta\alpha/5}
$$

**⑦ 积分（讲义跳步，这里补全换元）。** 令 $s=\beta\alpha/5$，则 $\alpha=\dfrac{5s}{\beta}$，$d\alpha=\dfrac{5}{\beta}ds$：

$$
\int\frac{\alpha\beta}{5}e^{\beta\alpha/5}d\alpha
=\int s\,e^{s}\cdot\frac{5}{\beta}ds
=\frac{5}{\beta}(s-1)e^{s}
=\left(\alpha-\frac{5}{\beta}\right)e^{\beta\alpha/5}
$$

**⑧ 解出 $u$。**

$$
e^{\beta\alpha/5}u=\left(\alpha-\frac{5}{\beta}\right)e^{\beta\alpha/5}+f(\beta)
\ \Longrightarrow\ u=\alpha-\frac{5}{\beta}+f(\beta)e^{-\beta\alpha/5}
$$

回代：

$$
\boxed{\,u(x,y)=(x+2y)-\frac{5}{2x-y}+f(2x-y)\,e^{-(x+2y)(2x-y)/5}\,}
$$

**验算特解** $u_p=\alpha-\dfrac{5}{\beta}$。先算 $u_{p,\alpha}=1$，再代进化简后的方程 $u_\alpha+\dfrac{\beta}{5}u=\dfrac{\alpha\beta}{5}$：

$$
u_{p,\alpha}+\frac{\beta}{5}u_p=1+\frac{\beta}{5}\left(\alpha-\frac{5}{\beta}\right)=1+\frac{\alpha\beta}{5}-1=\frac{\alpha\beta}{5}\ \checkmark
$$

（第二个等号里的 $\dfrac{\beta}{5}\cdot\left(-\dfrac{5}{\beta}\right)=-1$，正好把 $1$ 抵掉。）

> **讲义笔误（已核）**：讲义最后一行把指数印成 $e^{-(2x-2)(2x-y)/5}$，按上文应为 $e^{-(x+2y)(2x-y)/5}$，判为 OCR 错误。

---

## 2. 第 2 章 弦振动与波动方程

### 2.1 物理假设（为什么能得到一维波动方程）

**它解决什么问题：** 真实的弦有粗细、抗弯曲、自重、还会非线性大变形；照实物写方程，你会得到一个根本解不出来的东西。**必须先把弦简化成「能解」的理想模型**，解出来之后再回头检查：这种简化够不够好？讲义的态度是：以下三条假设下得到的解「已足够好地描述物理现实」。类比：画城市地图时只画路和地标——不是城市只有路，是简化之后才有用。

**三条假设（Page 19，讲义印刷页 15）：**

1. **均匀、完全弹性、无抗弯刚度**（homogeneous string）。线密度 $\rho$ 处处相同、不随形变改变；弦对「弯曲」不提供任何抵抗力。
   → 关键推论：**张力处处沿曲线的切线方向**。如果弦有抗弯刚度，就得做力矩平衡，方程会升到四阶（梁方程 $u_{tt}+u_{xxxx}=0$，第 1.2 节那张表里有），本章就解不动了。
2. **预张力远大于重力**。重力把弦往下拽的那一点点，相对张力可以忽略。
   → 关键推论：方程里**不出现 $-g$ 的重力项**。
3. **微小横向振动**。每个质点只在竖直方向动，不在水平方向动；偏转量 $u$ 和斜率 $u_x$ 的绝对值始终很小。
   → 关键推论：$\sin\theta\approx\tan\theta\approx\theta$、$\cos\theta\approx 1$。这一条是三条里「干活最多」的：它同时给出「微元质量可用未变形长度 $\rho\Delta x$ 代替」和「水平方向没有加速度」。

**三条假设各自删掉会怎样（考试爱问）：**

| 删掉的假设 | 得到的方程 | 后果 |
| --- | --- | --- |
| 1（无抗弯刚度） | 变系数波方程，或梁方程 | 需要力矩平衡，阶数升高 |
| 2（张力远大于重力） | 波方程 + 重力项 $-g$ | 出现非齐次项，解多一个特解 |
| 3（微小振动） | 非线性波方程 | 叠加原理失效，会出现激波/波形畸变 |

### 2.2 从受力推导 $u_{tt}=c^2u_{xx}$

**它解决什么问题：** 把「弦怎么动」这件事，翻译成一个偏微分方程。这一步是整门课第一次完整的「物理 → 数学」翻译，后面的膜振动、热传导都是照着这个模板做。类比：查账——总账对不上时，把一大笔拆成每一笔小账逐条核，误差自然现形。

#### 2.2.1 取微元、列两个方向

取弦上一小段弧 $\overset{\frown}{PQ}$，其**水平投影**长度为 $\Delta x$。$P$、$Q$ 两端的张力分别为 $T_1$、$T_2$，与水平方向夹角分别为 $\alpha$、$\beta$（$T_1$ 指向左上、$T_2$ 指向右上）。

**水平方向：** 质点只做竖直运动，**没有水平加速度**，所以水平方向上合力为零：

$$
T_1\cos\alpha=T_2\cos\beta=T=\text{常数}\qquad(2.1)
$$

（这一步信息量很大：它说明整根弦上张力的**水平分量处处相同**。所以以下所有地方都只有一个 $T$。）

**竖直方向：** 两端的竖直分量是 $-T_1\sin\alpha$（$P$ 端朝下，带负号）和 $T_2\sin\beta$（$Q$ 端朝上）；由牛顿第二定律，合力 = 质量 × 加速度（加速度取微元内某点的值）：

$$
T_2\sin\beta-T_1\sin\alpha=\rho\,\Delta x\,\frac{\partial^2 u}{\partial t^2}\qquad(2.2)
$$

（质量写成 $\rho\Delta x$ 而不是弧长——这就是假设 3 在起作用。）

#### 2.2.2 化成正切，再化成斜率

用 (2.1) 把 (2.2) 的两边分别除以对应的「水平分量」$T_1\cos\alpha=T_2\cos\beta=T$：

$$
\frac{T_2\sin\beta}{T_2\cos\beta}-\frac{T_1\sin\alpha}{T_1\cos\alpha}
=\tan\beta-\tan\alpha=\frac{\rho\,\Delta x}{T}\frac{\partial^2 u}{\partial t^2}\qquad(2.2')
$$

> **讲义跳步（已补）**：讲义只说「divide by $T$」。严格讲，是假设 3 的 $\cos\alpha\approx\cos\beta\approx 1$ 保证了 $T_1\approx T_2\approx T$，分母才能统一写成一个常数 $T$。这一步是假设 3 真正干活的地方之一。

再把 $\tan$ 换成斜率：$u$ 同时依赖 $x$ 和 $t$，所以**必须写偏导**：

$$
\tan\alpha=\left.\frac{\partial u}{\partial x}\right|_{x},\qquad
\tan\beta=\left.\frac{\partial u}{\partial x}\right|_{x+\Delta x}
$$

代入 (2.2')，两边同除 $\Delta x$：

$$
\frac{1}{\Delta x}\left(\left.\frac{\partial u}{\partial x}\right|_{x+\Delta x}-\left.\frac{\partial u}{\partial x}\right|_{x}\right)
=\frac{\rho}{T}\frac{\partial^2 u}{\partial t^2}
$$

令 $\Delta x\to 0$，左边正是 $u_x$ 对 $x$ 的导数定义，即 $u_{xx}$：

$$
\boxed{\,u_{tt}=c^2u_{xx},\qquad c^2=\frac{T}{\rho}\,}
$$

这就是**一维波动方程**（one-dimensional wave equation）。

> **讲义跳步（已补）**：$\lim_{\Delta x\to0}\frac{1}{\Delta x}[u_x(x+\Delta x)-u_x(x)]=u_{xx}$ 这一步是导数定义，讲义直接给了结果。考场上要能自己写出「取极限就是二阶偏导」这句话。

#### 2.2.3 五个步骤备忘（闭眼也要能走）

1. 取微元，记水平投影 $\Delta x$，两端张力 $T_1,T_2$，夹角 $\alpha,\beta$；
2. 水平无加速度 → 水平分量守恒 → 得 (2.1)，统一成一个 $T$；
3. 竖直列牛顿第二定律，质量 $=\rho\Delta x$；
4. 除以 $T$，正弦之比化成正切之差，$\tan$ 换成 $u_x$；
5. 除以 $\Delta x$、取极限 → $u_{tt}=c^2u_{xx}$。

#### 2.2.4 为什么写成 $c^2$ 而不是 $c$

讲义特意强调这一点：写成 $c^2=T/\rho$ 是为了**一眼看出这个系数是正的**。而「正」直接决定方程属于哪一类：正 → 双曲型，特征线 $x\pm ct$ 是实的，才有后面的行波解；若系数为负，方程就变成椭圆型（Laplace 型），解的性质完全不同（第 2.6 节会给判别式 $B^2-4AC>0$ 的严格说法）。

**物理含义：$c=\sqrt{T/\rho}$ 是波速。** 弦绷得越紧（$T\uparrow$）传得越快；弦越粗越重（$\rho\uparrow$）传得越慢。吉他调音拧的就是 $T$。

方程的性质：**齐次**（右端为 0）、**二阶线性**、只有一个空间变量 → 称为「一维」。

### 2.3 D'Alembert 解（行波分解）

**它解决什么问题：** $u_{tt}=c^2u_{xx}$ 是二阶方程，直接积两个变元的偏导很难受。但常系数算子可以**像多项式一样因式分解**——把它拆成「两个一阶算子的乘积」，每个一阶算子只沿一个方向求导，于是分别积分就完事。类比：一句话要通知两边的人，你把它拆成两半，一半往东传、一半往西传，各自传各自的，最后合起来就是全部信息。

#### 2.3.1 算子分解

常系数微分算子可交换（因为 $u_{xt}=u_{tx}$，默认 $u$ 二阶连续可微），所以

$$
u_{tt}-c^2u_{xx}
=\left(\frac{\partial}{\partial t}-c\frac{\partial}{\partial x}\right)\left(\frac{\partial}{\partial t}+c\frac{\partial}{\partial x}\right)u=0
$$

**验证展开**（自己动手一遍，别只看）：

$$
\left(\partial_t-c\partial_x\right)\left(\partial_t+c\partial_x\right)
=\partial_t^2+c\partial_t\partial_x-c\partial_x\partial_t-c^2\partial_x^2
=\partial_t^2-c^2\partial_x^2\ \checkmark
$$

> **讲义排版瑕疵（已核）**：讲义这一页混入过一行含符号 $v$ 的展开式（$\cdots-c^2\partial v/\partial t-c\partial v/\partial x$），属板书残迹。按标准展开就是上面的四步，结论不受影响。

#### 2.3.2 换到特征坐标

引入**特征变量**（characteristic variables）：

$$
\alpha=x+ct,\qquad \beta=x-ct
$$

链式法则（$\alpha_x=1,\alpha_t=c;\ \beta_x=1,\beta_t=-c$）：

$$
\frac{\partial}{\partial x}=\partial_\alpha+\partial_\beta,\qquad
\frac{\partial}{\partial t}=c\,\partial_\alpha-c\,\partial_\beta
$$

于是两个一阶因子变成「纯」方向导数：

$$
\partial_t-c\partial_x=(c\partial_\alpha-c\partial_\beta)-c(\partial_\alpha+\partial_\beta)=-2c\,\partial_\beta
$$

$$
\partial_t+c\partial_x=(c\partial_\alpha-c\partial_\beta)+c(\partial_\alpha+\partial_\beta)=2c\,\partial_\alpha
$$

代回分解式：

$$
(\partial_t-c\partial_x)(\partial_t+c\partial_x)u=(-2c\partial_\beta)(2c\partial_\alpha)u=-4c^2\,u_{\alpha\beta}=0
\ \Longrightarrow\ u_{\alpha\beta}=0
$$

#### 2.3.3 积分两次

$u_{\alpha\beta}=0$ 意味着 $u_\alpha$ 与 $\beta$ 无关，记 $u_\alpha=F(\alpha)$；再对 $\alpha$ 积一次：

$$
u(\alpha,\beta)=\int F(\alpha)\,d\alpha+g(\beta)=f(\alpha)+g(\beta)
$$

换回 $x,t$：

$$
\boxed{\,u(x,t)=f(x+ct)+g(x-ct)\,}
$$

**这就是通解（general solution）。** $f,g$ 是**任意**二阶可微函数——这句话是重点：不是「待定常数」，而是「任意函数」，具体形式由初值定。

**物理解读：** $f(x+ct)$ 是向左（$-x$ 方向）以速度 $c$ 平移的波，$g(x-ct)$ 是向右（$+x$ 方向）以速度 $c$ 平移的波。**形状随意，速度固定**——这就是「行波」（traveling wave）。

#### 2.3.4 六个步骤

1. 把二阶算子写成两个一阶算子的乘积（**只对常系数成立**）；
2. 取特征变量 $\alpha=x+ct$、$\beta=x-ct$；
3. 用链式法则算 $\partial_x,\partial_t$ 在新坐标下的表达（系数别丢）；
4. 组合出 $\partial_t\pm c\partial_x=\mp 2c\,\partial_{\beta/\alpha}$；
5. 乘起来得 $-4c^2u_{\alpha\beta}=0$，即 $u_{\alpha\beta}=0$；
6. 积分两次 → $u=f(\alpha)+g(\beta)$。

> **讲义跳步（已补）**：$-4c^2u_{\alpha\beta}=0$ 这类结果是「代进去算」直接给的，中间要自己乘开（例题 2.1 有完整展开）。

### 2.4 初值问题与具体解

**它解决什么问题：** 通解里有**两个任意函数**，这对物理问题没用——弦的初始形状和初始速度是给定的，必须由它们把 $f,g$ 钉死。类比：录像带只给你第一帧（初始位移）和第一帧的变化趋势（初始速度），整段影片就该唯一确定。

#### 2.4.1 无界弦的初值问题

$$
u_{tt}=c^2u_{xx},\qquad u(x,0)=\varphi(x)\ (\text{初始位移}),\qquad u_t(x,0)=\psi(x)\ (\text{初始速度})
$$

定义域：$-\infty<x<+\infty$（**无界弦**；有界弦必须加边界条件，第 3 章才处理）。

#### 2.4.2 推导 D'Alembert 公式（六步）

**① 写通解。**

$$
u(x,t)=f(x+ct)+g(x-ct)
$$

**② 代 $t=0$。**

$$
f(x)+g(x)=\varphi(x)\qquad(1)
$$

**③ 对 $t$ 求偏导，再代 $t=0$。** 注意 $(x-ct)$ 对 $t$ 求导会出 $-c$：

$$
u_t(x,t)=c\,f'(x+ct)-c\,g'(x-ct)
\ \Longrightarrow\ c f'(x)-c g'(x)=\psi(x)\qquad(2)
$$

即 $f'(x)-g'(x)=\dfrac{\psi(x)}{c}$。

**④ 对 (1) 求导。**

$$
f'(x)+g'(x)=\varphi'(x)\qquad(3)
$$

**⑤ 联立 (2)(3)。**

$$
(3)+(2):\quad 2f'(x)=\varphi'(x)+\frac{\psi(x)}{c}\ \Longrightarrow\ f'(x)=\frac{1}{2}\left(\varphi'(x)+\frac{\psi(x)}{c}\right)
$$

$$
(3)-(2):\quad 2g'(x)=\varphi'(x)-\frac{\psi(x)}{c}\ \Longrightarrow\ g'(x)=\frac{1}{2}\left(\varphi'(x)-\frac{\psi(x)}{c}\right)
$$

**⑥ 从 $0$ 积到 $s$。** 讲义把 $\int_0^s\psi(\sigma)d\sigma$ 简写成 $\int_0^s\psi$：

$$
f(s)=\frac{1}{2}\varphi(s)+\frac{1}{2c}\int_0^s\psi(\sigma)\,d\sigma+A
$$

$$
g(s)=\frac{1}{2}\varphi(s)-\frac{1}{2c}\int_0^s\psi(\sigma)\,d\sigma+B
$$

代回 $u=f(x+ct)+g(x-ct)$：

$$
u=\frac{1}{2}\big[\varphi(x+ct)+\varphi(x-ct)\big]
+\frac{1}{2c}\left[\int_0^{x+ct}\psi-\int_0^{x-ct}\psi\right]+A+B
$$

**常数处理：** 令 $t=0$ 得 $u(x,0)=\varphi(x)+A+B$，要与 $\varphi(x)$ 相等，必须 $A+B=0$。

**区间合并**（讲义跳步，这里写全）：

$$
\int_0^{x+ct}\psi-\int_0^{x-ct}\psi=\int_0^{x+ct}\psi+\int_{x-ct}^{0}\psi=\int_{x-ct}^{x+ct}\psi
$$

（因为 $\int_0^{x-ct}\psi=-\int_{x-ct}^{0}\psi$。）于是得到**D'Alembert 公式（必背）**：

$$
\boxed{\;u(x,t)=\frac{1}{2}\big[\varphi(x+ct)+\varphi(x-ct)\big]+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(s)\,ds\;}
$$

#### 2.4.3 公式怎么读（记住这两句，比死背可靠）

- **第一项（位移项）**：初始形状被**一分为二**，各以速度 $c$ 向左右跑，各带**一半振幅**——这就是前面那个 $\frac12$ 的来源。
- **第二项（速度项）**：把区间 $[x-ct,\ x+ct]$ 内**所有**初速度的贡献累积起来，再除以 $2c$——那个 $\frac{1}{2c}$ 来自推导中对 (2) 除以 $c$。

> **最容易写反的地方**：积分区间是 $\int_{x-ct}^{x+ct}$（**下小上大**），不是 $\int_{x+ct}^{x-ct}$。记法：$t$ 增大时区间变宽，宽出来的部分是 $(x+ct)-(x-ct)=2ct\ge 0$。

#### 例题 2.1（Page 22，讲义页 18）一般二阶方程化行波：$u_{xx}-3u_{xt}-4u_{tt}=0$

**原题：** 解 $u_{xx}-3u_{xt}-4u_{tt}=0$，初值 $u(x,0)=x^2$，$u_t(x,0)=e^x$。

**解：**
**① 分解算子。** 把 $\partial_x,\partial_t$ 当字母，找 $(a\partial_x+b\partial_t)(c\partial_x+d\partial_t)=a c\partial_x^2+(ad+bc)\partial_x\partial_t+bd\partial_t^2$ 等于系数 $(1,-3,-4)$。取

$$
(\partial_x+\partial_t)(\partial_x-4\partial_t)u=0
$$

**展开验算：**

$$
\partial_x^2-4\partial_x\partial_t+\partial_t\partial_x-4\partial_t^2
=\partial_x^2-3\partial_x\partial_t-4\partial_t^2\ \checkmark
$$

（交叉项 $-4+1=-3$ ✓，前系数 $1$、后系数 $-4$ ✓。）

**② 选特征变量。** 要让两个因子分别变成单方向导数。取

$$
\alpha=t-x,\qquad \beta=t+4x
$$

（为什么是这两个：$\alpha$ 要与 $\partial_x+\partial_t$ 的方向对齐——沿 $t-x=$ 常数，$\partial_x+\partial_t$ 作用为零；$\beta$ 的系数 $4$ 来自 $-4$ 因子。）

**③ 链式展开。**

$$
\alpha_x=-1,\quad \alpha_t=1,\qquad \beta_x=4,\quad \beta_t=1
$$

$$
\partial_x=-\partial_\alpha+4\partial_\beta,\qquad \partial_t=\partial_\alpha+\partial_\beta
$$

**④ 组合两个因子。**

$$
\partial_x+\partial_t=(-\partial_\alpha+4\partial_\beta)+(\partial_\alpha+\partial_\beta)=5\partial_\beta
$$

$$
\partial_x-4\partial_t=(-\partial_\alpha+4\partial_\beta)-4(\partial_\alpha+\partial_\beta)=-5\partial_\alpha
$$

$$
(\partial_x+\partial_t)(\partial_x-4\partial_t)u=5\partial_\beta(-5\partial_\alpha u)=-25\,u_{\alpha\beta}=0
$$

即 $u_{\alpha\beta}=0$。**讲义里那个 $-25$ 就是这么来的**（$5\times(-5)$）。

**⑤ 积分两次。**

$$
u(\alpha,\beta)=f(\alpha)+g(\beta)\ \Longrightarrow\ u(x,t)=f(t-x)+g(t+4x)
$$

等价写法 $u=f(x-t)+g(4x+t)$ 也对（$f$ 任意，负号可吸收）。**但换写法后，代初值时的链式系数要跟着变。**

**⑥ 代初值。** 以下用讲义写法 $u(x,t)=f(x-t)+g(4x+t)$：

$$
u(x,0)=f(x)+g(4x)=x^2\qquad(\text{i})
$$

$$
u_t(x,t)=\frac{\partial}{\partial t}f(x-t)+\frac{\partial}{\partial t}g(4x+t)=-f'(x-t)+g'(4x+t)\cdot 1
$$

$$
u_t(x,0)=-f'(x)+g'(4x)=e^x\qquad(\text{ii})
$$

> 这里是本题最容易被绕晕的一点：$g(4x+t)$ 对 $t$ 求导**只出系数 1**（$t$ 的系数是 1），对 $x$ 求导才出系数 4。两个方程一个带 4、一个不带，原因就在这。

对 (i) 关于 $x$ 求导（$g(4x)$ 出 4）：

$$
f'(x)+4g'(4x)=2x\qquad(\text{iii})
$$

联立 (ii)(iii)：

$$
\begin{cases}
f'(x)+4g'(4x)=2x\\
-f'(x)+g'(4x)=e^x
\end{cases}
$$

两式相加：$5g'(4x)=2x+e^x$，即 $g'(4x)=\dfrac{2}{5}x+\dfrac{1}{5}e^x$。

回代 (iii)：

$$
f'(x)=2x-4\left(\frac{2}{5}x+\frac{1}{5}e^x\right)=\frac{2}{5}x-\frac{4}{5}e^x
$$

**⑦ 积分（$g$ 要换元！）。**

$$
f(x)=\int\left(\frac{2}{5}x-\frac{4}{5}e^x\right)dx=\frac{1}{5}x^2-\frac{4}{5}e^x+C_1
$$

$g$ 的自变量是 $4x$，**必须先令 $y=4x$，则 $x=y/4$**：

$$
g'(y)=\frac{2}{5}\cdot\frac{y}{4}+\frac{1}{5}e^{y/4}=\frac{y}{10}+\frac{1}{5}e^{y/4}
$$

$$
g(y)=\int\left(\frac{y}{10}+\frac{1}{5}e^{y/4}\right)dy=\frac{y^2}{20}+\frac{1}{5}\cdot 4e^{y/4}+C_2=\frac{y^2}{20}+\frac{4}{5}e^{y/4}+C_2
$$

（$\int e^{y/4}dy=4e^{y/4}$，这个 4 最容易漏。）

**⑧ 拼回。**

$$
u=\left[\frac{1}{5}(x-t)^2-\frac{4}{5}e^{x-t}+C_1\right]+\left[\frac{(4x+t)^2}{20}+\frac{4}{5}e^{(4x+t)/4}+C_2\right]
$$

展开二次项：

$$
\frac{1}{5}(x^2-2xt+t^2)=\frac{1}{5}x^2-\frac{2}{5}xt+\frac{1}{5}t^2
$$

$$
\frac{(4x+t)^2}{20}=\frac{16x^2+8xt+t^2}{20}=\frac{4}{5}x^2+\frac{2}{5}xt+\frac{1}{20}t^2
$$

逐项合并：

- $x^2$：$\frac15+\frac45=1$ ✓
- $xt$：$-\frac25+\frac25=0$ ✓（正好抵消）
- $t^2$：$\frac15+\frac1{20}=\frac{5}{20}=\frac14$ ✓

指数项合并：$-\frac45e^{x-t}+\frac45e^{x+t/4}$。常数 $C_1+C_2$ 由 $u(x,0)=x^2$ 定：$u(x,0)=x^2+0+0+C_1+C_2$，故 $C_1+C_2=0$。

**答案：**

$$
\boxed{\,u(x,t)=\frac{4}{5}\left(e^{x+t/4}-e^{x-t}\right)+x^2+\frac{t^2}{4}\,}
$$

**回代核对（三关全过）：**

① $t=0$：$u(x,0)=\frac45(e^x-e^x)+x^2=x^2$ ✓

② $u_t=\frac45\left(\frac14e^{x+t/4}+e^{x-t}\right)+\frac{t}{2}$，$t=0$ 时 $=\frac45\cdot\frac54e^x=e^x$ ✓

③ 代回方程：记 $A=e^{x+t/4}$、$B=e^{x-t}$，则

$$
u_{xx}=\frac45(A-B)+2,\qquad
u_{xt}=\frac45\left(\frac{A}{4}+B\right),\qquad
u_{tt}=\frac45\left(\frac{A}{16}-B\right)+\frac12
$$

$$
u_{xx}-3u_{xt}-4u_{tt}:\quad
A\ \text{的系数}\ \frac45\left(1-\frac34-\frac{4}{16}\right)=0,\qquad
B\ \text{的系数}\ \frac45\left(-1-3+4\right)=0
$$

$$
\text{常数项}\ 2-4\cdot\frac12=0\ \checkmark
$$

完全满足。

#### 例题 2.2（Page 24，讲义页 20）纯初速度：$\varphi=0$，$\psi=\cos x$

**原题：** 解波方程，初始位移为零，初始速度 $\psi(x)=\cos x$。

**解：**
**① 公式只剩速度项。** $\varphi=0$，所以

$$
u(x,t)=\frac{1}{2c}\int_{x-ct}^{x+ct}\cos s\,ds
$$

**② 积分。**

$$
\int\cos s\,ds=\sin s
\ \Longrightarrow\ u=\frac{1}{2c}\big[\sin(x+ct)-\sin(x-ct)\big]
$$

**③ 和差化积。** 用 $\sin(a\pm b)=\sin a\cos b\pm\cos a\sin b$：

$$
\sin(x+ct)=\sin x\cos(ct)+\cos x\sin(ct)
$$

$$
\sin(x-ct)=\sin x\cos(ct)-\cos x\sin(ct)
$$

相减：

$$
\sin(x+ct)-\sin(x-ct)=2\cos x\sin(ct)
$$

**答案：**

$$
\boxed{\,u(x,t)=\frac{1}{c}\cos x\,\sin(ct)\,}
$$

**核对：**

- $u(x,0)=\frac1c\cos x\cdot\sin 0=0=\varphi$ ✓
- $u_t=\frac1c\cos x\cdot c\cos(ct)=\cos x\cos(ct)$，$t=0$ 时 $=\cos x=\psi$ ✓
- $u_{tt}=-c\cos x\sin(ct)$，$u_{xx}=-\frac1c\cos x\sin(ct)$，$c^2u_{xx}=-c\cos x\sin(ct)=u_{tt}$ ✓

**物理读法：** 形状 $\cos x$ 原地不动、整体按 $\sin(ct)$ 上下振动——这是**驻波**的雏形（有界弦的分离变量会正式给出驻波）。纯初位移与纯初速度表现完全不同：前者立刻分裂成两个行波跑开，后者先原地「长起来」。

#### 例题 2.3（Page 25，讲义页 21）三角帽初始位移，$t=\dfrac{1}{2c}$ 的波形

**原题：** 无界弦 $u_{tt}=c^2u_{xx}$，初始位移

$$
\varphi(x)=
\begin{cases}
1-|x|, & |x|<1,\\
0, & |x|>1,
\end{cases}
$$

初始速度为零。求 $t=0$ 与 $t=\dfrac{1}{2c}$ 两时刻的波形。

**解：**
**① 公式。** $\psi=0$，积分项消失：

$$
u(x,t)=\frac{1}{2}\big[\varphi(x+ct)+\varphi(x-ct)\big]
$$

> **讲义笔误（已核）**：讲义此处把积分上限印成 $\int_x^{x+ct}$，正确应为 $\int_{x-ct}^{x+ct}$。本题 $\psi=0$ 不影响结果，但抄公式时会误导。

**② $t=0$：**

$$
u(x,0)=\frac{1}{2}[\varphi(x)+\varphi(x)]=\varphi(x)
$$

恢复初始三角帽形状。

**③ $t=\dfrac{1}{2c}$：** 此时 $ct=\frac12$，

$$
u\left(x,\tfrac{1}{2c}\right)=\frac{1}{2}\left[\varphi\left(x+\tfrac12\right)+\varphi\left(x-\tfrac12\right)\right]
$$

**④ 逐段讨论。** 关键是判断 $x\pm\frac12$ 是否落在 $\varphi$ 的非零区间 $(-1,1)$ 内。分段点是 $x=\pm\frac12$、$x=\pm\frac32$：

| 区间 | $\varphi\left(x+\frac12\right)$ | $\varphi\left(x-\frac12\right)$ | $u$ |
| --- | --- | --- | --- |
| $x\le-\frac32$ | $0$（$x+\frac12\le-1$） | $0$ | $0$ |
| $-\frac32\le x\le-\frac12$ | $x+\frac32$ | $0$（$x-\frac12\le-1$） | $\dfrac{x}{2}+\dfrac34$ |
| $-\frac12\le x\le\frac12$ | $\dfrac12-x$ | $\dfrac12+x$ | $\dfrac12$ |
| $\frac12\le x\le\frac32$ | $0$（$x+\frac12\ge1$） | $\dfrac32-x$ | $\dfrac34-\dfrac{x}{2}$ |
| $x\ge\frac32$ | $0$ | $0$（$x-\frac12\ge1$） | $0$ |

**表中两处关键的符号判断（讲义跳步，这里补全）：**

- 在 $-\frac32\le x\le-\frac12$ 段，$x+\frac12\le 0$，所以 $|x+\frac12|=-(x+\frac12)$，于是 $\varphi=1-|x+\frac12|=1+(x+\frac12)=x+\frac32$；
- 在 $-\frac12\le x\le\frac12$ 段，$x-\frac12\le 0$，所以 $|x-\frac12|=\frac12-x$，于是 $\varphi=1-(\frac12-x)=\frac12+x$。

**答案（$t=\frac{1}{2c}$）：**

$$
\boxed{
u\left(x,\tfrac{1}{2c}\right)=
\begin{cases}
0, & x\le-\frac32,\\[2pt]
\dfrac{x}{2}+\dfrac34, & -\frac32\le x\le-\frac12,\\[4pt]
\dfrac12, & -\frac12\le x\le\frac12,\\[4pt]
\dfrac34-\dfrac{x}{2}, & \frac12\le x\le\frac32,\\[4pt]
0, & x\ge\frac32.
\end{cases}}
$$

**图形：** 正中一段高 $\frac12$ 的平台（$|x|<\frac12$），两侧各接一段斜坡线性降到 0（到 $x=\pm\frac32$），整体像被压扁的梯形。

**三重核对：**

1. **连续性**：$x=-\frac32$ 处 $-\frac34+\frac34=0$ ✓；$x=-\frac12$ 处 $-\frac14+\frac34=\frac12$ ✓；$x=\frac12$ 处 $\frac34-\frac14=\frac12$ ✓；$x=\frac32$ 处 $\frac34-\frac34=0$ ✓。
2. **峰值**：$u(0)=\frac12$，正好是初始峰值 $\varphi(0)=1$ 的**一半**——符合公式里那个 $\frac12$（初值分裂成两条半幅行波）。
3. **面积守恒**：初始三角帽面积 $=\frac12\times 2\times 1=1$；此刻面积 $=$ 平台 $\frac12\times 1$ 加两个小三角 $2\times\left(\frac12\times 1\times\frac12\right)=\frac12$，合计 $1$ ✓。总面积不变，只是摊开了。

**物理读法：** 从 $t=0$ 到 $t=\frac{1}{2c}$，尖顶三角帽从正中「裂开」，左右两个半幅斜坡各自向两侧跑，中间留下平台。再往后（讲义 Page 26 继续做 $t=\frac1c$）平台展宽、斜坡外移，最终分裂成两个独立的三角波、彼此不再相干——这就是行波叠加的完整图景。

### 2.5 因果性与依赖区间

**它解决什么问题：** 波以有限速度 $c$ 传播，意味着「远处的扰动还没到，这里就绝不能有反应」。这条直觉必须从公式里读出来、写成定量结论，它决定了数值计算该取多大范围、物理上什么信号不该出现。类比：石头砸进水里，涟漪还没扩到的地方，水面就是静的——你不能指望那儿先起了浪。

#### 2.5.1 三个名词（从 D'Alembert 公式直接读出）

看公式：

$$
u(x,t)=\frac{1}{2}\big[\varphi(x+ct)+\varphi(x-ct)\big]+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(s)\,ds
$$

- **依赖区间（interval of dependence）**：$u(x,t)$ 只依赖初值在 $(x-ct,\ x+ct)$ 上的值——初始位移只通过 $x\pm ct$ 两点，初始速度只通过这一段积分。
- **依赖域（domain of dependence）**：在 $t=0$ 平面上以 $[x-ct,\ x+ct]$ 为底、顶点在 $(x,t)$ 的三角形。这是这个点「全部的历史」。
- **影响域（domain of influence）**：反过来看，初值支集 $[a,b]$ 上的扰动，只能影响两条特征线 $x+ct=a$ 与 $x-ct=b$ 之间的楔形区域。
- **因果原理（principle of causality）**：任何扰动传播速度都不超过 $c$。这就是相对论「光锥」的一维版本。

**为什么区间端点恰好是 $x\pm ct$：** 因为特征线就是 $x\mp ct=\text{const}$，而特征线正是「信号能走的全部路径」。走得最快的就是沿特征线，速度正好 $c$。

#### 例题 2.4（Page 34，习题 1）$u_{tt}=c^2u_{xx}$，$u(x,0)=e^x$，$u_t(x,0)=\sin x$

**原题：** 解 $u_{tt}=c^2u_{xx}$，$u(x,0)=e^x$、$u_t(x,0)=\sin x$。

**解：**
**① 套公式。** $\varphi(x)=e^x$，$\psi(x)=\sin x$：

$$
u(x,t)=\frac{1}{2}\left[e^{x+ct}+e^{x-ct}\right]+\frac{1}{2c}\int_{x-ct}^{x+ct}\sin s\,ds
$$

**② 化简第一项。** 提取公因子 $e^x$：

$$
\frac{1}{2}e^x\left(e^{ct}+e^{-ct}\right)=e^x\cosh(ct)
$$

（用 $\cosh z=\dfrac{e^z+e^{-z}}{2}$。）

**③ 算第二项。** $\int\sin s\,ds=-\cos s$：

$$
\frac{1}{2c}\left[-\cos s\right]_{x-ct}^{x+ct}
=\frac{1}{2c}\left[-\cos(x+ct)+\cos(x-ct)\right]
=-\frac{1}{2c}\left[\cos(x+ct)-\cos(x-ct)\right]
$$

**④ 和差化积。** 用 $\cos A-\cos B=-2\sin\dfrac{A+B}{2}\sin\dfrac{A-B}{2}$，取 $A=x+ct$、$B=x-ct$：

$$
\frac{A+B}{2}=x,\qquad \frac{A-B}{2}=ct
$$

$$
\cos(x+ct)-\cos(x-ct)=-2\sin x\,\sin(ct)
$$

代回：

$$
-\frac{1}{2c}\cdot\left(-2\sin x\sin(ct)\right)=\frac{1}{c}\sin x\sin(ct)
$$

**答案：**

$$
\boxed{\,u(x,t)=e^x\cosh(ct)+\frac{1}{c}\sin x\,\sin(ct)\,}
$$

**核对：**

$$
u(x,0)=e^x\cdot 1+0=e^x\ \checkmark
$$

$$
u_t=e^x\cdot c\sinh(ct)+\frac{1}{c}\sin x\cdot c\cos(ct),\qquad
u_t(x,0)=0+\sin x=\sin x\ \checkmark
$$

#### 例题 2.5（Page 34，习题 2）锤击钢琴弦：跳蚤要等多久

**原题：** 钢琴弦长 $l$、张力 $T$、线密度 $\rho$，中点处被直径为 $2a$ 的锤头击中；一只跳蚤停在离一端 $l/4$ 处（设 $a<l/4$，否则「跳蚤已死」）。问扰动传到跳蚤需要多久？

**解：**
**① 波速。**

$$
c=\sqrt{\frac{T}{\rho}}
$$

**② 定位扰动源。** 锤头宽度 $2a$、中心在 $l/2$，所以锤头覆盖区间

$$
\left[\frac{l}{2}-a,\ \frac{l}{2}+a\right]
$$

**③ 找扰动前沿。** 跳蚤在 $x=l/4$，位于锤头的**左边**。最先到达跳蚤的扰动，来自锤头覆盖区间的**左边缘** $x=\frac{l}{2}-a$（不是锤心 $l/2$！）。

**④ 算距离。**

$$
\Delta x=\left(\frac{l}{2}-a\right)-\frac{l}{4}=\frac{l}{4}-a
$$

由条件 $a<l/4$ 保证 $\Delta x>0$（否则锤头已经盖住跳蚤）。

**⑤ 算时间。**

$$
\boxed{\,t=\frac{\Delta x}{c}=\frac{l/4-a}{c}=\sqrt{\frac{\rho}{T}}\left(\frac{l}{4}-a\right)\,}
$$

**要点：** 不是从锤心 $l/2$ 算起的 $(l/4)/c$——**锤头有宽度，前沿先出发**。这题考的就是「扰动从哪一点开始算」。

#### 例题 2.6（Page 35–36，习题 8）锤击后的最大位移

**原题：** $\varphi(x)\equiv 0$，$\psi(x)=1\ (|x|<a)$、$\psi(x)=0\ (|x|\ge a)$。求 $\max_x u(x,t)$。

**解：**
**① 只剩速度项。**

$$
u(x,t)=\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(s)\,ds
$$

**② 把积分读成区间长度。** $\psi$ 在 $(-a,a)$ 内为 1、外面为 0，所以积分就是「区间 $(x-ct,x+ct)$ 与 $(-a,a)$ 的交集长度」：

$$
u(x,t)=\frac{1}{2c}\cdot\left|\,(x-ct,\ x+ct)\cap(-a,a)\,\right|
$$

**③ 情形 1：$ct<a$（扰动还在锤击区内）。** 移动区间长度 $2ct$，比锤击区宽度 $2a$ 短，所以交集长度至多 $2ct$，对一切 $x$ 有

$$
u(x,t)\le\frac{2ct}{2c}=t
$$

取 $x=0$：$(x-ct,x+ct)=(-ct,ct)\subset(-a,a)$（因为 $ct<a$），交集长度恰好 $2ct$：

$$
u(0,t)=\frac{2ct}{2c}=t
$$

所以此时 $\max_x u(x,t)=t$。

**④ 情形 2：$ct\ge a$（扰动已跑出锤击区）。** 交集长度至多 $2a$，所以

$$
u(x,t)\le\frac{2a}{2c}=\frac{a}{c}
$$

取 $x=0$：$(x-ct,x+ct)=(-ct,ct)\supset(-a,a)$，交集恰为 $(-a,a)$、长度 $2a$：

$$
u(0,t)=\frac{2a}{2c}=\frac{a}{c}
$$

**答案：**

$$
\boxed{\,\max_x u(x,t)=
\begin{cases}
t, & t<\dfrac{a}{c},\\[6pt]
\dfrac{a}{c}, & t\ge\dfrac{a}{c}.
\end{cases}\,}
$$

**物理读法：** $t<a/c$ 时扰动还没铺满锤击区宽度，最大位移随时间**线性上涨**到 $\frac ac$；之后被「区宽」卡住，**饱和**。

> **别混**：这里的 $a/c$ 是「最大位移饱和」的时刻，不是例题 2.5 里「扰动传到某点」的时间。后者是 $\frac{l/4-a}{c}$。

### 2.6 二阶 PDE 的分类（判别式 $B^2-AC$）

**它解决什么问题：** 拿到一个二阶方程，第一件事不是解，而是**认牌子**：它是振动型、扩散型，还是平衡型？牌子认错，定解条件和解法全错。类比：医院挂号分科室——内科的病挂到外科，检查做得再细也没用。

#### 2.6.1 一般形式与判别式

讲义把讨论限定在**二阶**、**常系数**、**线性**方程（Page 29）：

$$
A\,u_{xx}+B\,u_{xy}+C\,u_{yy}+D\,u_x+E\,u_y+F\,u=0
$$

（讲义原文用小写 $a,b,c,d,e,f$；本笔记改大写，避免与波速 $c$ 撞名。）其中 $A,B,C,D,E,F$ 都是常数。**分类只看二阶项的 $A,B,C$，低阶项完全不影响类型。**

**判别式（Page 29 原文）：**

$$
\Delta=B^2-4AC
\begin{cases}
>0 & \text{双曲型（hyperbolic）},\\
<0 & \text{椭圆型（elliptic）},\\
=0 & \text{抛物型（parabolic）}.
\end{cases}
$$

**步骤清单：**

1. 把方程整理成上面的标准形式；
2. 读出二阶项系数 $A,B,C$（**混合项先合并**，见例题 2.10）；
3. 算 $\Delta=B^2-4AC$；
4. 按符号定类型，再选对应的工具与定解条件。

#### 2.6.2 时间变量的配对约定（最容易错的地方）

一般形式里的两个下标可以换成 $(t,x)$。约定：**第一个自变量记作下标 1、第二个记作下标 2**，则

$$
A\,u_{11}+B\,u_{12}+C\,u_{22}+\cdots=0,\qquad \Delta=B^2-4AC
$$

于是：

- **波动方程** $u_{tt}-c^2u_{xx}=0$：按 $(t,x)$ 配对 → $A=1$（$u_{tt}$ 的系数）、$B=0$、$C=-c^2$（$u_{xx}$ 的系数）→ $\Delta=0-4\cdot1\cdot(-c^2)=4c^2>0$ → **双曲型** ✓
- **热方程** $u_t-ku_{xx}=0$：没有 $u_{tt}$，所以 $A=0$；$B=0$；$C=-k$ → $\Delta=0$ → **抛物型** ✓

> ⚠️ 热方程这里**千万别把 $u_{xx}$ 的系数当成 $A$**。若误取 $A=1$（$u_{xx}$ 的系数）、$C=0$，会算出 $\Delta=-4(1)(0)=0$——数值碰巧一样，逻辑全错；换个方程（如 $u_t=ku_{xx}+u_x$）就露馅。规则：**$u_{tt}$ 的系数才是 $A$。**

#### 2.6.3 常系数二阶方程的通解：沿直线波 $u=f(mx+y)$

**它解决什么问题：** 要求「所有解」，不能靠猜。可行的办法是：先假设解沿某族平行直线不变，代进去把 PDE 压成一个**一元二次方程**，解出方向 $m$，就得到通解。类比：一排旗子顺着风倒——你只要找到「风的方向」，所有旗子的动作都由它决定。

设

$$
u(x,y)=f(mx+y)
$$

（解只依赖组合 $I=mx+y$，而 $m$ 待定。）链式法则：

$$
u_x=mf'(I),\quad u_{xx}=m^2f''(I),\quad u_y=f'(I),\quad u_{yy}=f''(I),\quad u_{xy}=mf''(I)
$$

代入 $Au_{xx}+Bu_{xy}+Cu_{yy}=0$：

$$
\big(Am^2+Bm+C\big)f''(I)=0
$$

要得到非平凡解（$f''\not\equiv0$），必须

$$
\boxed{\,Am^2+Bm+C=0\,}
$$

这叫**特征方程**（讲义称 quadratic equation）。注意：**它的判别式与 2.6.1 的判别式是同一个 $B^2-4AC$**——这正是「分类」和「解法」被打通的地方。

**三种情形：**

**情形 1（双曲型，$\Delta>0$）：两个实根**

$$
m_{1,2}=\frac{-B\pm\sqrt{B^2-4AC}}{2A}
$$

通解是两个任意函数的和：

$$
u(x,y)=f(m_1x+y)+g(m_2x+y)
$$

（两族特征直线，各走各的——就是右行波 + 左行波的一般版。）

**情形 2（椭圆型，$\Delta<0$）：两个复根**

讲义直接写形式解 $u(x,y)=f(m_1x+y)+g(m_2x+y)$，**讲义未展开**如何得到实值函数。严格说：$m_{1,2}=p\pm iq$，要取 $u=\operatorname{Re}\{\cdot\}$，或让 $f,g$ 取共轭的一对，才能拼出实解。考试若要求实函数，必须自己补这一步（写成 $e^{px}$ 乘 $\cos(qx)$、$\sin(qx)$ 的组合）。

**情形 3（抛物型，$\Delta=0$）：重根 $m=-B/(2A)$**

通解多一个因子 $x$：

$$
u(x,y)=f(mx+y)+x\,g(mx+y)
$$

**为什么多一个 $x$（讲义跳步，这里补证）：** 设 $u=xg(I)$，$I=mx+y$，则

$$
u_x=g+m x g',\qquad u_{xx}=2mg'+m^2xg''
$$

$$
u_y=xg',\qquad u_{yy}=xg'',\qquad u_{xy}=g'+m xg''
$$

代入：

$$
Au_{xx}+Bu_{xy}+Cu_{yy}=A(2mg'+m^2xg'')+B(g'+mxg'')+Cxg''
$$

$$
=(2Am+B)g'+(Am^2+Bm+C)xg''
$$

重根时 $Am^2+Bm+C=0$，且 $m=-B/(2A)$ 正好使 $2Am+B=0$，两项同时为零 ⇒ $xg(mx+y)$ 确实是解，且与 $f(mx+y)$ 线性无关（多一个 $x$ 因子）。这就是抛物型「退化成一个特征方向」的代数体现。

#### 例题 2.7（Page 29）两个典型方程的分类

**原题：** (1) $u_{xx}+3u_{yy}-2u_x+42u_y+5u=0$；(2) $u_{xx}+u_{yy}=0$。

**解 (1)：** $A=1$、$B=0$、$C=3$：

$$
B^2-4AC=0-4\cdot1\cdot3=-12<0\ \Longrightarrow\ \textbf{椭圆型}
$$

> 讲义原文把末项印成「$5u0=0$」，是 OCR 错误；同一方程在 Page 35 习题 5 里写作 $+5u=0$，可对照。

**解 (2)：** $A=1$、$B=0$、$C=1$：

$$
B^2-4AC=0-4=-4<0\ \Longrightarrow\ \textbf{椭圆型}
$$

（Laplace 方程是椭圆型的标杆，符合直觉：它描述平衡态，没有传播。）

#### 例题 2.8（Page 31）$u_{xx}+u_{xy}-2u_{yy}=0$

**原题：** 分类并求解。

**解：**
**① 分类。** $A=1$、$B=1$、$C=-2$：

$$
B^2-4AC=1-4\cdot1\cdot(-2)=9>0\ \Longrightarrow\ \textbf{双曲型}
$$

**② 特征方程。**

$$
m^2+m-2=0\ \Longrightarrow\ (m-1)(m+2)=0\ \Longrightarrow\ m_1=1,\ m_2=-2
$$

**③ 通解。**

$$
\boxed{\,u(x,y)=f(x+y)+g(-2x+y)\,}
$$

**核对根：** $m=1$：$1+1-2=0$ ✓；$m=-2$：$4-2-2=0$ ✓。注意 $m_2=-2$ 对应的是 $-2x+y$，不要写成 $-2(x+y)$。

#### 例题 2.9（Page 31）$u_{xx}+4u_{xy}+4u_{yy}=0$

**原题：** 分类并求解。

**解：**
**① 分类。** $A=1$、$B=4$、$C=4$：

$$
B^2-4AC=16-16=0\ \Longrightarrow\ \textbf{抛物型}
$$

**② 特征方程。**

$$
m^2+4m+4=0\ \Longrightarrow\ (m+2)^2=0\ \Longrightarrow\ m_{1,2}=-2
$$

**③ 通解（重根要带 $x$）。**

$$
\boxed{\,u(x,y)=f(-2x+y)+x\,g(-2x+y)\,}
$$

**自检（代入，逐项对账）：** 记 $I=-2x+y$，则 $I_x=-2$、$I_y=1$。

$$
u_x=f'(I)\cdot(-2)+g(I)+x\,g'(I)\cdot(-2)=-2f'(I)+g(I)-2x\,g'(I)
$$

$$
u_{xx}=-2f''\cdot(-2)-2g'(I)-2g'(I)-2x\,g''(I)\cdot(-2)=4f''-4g'+4xg''
$$

$$
u_y=f'(I)\cdot 1+x\,g'(I)\cdot 1=f'+xg',\qquad u_{yy}=f''+xg''
$$

$$
u_{xy}=(u_x)_y=-2f''+g'-2xg''
$$

代入左端：

$$
u_{xx}+4u_{xy}+4u_{yy}
=\big(4f''-4g'+4xg''\big)+4\big(-2f''+g'-2xg''\big)+4\big(f''+xg''\big)
$$

$$
=f''(4-8+4)+g'(-4+4)+xg''(4-8+4)=0\ \checkmark
$$

> **符号坑（这题唯一容易错的地方）**：$u_{xx}$ 的最后一项是 $(-2x)\cdot g''\cdot(-2)=+4xg''$，**不是** $-4xg''$。写错这个符号，代回后就消不干净——正好可以拿来自检通解对不对。

这就是为什么例题要自检——我得把验算写对。

#### 例题 2.10（Page 35，习题 6）先合并混合项再分类

**原题：** 判断 $u_{xx}-u_{xy}+2u_y+u_{yy}-3u_{yx}+4u=0$ 的类型。

**解：**
**① 合并同类项。** 用到 $u_{xy}=u_{yx}$：

$$
-u_{xy}-3u_{yx}=-4u_{xy}
$$

方程化为

$$
u_{xx}-4u_{xy}+u_{yy}+2u_y+4u=0
$$

**② 读系数。** $A=1$、$B=-4$、$C=1$。

**③ 判别式。**

$$
B^2-4AC=16-4=12>0\ \Longrightarrow\ \textbf{双曲型}
$$

**讲义另用的矩阵判别式：** 若把方程写成 $A_{11}u_{xx}+2A_{12}u_{xy}+A_{22}u_{yy}+\cdots$，则 $A_{12}=B/2=-2$，且

$$
A_{12}^2-A_{11}A_{22}=(-2)^2-1\cdot1=3>0
$$

同样判双曲。**两种约定差一个因子 4**（$12=4\times3$），符号一致、结论一致，但**不能混着代**。

#### 例题 2.11（Page 35，习题 5）化椭圆方程为标准形

**原题：** 用因变量替换 $u=ve^{\alpha x+\beta y}$，再用尺度变换 $y'=\gamma y$，把

$$
u_{xx}+3u_{yy}-2u_x+24u_y+5u=0
$$

化成 $v_{xx}+v_{y'y'}+c\,v=0$ 的形式。

**解：**
**① 算各阶导。** $u=ve^{\alpha x+\beta y}$：

$$
u_x=e^{\alpha x+\beta y}(\alpha v+v_x),\qquad u_y=e^{\alpha x+\beta y}(\beta v+v_y)
$$

$$
u_{xx}=e^{\alpha x+\beta y}\big(\alpha^2v+2\alpha v_x+v_{xx}\big),\qquad
u_{yy}=e^{\alpha x+\beta y}\big(\beta^2v+2\beta v_y+v_{yy}\big)
$$

**② 代入并约去公因子。** 逐项对账（这一步是本例题的全部难度，必须逐项列）：

- $v_{xx}$：系数 $1$；
- $3v_{yy}$：系数 $3$；
- $v_x$：来自 $u_{xx}$ 的 $2\alpha v_x$ 与 $-2u_x$ 的 $-2v_x$，合计 $2\alpha-2$；
- $v_y$：来自 $3u_{yy}$ 的 $3\cdot2\beta v_y=6\beta v_y$ 与 $24u_y$ 的 $24v_y$，合计 $6\beta+24$；
- $v$：$\alpha^2+3\beta^2-2\alpha+24\beta+5$。

得到

$$
v_{xx}+3v_{yy}+(2\alpha-2)v_x+(6\beta+24)v_y+\big(\alpha^2+3\beta^2-2\alpha+24\beta+5\big)v=0
$$

**③ 消去一阶项。**

$$
2\alpha-2=0\ \Rightarrow\ \alpha=1,\qquad 6\beta+24=0\ \Rightarrow\ \beta=-4
$$

**④ 算常数项。**

$$
\alpha^2+3\beta^2-2\alpha+24\beta+5=1+3\cdot16-2+24\cdot(-4)+5=1+48-2-96+5=-44
$$

得

$$
v_{xx}+3v_{yy}-44v=0
$$

**⑤ 尺度变换。** 取 $y'=\dfrac{1}{\sqrt3}y$，则 $\dfrac{\partial}{\partial y}=\dfrac{1}{\sqrt3}\dfrac{\partial}{\partial y'}$，二阶导

$$
v_{yy}=\frac{1}{3}v_{y'y'}\ \Longrightarrow\ 3v_{yy}=v_{y'y'}
$$

**答案：**

$$
\boxed{\,v_{xx}+v_{y'y'}-44v=0\,}
$$

**意义：** 把带一阶项的椭圆方程「洗」成了标准形（无一次项、两方向系数相等），后面做分离变量或极坐标化时才方便。$\alpha=1,\beta=-4$ 的选法就是「消一次项」的公式解，不是猜的。

### 2.7 能量与前向/后向波

**它解决什么问题：** 光会「解」还不够，还得会证明「解合理」：能量不能凭空变多、不能凭空消失，否则模型就错了。**能量守恒是后面证明解唯一性、稳定性的核心工具**——它像一个存钱罐，只要没人开口，总数就不变。类比：两根相同的弦，一根被拨、一根没动；如果解得对，总能量应该守恒，而不该越振越猛。

#### 2.7.1 模型与符号

无限长弦 $-\infty<x<\infty$，张力 $T$、线密度 $\rho$，波速满足

$$
c^2=\frac{T}{\rho}\ \Longrightarrow\ \rho\,u_{tt}=T\,u_{xx}\qquad(\ast)
$$

（与 $u_{tt}=c^2u_{xx}$ 等价，只是把 $c^2$ 写开。）

#### 2.7.2 动能

把弦切成小段，每段质量 $\rho\,dx$、速度 $u_t$，则动能

$$
\mathrm{KE}=\frac{1}{2}\int_{-\infty}^{\infty}\rho\,u_t^2\,dx\qquad(1)
$$

> **讲义扫描噪声（已核）**：讲义此处混入过 $\frac12u_t^2\int\rho\,dt$ 一类的 OCR 残片，正确的连续化就是上式：单位长度质量 $\rho$ 乘 $dx$，再乘 $\frac12v^2$。

#### 2.7.3 对时间求导、用方程、分部积分

**① 求导。**

$$
\frac{d\,\mathrm{KE}}{dt}=\frac{1}{2}\rho\int 2u_tu_{tt}\,dx=\rho\int u_tu_{tt}\,dx
$$

**② 用方程 $(\ast)$ 换掉 $u_{tt}$。**

$$
\overset{(\ast)}{=}T\int u_tu_{xx}\,dx
$$

**③ 分部积分**（取 $u=u_t$、$dv=u_{xx}dx\Rightarrow v=u_x$）：

$$
T\int_{-\infty}^{\infty}u_tu_{xx}\,dx
=\underbrace{\big[Tu_tu_x\big]_{-\infty}^{\infty}}_{=0}
-T\int u_xu_{xt}\,dx
$$

**④ 把 $u_xu_{xt}$ 凑成「对 $t$ 的导数」。** 注意

$$
\frac{\partial}{\partial t}\left(\frac{1}{2}u_x^2\right)=u_xu_{xt}
$$

所以

$$
-T\int u_xu_{xt}\,dx=-\frac{T}{2}\int\left(u_x^2\right)_t dx=-\frac{d}{dt}\int\frac{1}{2}T\,u_x^2\,dx
$$

#### 2.7.4 边界项为什么是零（这是个假设！）

**讲义假设**初值 $\varphi(x)$ 与 $\psi(x)=u_t(x,0)$ 在 $|x|>R$ 之外**恒为零**（有限支撑）。于是固定 $t$ 时 $u_tu_x$ 在无穷远也为零，边界项 $\big[Tu_tu_x\big]_{-\infty}^{\infty}=0$。

**强调：** 这不是「自然衰减」的免费结论，是**额外假设**。对一般无限弦，能量可以从无穷远流出去，必须补衰减条件；对有限弦，边界项会变成能量通量，必须配边界条件才能谈守恒。

#### 2.7.5 势能与守恒

由上面的结果，定义**势能**

$$
\mathrm{PE}=\frac{1}{2}T\int u_x^2\,dx\qquad(2)
$$

$\mathrm{PE}$ 就是弦被「拉长」的弹性形变能：斜率 $u_x$ 越大，局部伸长越多，能量密度是 $\frac12Tu_x^2$。

于是

$$
\frac{d\,\mathrm{KE}}{dt}=-\frac{d\,\mathrm{PE}}{dt}\ \Longrightarrow\ \frac{d}{dt}\big(\mathrm{KE}+\mathrm{PE}\big)=0
$$

即

$$
\boxed{\,E=\mathrm{KE}+\mathrm{PE}=\frac{1}{2}\int_{-\infty}^{\infty}\big(\rho\,u_t^2+T\,u_x^2\big)\,dx=\text{常数}\,}
$$

讲义原话：*"In physics, Energy is always constant in our System!"*（Page 34）。

**复现这套推导的四步（考场上按顺序写）：**

1. 写动能积分，对 $t$ 求导，把 $u_{tt}$ 换成 $\frac{T}{\rho}u_{xx}$；
2. 分部积分，把 $u_{xx}$ 挪到 $u_t$ 上变成 $u_{xt}$；
3. 把 $u_xu_{xt}$ 凑成 $\frac12(u_x^2)_t$，认出剩余项是「某个量对 $t$ 的导数」，命名为 $\mathrm{PE}$；
4. 得 $\frac{d}{dt}(\mathrm{KE}+\mathrm{PE})=0$，写守恒式。

> **别越界**：讲义只证了 $E$ 不随时间变（Page 34），**没有**由此推出解的唯一性。由能量守恒到唯一性还需要额外论证（后面章节才做），别把「能量守恒」直接说成「解唯一」。

#### 2.7.6 前向波与后向波

**它解决什么问题：** 通解里两个函数长得一样，凭什么一个叫「前」一个叫「后」？因为它们的传播方向相反——这直接决定你画特征线图时往哪边画箭头。类比：同一个包裹，一条传送带往东送、另一条往西送，包裹本身一模一样，只是方向相反。

D'Alembert 通解 $u=f(x+ct)+g(x-ct)$ 里的两个函数，按传播方向命名：

| 项 | 依赖组合 | 传播方向 | 名称 | 对应的特征线 |
| --- | --- | --- | --- | --- |
| $g(x-ct)$ | $x-ct=\text{const}$ | 向 $+x$ | **前向波**（forward / right-going） | $x-ct=k$，斜率 $c$ |
| $f(x+ct)$ | $x+ct=\text{const}$ | 向 $-x$ | **后向波**（backward / left-going） | $x+ct=k$，斜率 $-c$ |

**从算子角度看（最本质的读法）：** 算子分解

$$
(\partial_t-c\partial_x)(\partial_t+c\partial_x)u=0
$$

第一个因子 $\partial_t-c\partial_x$ 作用在 $g(x-ct)$ 上为零——所以 $g$ 描述「以速度 $+c$ 传播」的那一族；第二个因子 $\partial_t+c\partial_x$ 作用在 $f(x+ct)$ 上为零——对应 $-c$ 那族。**两个因子 = 两族波 = 两条特征线方向 = 两个初始函数**，四个说法说的是同一件事。

**为什么「前向/后向」只是约定（讲义未展开）：** 波动方程里 $t$ 只以二阶导出现，把 $t$ 换成 $-t$ 方程不变——时间反演对称，所以「前向」不过是我们约定 $t$ 增大的方向。作为对比，热方程 $u_t=ku_{xx}$ 里 $t$ 是一阶导，换 $t\to-t$ 就变成「倒放的热扩散」（越放越不均匀），时间不可逆。**这就是「双曲 vs 抛物」在方程结构上最根本的差别**，也解释了为什么热方程只需要一个初始条件、而波动方程需要两个。

### 2.8 本章自检清单与常见错误

#### 自检清单

1. 三条物理假设各自删掉，方程会变成什么样？分别对应哪个假设？
2. $c=\sqrt{T/\rho}$ 是怎么从受力推导里冒出来的？它为什么是正的？为正有什么后果？
3. 为什么波动方程要两个初始条件，热方程只要一个？
4. 算子分解 $(\partial_t-c\partial_x)(\partial_t+c\partial_x)$ 的展开，交叉项为什么恰好抵消？
5. 特征变量取 $\alpha=x+ct$、$\beta=x-ct$ 后，$u_{\alpha\beta}=0$ 为什么能推出 $f(\alpha)+g(\beta)$？
6. D'Alembert 公式里两个 $\frac12$ 和 $\frac{1}{2c}$ 各从哪来？
7. 依赖区间、依赖域、影响域三者的区别是什么？用一句话各说一遍。
8. 判别式 $B^2-4AC$ 与特征方程 $Am^2+Bm+C=0$ 的判别式为什么是同一个？
9. 抛物型通解为什么要多一个 $x$ 因子？自己推一遍。
10. 能量推导里，边界项 $\big[Tu_tu_x\big]_{-\infty}^{\infty}=0$ 靠什么假设？

#### 常见错误（第 2 章，按频率排）

1. **小振动假设「用在哪」说不清。** 它不是用来把 $\tan\theta$ 写成 $u_x$（那对任意形状都成立），而是用来 ① 让 $\cos\theta\approx1$、把张力统一成 $T$；② 让微元质量写成 $\rho\Delta x$；③ 忽略水平加速度。答不出这三条，说明没真懂推导。
2. **$c$ 与 $c^2$ 搞混。** 方程里是 $c^2u_{xx}$，波速是 $c$。答案里 $x\pm ct$ 用 $c$；与 $T/\rho$ 挂钩时用 $c^2$。
3. **链式系数丢项。** 例题 2.1 里 $\alpha=t-x$ 对 $x$ 导是 $-1$、$\beta=t+4x$ 对 $x$ 导是 $+4$，所以因子是 $5\partial_\beta$ 与 $-5\partial_\alpha$，乘积出现 $-25$。丢系数是最常见的计算错。
4. **$u_t$ 的符号写反。** $u_t=cf'(x+ct)-cg'(x-ct)$，后面的 $-c$ 来自 $(x-ct)$ 对 $t$ 求导。符号一错，$\psi$ 项整体错。
5. **积分区间写反。** $\frac{1}{2c}\left[\int_0^{x+ct}-\int_0^{x-ct}\right]=\frac{1}{2c}\int_{x-ct}^{x+ct}$，不是 $\int_{x+ct}^{x-ct}$。
6. **求导时张冠李戴。** $g(4x+t)$：对 $t$ 求导出 $g'$（系数 1），对 $x$ 求导出 $4g'$（系数 4）。例题 2.1 两个方程一个带 4、一个不带，原因就在这。
7. **$g'(4x)\to g$ 的换元。** 已知的是 $g'$ 在 $4x$ 处的值，求 $g$ 必须令 $y=4x$ 改回自变量，否则少个 4。
8. **重根漏因子 $x$。** $\Delta=0$ 时通解是 $f(mx+y)+xg(mx+y)$，不是两个同型函数。
9. **分类前没合并 $u_{xy}$ 与 $u_{yx}$。** 例题 2.10：$-u_{xy}-3u_{yx}=-4u_{xy}$，$B=-4$ 而不是 $-1$ 或 $-3$。
10. **热方程配错 $A$。** 按 $(t,x)$ 顺序配对时，$u_{tt}$ 的系数是 $A$（热方程为 0），$u_{xx}$ 的系数是 $C$（为 $-k$）。
11. **有界弦直接套 D'Alembert。** 公式 (2.3) 只对 $-\infty<x<\infty$ 成立。有界弦 $0<x<L$ 两端固定必须加边界条件、用分离变量；硬用要先对 $\varphi,\psi$ 做奇延拓（第 3 章）。
12. **三角帽题分段漏段。** 分段点共有 $x=\pm\frac12,\pm\frac32$ 四个；漏掉外侧两段（$|x|>\frac32$ 时为 0）会画错图。
13. **锤击题从锤心算时间。** 扰动前沿在 $l/2-a$（例题 2.5），不是 $l/2$；而最大位移饱和时刻 $a/c$（例题 2.6）是另一件事。
14. **复根情形照抄形式解。** 椭圆型通解里 $m_{1,2}$ 是复数，要实函数必须取实部或共轭配对，讲义没展开（第 2.6.3 节情形 2）。

#### 本部分公式速查

| 名称 | 公式 | 用途 / 出处 |
| --- | --- | --- |
| 一阶线性判据 | $L(au+bv)=aLu+bLv$，$a,b$ 常数 | 判线性（Page 3–4） |
| 输运方程 | $u_t+cu_x=0$ | 第 1 章模型 |
| 特征线通解 | $u=f(x-ct)$ | 第 1.3 节 |
| 坐标法 | $\alpha=ax+by$，$\beta=bx-ay$ | 第 1.4 节 |
| 波速 | $c^2=T/\rho$ | 材料定波速（Page 19–20） |
| 一维波方程 | $u_{tt}=c^2u_{xx}$ | 无外力、小振动的无界弦 |
| 通解 | $u=f(x+ct)+g(x-ct)$ | 行波分解（Page 22） |
| D'Alembert 公式 | $u=\frac12[\varphi(x+ct)+\varphi(x-ct)]+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(s)ds$ | 无界弦初值问题 |
| 依赖区间 | $[x-ct,\ x+ct]$ | 因果性 |
| 判别式 | $\Delta=B^2-4AC$ | 分类：$>0$ 双曲、$=0$ 抛物、$<0$ 椭圆 |
| 特征方程 | $Am^2+Bm+C=0$ | 常系数二阶通解 |
| 抛物型通解 | $f(mx+y)+xg(mx+y)$ | 重根别漏 $x$ |
| 能量 | $E=\frac12\int(\rho u_t^2+Tu_x^2)dx$ | 能量守恒（Page 34） |

---

> 本部分到此结束（PDF Page 1–35）。下一部分从有界弦的边界条件与分离变量法开始，把第 2 章留下的「$0<x<L$、两端固定」这道口子补上。

## 3. 第 3 章 用 Laplace 变换解 PDE

> 承接上一部分：上一部分建立了 PDE 的物理建模与基本概念（热传导方程、波动方程、Laplace 方程、边界条件分类）；从这一章起开始上工具。
> **页码约定**：本文所有 "Page n" 指 **PDF 第 n 页**；讲义印刷页码 = PDF 页 − 4（例如 PDF Page 40 对应印刷第 36 页）。

### 3.1 思路：对 $t$ 取变换，把 PDE 变成 ODE

**它解决什么问题**。偏微分方程难，难在两个自变量 $x$ 和 $t$ 绑在一起：你动 $t$ 的时候 $x$ 那边的导数还在，没法像解常微分方程那样一步一步积分出来。Laplace 变换干的事，是把 $t$ 这条轴整个"消音"——就像两个人同时跟你说话你听不清，于是先请走一个，只留下另一个慢慢问。

具体说，$u(x,t)$ 里：

- $x$ 是空间位置（单位 m），取遍定义域（整条直线 $-\infty<x<\infty$，半直线 $x\ge0$，或者有限区间 $0<x<l$）；
- $t$ 是时间（单位 s），取 $t\ge0$（Laplace 变换只认 $t\ge0$，这是它的定义域限制）；
- 变换之后得到 $\mathcal{L}\{u(x,t)\}=U(x,s)$，$s$ 是**复参数**（讲义只在 $\operatorname{Re}s>0$ 的范围内使用它，反演靠查表，不讲 Bromwich 积分）。

变换后 $U$ 里**已经没有 $t$ 了**，$x$ 升格成唯一的自变量，$s$ 退化成方程里的参数。于是 PDE 变成 ODE，可以按解一阶、二阶常微分方程的老办法解。解完再把 $s$ 域里的答案"翻译"回 $t$ 域。

**定义**（Page 35）：

$$\mathcal{L}\{f(t)\}=\int_0^{\infty}e^{-st}f(t)\,dt=F(s).$$

对二元函数只对 $t$ 积分，$x$ 当参数：

$$\mathcal{L}\{u(x,t)\}=\int_0^{\infty}e^{-st}u(x,t)\,dt=U(x,s).$$

> 记号提醒：原函数（小写 $u$）与像函数（大写 $U$）是**同一个问题的两种语言**，别当成两个不同的物理量。

**什么时候该想到它**（Page 35–36 的 Introduction 给的应用范围）：

1. 区域是**半无限**的（$x\ge0$）或**有限**的（$0<x<l$）；
2. 边界条件、初值是**分段函数**——阶跃、正弦被截断、只在某段时间有效；
3. 方程是**线性**的。

这三条正好是分离变量法的软肋：分离变量要求齐次边界 + 初值能展开成级数；而分段函数天生带"阶跃 + 延迟"，这恰恰是 Laplace 变换自带的语言（第二移位定理）。讲义在 Page 36 用一句很实在的话说明动机：变换把 PDE 换成 ODE，而 ODE 是我们已经会解的东西。

### 3.2 变换的规则（导数怎么变）

**要背的就一张表 + 三个公式**。表负责"翻译常见函数"，公式负责"翻译导数"。

**（1）基本变换对**（Page 35 的表，$\alpha,b$ 是常数）：

| $f(t)$ | $F(s)=\mathcal{L}\{f(t)\}$ |
| --- | --- |
| $1$ | $\dfrac{1}{s}$ |
| $t$ | $\dfrac{1}{s^2}$ |
| $t^n$ | $\dfrac{n!}{s^{n+1}}$ |
| $e^{\alpha t}$ | $\dfrac{1}{s-\alpha}$ |
| $\sin bt$ | $\dfrac{b}{s^2+b^2}$ |
| $\cos bt$ | $\dfrac{s}{s^2+b^2}$ |
| $\sinh bt$ | $\dfrac{b}{s^2-b^2}$ |
| $\cosh bt$ | $\dfrac{s}{s^2-b^2}$ |

> 讲义表里指数写作 $e^{kt}$。本笔记把这里的底数常数记作 $\alpha$，因为第 4 章的 $k$（本笔记写作 $\kappa$）已经被扩散率占用了——同一个字母在不同章节扮演不同角色，这件事在第 4 章要专门讲（见 4.1 的符号对照表）。

**（2）对时间的导数：这是全部技术的发动机**

$$\mathcal{L}\{u_t\}=\int_0^{\infty}e^{-st}u_t\,dt.$$

分部积分（取 $U$、$dV$ 的常规配法：$e^{-st}$ 与 $u_t\,dt$）：

$$\int_0^{\infty}e^{-st}u_t\,dt=\Big[e^{-st}u(x,t)\Big]_0^{\infty}+s\int_0^{\infty}e^{-st}u\,dt.$$

上界代入：$t\to\infty$ 时要求 $e^{-st}u\to0$（$s>0$，且 $u$ 的增长不快于指数——这是变换**存在**的条件，讲义未证明，只作为前提使用）；下界代入得 $-u(x,0)$。所以

$$\boxed{\mathcal{L}\{u_t\}=sU(x,s)-u(x,0).}$$

对 $t$ 再求一次导，把上式里的 $u$ 换成 $u_t$：

$$\mathcal{L}\{u_{tt}\}=s\big(sU-u(x,0)\big)-u_t(x,0)=s^2U-su(x,0)-u_t(x,0).$$

**（3）对空间的导数：可以提到积分号外面**

$$\mathcal{L}\{u_x\}=\int_0^{\infty}e^{-st}\frac{\partial u}{\partial x}\,dt=\frac{\partial}{\partial x}\int_0^{\infty}e^{-st}u\,dt=\frac{\partial}{\partial x}U(x,s)=U_x(x,s).$$

因为积分是对 $t$ 做的，$\partial/\partial x$ 与 $\int dt$ 交换顺序不影响结果（严格交换需要一致收敛，讲义未证）。同理

$$\mathcal{L}\{u_{xx}\}=U_{xx}(x,s).$$

**这一条和第（2）条的方向千万别搞反**：$t$ 的导数变成代数式（因为 $t$ 被积掉了），$x$ 的导数原样保留（因为 $x$ 只是参数，没被积掉）。这是全章第一个、也是最大的坑。

**（4）第二移位定理（SST）**：这是"分段函数"的专用通道。记 Heaviside 阶跃

$$H(t)=\begin{cases}0,&t<0\\1,&t>0\end{cases}$$

（讲义写作 $u(t)$，本文一律用 $H$，避免和未知函数 $u$ 撞名）。则

$$\boxed{\mathcal{L}^{-1}\big\{e^{-as}F(s)\big\}=f(t-a)\,H(t-a)}.$$

意思是：像函数里乘一个 $e^{-as}$，反变换就得到"原函数**延迟 $a$ 才开始**"，延迟多少就乘多少阶跃。$a$ 的单位和 $t$ 一样（秒），这在第 3 章的波动问题里 $a=x/c$ 就是"波走到 $x$ 需要的时间"。

**操作步骤清单**（讲义 Page 36–39 的例题总结出来的五步，背下来）：

1. **变换**：对 $t$ 取变换，用 $\mathcal{L}\{u_t\}$、$\mathcal{L}\{u_{tt}\}$、$\mathcal{L}\{u_x\}=U_x$ 把 PDE 变成关于 $x$ 的 ODE；初值 $u(x,0)$、$u_t(x,0)$ 会自动作为非齐次项出现。
2. **解 ODE**：把 $s$ 当常数参数，按 $x$ 解。一阶用积分因子，二阶用特征根。
3. **定任意函数 / 任意常数**：用 $x\to\infty$ 的**有界性**杀掉发散的那一支；用 $x=0$ 的**边界条件**定出剩下的系数。**这一步必须在 $s$ 域做**，不能搬回 $t$ 域再做。
4. **反变换**：用第（1）条的表和 SST 把 $U(x,s)$ 翻回 $u(x,t)$。遇到 $e^{-a(s+\beta)}$ 这种形状，要**先把常数因子提出来**：$e^{-(s+\beta)a}=e^{-\beta a}\cdot e^{-sa}$，前面那个留在系数里，后面那个走位移。
5. **核对**：代回原 PDE、初值、边界条件（讲义多数例题不做这一步，本文每题都补上——练手时这一步能拦住八成符号错）。

### 3.3 典型例题完整解法

**例 3.1（Page 40）一阶方程，指数型核**

$$\begin{cases}u_x+2xu_t=0,&x>0,\ t>0\\ u(x,0)=0,&x>0\\ u(0,t)=t,&t\ge0\end{cases}$$

**第 1 步：逐项变换。** $u_t$ 那一项用的是初值 $u(x,0)=0$，所以

$$\mathcal{L}\{2xu_t\}=2x\big(sU-u(x,0)\big)=2xsU.$$

$u_x$ 那一项直接变成 $U_x$。方程成为

$$U_x+2xsU=0.$$

看清楚这是什么：未知函数是 $x\mapsto U(x,s)$，$s$ 只是参数，所以这是**一阶线性齐次 ODE**。

**第 2 步：积分因子。** $\int 2xs\,dx=sx^2$，因子为 $e^{sx^2}$：

$$\big(e^{sx^2}U\big)'=0\ \Longrightarrow\ e^{sx^2}U=A(s)\ \Longrightarrow\ U(x,s)=A(s)e^{-sx^2}.$$

**第 3 步：边界条件定 $A(s)$。** 在 $x=0$ 取变换：

$$U(0,s)=\mathcal{L}\{t\}=\frac{1}{s^2}=A(s).$$

于是

$$U(x,s)=\frac{1}{s^2}e^{-sx^2}.$$

**第 4 步：反变换。** 这是 $\dfrac{1}{s^2}$ 配 $e^{-as}$ 的形状，用 SST，取 $a=x^2$：

$$u(x,t)=(t-x^2)\,H(t-x^2).$$

**核对**（讲义到第 3 步为止，第 4 步和核对是本文补的）：

- 代回 PDE：当 $t>x^2$ 时 $u=t-x^2$，$u_x=-2x$，$u_t=1$，$u_x+2xu_t=-2x+2x=0$ ✓；当 $t<x^2$ 时 $u\equiv0$，三个导数全是 $0$ ✓。
- 初值：$t=0$ 时 $t-x^2<0$（只要 $x\ne0$），$H=0$，$u(x,0)=0$ ✓。
- 边界：$x=0$ 时 $t-0=t>0$，$u(0,t)=t$ ✓。

**读法**：$x^2$ 是"波前到达某个 $x$ 需要的时间"，$x$ 越大越晚被驱动；这就是为什么答案里是 $t-x^2$ 而不是别的。

**例 3.2（Page 41–42）半无限弦，被截断的正弦波驱动**

$$\begin{cases}u_{tt}=c^2u_{xx},&x>0,\ t>0\\ u(x,0)=0,\quad u_t(x,0)=0,&x>0\\ u(0,t)=f(t)=\begin{cases}\sin t,&0\le t\le2\pi\\0,&\text{otherwise}\end{cases}\end{cases}$$

并要求 $\lim_{x\to\infty}u(x,t)=0$。这里 $c$ 是**波速**（m/s），不是扩散率。

**第 1 步：变换。** 初值全零，$\mathcal{L}\{u_{tt}\}=s^2U$，方程成为

$$s^2U=c^2U_{xx}\ \Longrightarrow\ U_{xx}-\frac{s^2}{c^2}U=0.$$

**第 2 步：通解。** 特征方程 $\lambda^2-s^2/c^2=0$，$\lambda=\pm s/c$：

$$U(x,s)=A(s)e^{(s/c)x}+B(s)e^{-(s/c)x}.$$

**第 3 步：有界性。** $x\to\infty$ 时 $e^{(s/c)x}$ 发散（$\operatorname{Re}s>0$ 时），要求 $U\to0$，故 $A(s)=0$：

$$U(x,s)=B(s)e^{-(s/c)x}.$$

**第 4 步：边界条件。** $U(0,s)=F(s)$，所以 $B=F$：

$$U(x,s)=F(s)e^{-(s/c)x}.$$

**第 5 步：反变换。** 直接套 SST，延迟量 $a=x/c$：

$$u(x,t)=f\!\left(t-\frac{x}{c}\right)H\!\left(t-\frac{x}{c}\right).$$

把 $f$ 的分段写开：令 $\tau=t-x/c$，$f(\tau)=\sin\tau$ 只在 $0\le\tau\le2\pi$ 时非零，所以

$$u(x,t)=\begin{cases}\sin\left(t-\dfrac{x}{c}\right),&\dfrac{x}{c}<t\le\dfrac{x}{c}+2\pi\\[6pt]0,&\text{otherwise}\end{cases}$$

与讲义 Page 42 的结果一致。

**讲义没展开的一步（本笔记补算）**：$F(s)$ 到底长什么样？截断正弦的变换要算到 $t=2\pi$ 为止：

$$F(s)=\int_0^{2\pi}e^{-st}\sin t\,dt=\left[\frac{e^{-st}(-s\sin t-\cos t)}{s^2+1}\right]_0^{2\pi}=\frac{1-e^{-2\pi s}}{s^2+1}.$$

看到 $e^{-2\pi s}$ 就明白 SST 为什么是"截断"的函数：它正是"$2\pi$ 之后关掉"这件事在 $s$ 域里的记号。反演一下：$\dfrac{1}{s^2+1}-\dfrac{e^{-2\pi s}}{s^2+1}$ ↦ $\sin t-\sin(t-2\pi)H(t-2\pi)$，后一项在 $t>2\pi$ 时恰好把正弦减掉，回到 $0$ ✓。

**核对与读法**：这是**沿 $+x$ 方向、速度 $c$ 的行波**——波形原样往前走，$t-x/c$ 是"在 $x$ 处看到的是 $x/c$ 秒之前的波源信号"。讲义 Page 41 有一句很好的话：真实的弦没有无限长，但"右端固定在很远的 $x$ 轴上"是这个模型的物理含义，所以无穷远处要求衰减到零是合理的。

**例 3.3（Page 42–43）一阶方程，带源项**

$$\begin{cases}w_x+xw_t=x,&x>0,\ t>0\\ w(x,0)=1,&x>0\\ w(0,t)=1,&t\ge0\end{cases}$$

（这里未知函数改叫 $w$，是讲义原文的记号；下面 $W=\mathcal{L}\{w\}$。）

**第 1 步：变换。** $w_t$ 那一项要用初值：

$$\mathcal{L}\{xw_t\}=x\big(sW-w(x,0)\big)=x(sW-1)=xsW-x.$$

右端：$\mathcal{L}\{x\}=x\mathcal{L}\{1\}=\dfrac{x}{s}$。合起来是讲义 Page 42 的 auxiliary equation：

$$W_x+xsW-x=\frac{x}{s}\ \Longrightarrow\ W_x+xsW=x+\frac{x}{s}=x\left(1+\frac{1}{s}\right).$$

**第 2 步：解 ODE。** 积分因子 $\int xs\,dx=\dfrac{sx^2}{2}$，因子为 $e^{sx^2/2}$。齐次解 $c(s)e^{-sx^2/2}$；非齐次项是 $x$ 的一次式，试常数特解 $W_p=C$：

$$0+xsC=x\left(1+\frac{1}{s}\right)\ \Longrightarrow\ C=\frac{1}{s}\left(1+\frac{1}{s}\right)=\frac{1}{s^2}+\frac{1}{s}.$$

所以

$$W=c(s)e^{-sx^2/2}+\frac{1}{s^2}+\frac{1}{s}.$$

**第 3 步：边界条件。** $W(0,s)=\mathcal{L}\{1\}=\dfrac{1}{s}$：

$$\frac{1}{s}=c(s)+\frac{1}{s^2}+\frac{1}{s}\ \Longrightarrow\ c(s)=-\frac{1}{s^2}.$$

$$W(x,s)=-\frac{1}{s^2}e^{-sx^2/2}+\frac{1}{s^2}+\frac{1}{s}.$$

**第 4 步：反变换。** 前一项是 SST（$a=x^2/2$），后两项查表（$1/s^2\mapsto t$，$1/s\mapsto1$）：

$$w(x,t)=-\left(t-\frac{x^2}{2}\right)H\!\left(t-\frac{x^2}{2}\right)+t+1.$$

展开成分段：

$$w(x,t)=\begin{cases}t+1,&t<\dfrac{x^2}{2}\\[6pt]\dfrac{x^2}{2}+1,&t>\dfrac{x^2}{2}\end{cases}$$

与讲义 Page 43 完全一致。

**核对**：$t>x^2/2$ 段，$w_x=x$、$w_t=0$，代回 $w_x+xw_t=x$ ✓；$t<x^2/2$ 段，$w_x=0$、$w_t=1$，$0+x\cdot1=x$ ✓；$w(0,t)=1$ ✓；$w(x,0)=0+1=1$ ✓。

**这题的教学价值**：它说明"波前"不一定是 $t-x/c$，这里到达时间是 $x^2/2$——**延迟时间由方程自己决定**，不要套死公式。

**例 3.4（Page 43）阻尼波动方程，衰减行波**

$$\begin{cases}w_{xx}=100w_{tt}+100w_t+25w,&x>0,\ t>0\\ w(x,0)=0,\quad w_t(x,0)=0,&x>0\\ w(0,t)=\sin t,&t\ge0\end{cases}$$

**第 1 步：变换。** 初值全零，$\mathcal{L}\{w_{tt}\}=s^2W$，$\mathcal{L}\{w_t\}=sW$：

$$W_{xx}=100s^2W+100sW+25W.$$

注意到右边可以配成完全平方：$100s^2+100s+25=(10s+5)^2$。所以

$$W_{xx}-(10s+5)^2W=0.$$

**第 2 步：通解。** 特征方程 $\lambda^2-(10s+5)^2=0$，$\lambda=\pm(10s+5)$：

$$W=c_1(s)e^{-(10s+5)x}+c_2(s)e^{(10s+5)x}.$$

**第 3 步：有界性。** $x\to\infty$ 时 $e^{(10s+5)x}$ 发散，故 $c_2=0$。

**第 4 步：边界。** $W(0,s)=\mathcal{L}\{\sin t\}=\dfrac{1}{s^2+1}$，故 $c_1=\dfrac{1}{s^2+1}$：

$$W(x,s)=\frac{e^{-(10s+5)x}}{s^2+1}=\frac{e^{-5x}}{s^2+1}\,e^{-10sx}.$$

**关键动作**：把 $e^{-10sx-5x}$ 拆成 $e^{-5x}\cdot e^{-10sx}$。$e^{-5x}$ 里没有 $s$，是纯系数；$e^{-10sx}$ 带 $s$，才走位移。

**第 5 步：反变换。**

$$w(x,t)=e^{-5x}\sin(t-10x)\,H(t-10x).$$

**核对**：令 $A=\sin(t-10x)$，$B=\cos(t-10x)$，$w=e^{-5x}A$。则 $w_t=e^{-5x}B$，$w_{tt}=-e^{-5x}A$；
$w_x=e^{-5x}(-5A-10B)$，$w_{xx}=e^{-5x}(-75A+100B)$。
右边 $100w_{tt}+100w_t+25w=e^{-5x}(-100A+100B+25A)=e^{-5x}(-75A+100B)$，与 $w_{xx}$ 相等 ✓。

**读法**（讲义原句称其为 "a traveling wave decaying with $x$"）：波速 $1/10$（由 $t-10x$ 看出：令相位不变，$dt=10dx$，$dx/dt=0.1$），振幅按 $e^{-5x}$ 空间衰减。阻尼越大，衰减越快，这是"阻尼波动"的画像。

**习题 1（Page 44–45）变系数方程，积分因子给出幂函数**

$$\begin{cases}x\,w_x+w_t=xt,&x>0,\ t>0\\ w(x,0)=0,&x\ge0\\ w(0,t)=0,&t\ge0\end{cases}$$

**第 1 步：逐项变换。** $\mathcal{L}\{xw_x\}=xW_x$；$\mathcal{L}\{w_t\}=sW-w(x,0)=sW$；$\mathcal{L}\{xt\}=x/s^2$。得

$$xW_x+sW=\frac{x}{s^2}\ \Longrightarrow\ W_x+\frac{s}{x}W=\frac{1}{s^2}.$$

**第 2 步：积分因子。** $\int \dfrac{s}{x}dx=s\ln x$，因子 $e^{s\ln x}=x^s$（$x>0$）：

$$\big(x^sW\big)'=\frac{x^s}{s^2}\ \Longrightarrow\ x^sW=\frac{x^{s+1}}{(s+1)s^2}+A(s).$$

> 讲义 OCR 把 $x^s$ 压成了 $xs$，看起来像"$x$ 乘 $s$"，实则是**幂函数** $x^s$。这一步如果看错，后面全错。

**第 3 步：用边界。** $W(0,s)=0$。由上式

$$W(x,s)=\frac{x}{(s+1)s^2}+A(s)x^{-s}.$$

$x\to0^+$ 时 $x^{-s}\to\infty$（$s>0$），要 $W\to0$ 必须 $A(s)=0$：

$$W(x,s)=\frac{x}{s^2(s+1)}.$$

**第 4 步：部分分式。** 按分母 $s^2$ 的重根拆：

$$\frac{1}{s^2(s+1)}=\frac{a}{s}+\frac{b}{s^2}+\frac{c}{s+1}.$$

通分：$a s(s+1)+b(s+1)+cs^2=1$。
$s=0$：$b=1$。$s=-1$：$c=1$。比较 $s^2$ 系数：$a+c=0\Rightarrow a=-1$。即

$$\frac{1}{s^2(s+1)}=\frac{1}{s^2}-\frac{1}{s}+\frac{1}{s+1}.$$

**第 5 步：反变换。**

$$w(x,t)=x\big(t-1+e^{-t}\big).$$

**核对**：$w_x=t-1+e^{-t}$，$w_t=x(1-e^{-t})$，则 $xw_x+w_t=x(t-1+e^{-t})+x(1-e^{-t})=xt$ ✓；$w(x,0)=x(0-1+1)=0$ ✓；$w(0,t)=0$ ✓。

**习题 2（Page 45）对流 + 衰减，又是一道"延迟行波"**

$$\begin{cases}u_t+u_x+u=0,&x>0,\ t>0\\ u(0,t)=\sin t,&t\ge0\\ u(x,0)=0,&x>0\end{cases}$$

**第 1 步：变换。**

$$\mathcal{L}\{u_t\}=sU-u(x,0)=sU,\qquad \mathcal{L}\{u_x\}=U_x,\qquad \mathcal{L}\{u\}=U.$$

$$sU+U_x+U=0\ \Longrightarrow\ U_x+(s+1)U=0.$$

**第 2 步：一阶线性齐次，直接分离变量。**

$$\frac{U_x}{U}=-(s+1)\ \Longrightarrow\ U=A(s)e^{-(s+1)x}.$$

**第 3 步：边界。** $U(0,s)=\mathcal{L}\{\sin t\}=\dfrac{1}{s^2+1}$，故 $A=\dfrac{1}{s^2+1}$：

$$U=\frac{1}{s^2+1}e^{-(s+1)x}=\frac{e^{-x}}{s^2+1}e^{-sx}.$$

**第 4 步：反变换。**

$$u(x,t)=e^{-x}\sin(t-x)\,H(t-x).$$

**核对**：$u_t=e^{-x}\cos(t-x)$；$u_x=-e^{-x}\sin(t-x)-e^{-x}\cos(t-x)$；三者相加得 $e^{-x}\big[\cos-\sin-\cos+\sin\big]=0$ ✓。

**读法**：两层效应叠在一起——$e^{-x}$ 是空间衰减（方程里的 $+u$ 项在耗散），$t-x$ 是延迟（方程里的 $u_x$ 项在对流，波速 $1$）。**含 $+u$ 项时，$e^{-\beta x}$ 的衰减来自方程本身，不是从位移定理里"多出来"的。**

**习题 3（Page 45–46）有限区间波动方程：先猜模式，再定系数**

$$\begin{cases}u_{tt}=c^2u_{xx},&0<x<l,\ t>0\\ u(0,t)=u(l,t)=0\\ u(x,0)=\sin\dfrac{\pi x}{l},\qquad u_t(x,0)=-\sin\dfrac{\pi x}{l}\end{cases}$$

这里 $l$ 是弦长（m）。

**第 1 步：变换。**

$$s^2U-su(x,0)-u_t(x,0)=c^2U_{xx}.$$

代入两个初值：

$$s^2U-s\sin\frac{\pi x}{l}+\sin\frac{\pi x}{l}=c^2U_{xx}\ \Longrightarrow\ c^2U_{xx}=s^2U+(1-s)\sin\frac{\pi x}{l}.$$

**第 2 步：猜模式。** 两端条件 $U(0,s)=U(l,s)=0$，而 $\sin(\pi x/l)$ 正好在两端为零，所以设

$$U(x,s)=A(s)\sin\frac{\pi x}{l}.$$

（为什么可行：空间算子 $\partial_{xx}$ 作用在 $\sin(\pi x/l)$ 上只出一个常数因子，代入后整个方程退化成关于 $A$ 的代数方程。）

**第 3 步：代入。** $U_{xx}=-\dfrac{\pi^2}{l^2}A\sin\dfrac{\pi x}{l}$：

$$-c^2\frac{\pi^2}{l^2}A\sin\frac{\pi x}{l}=s^2A\sin\frac{\pi x}{l}+(1-s)\sin\frac{\pi x}{l}.$$

两边除以 $\sin(\pi x/l)$（它不恒为零，所以可以除）：

$$-c^2\frac{\pi^2}{l^2}A=s^2A+(1-s)$$

$$A\left(s^2+\frac{c^2\pi^2}{l^2}\right)=s-1\ \Longrightarrow\ A(s)=\frac{s-1}{s^2+\omega^2},\qquad \omega:=\frac{\pi c}{l}.$$

**第 4 步：反变换。** 拆成两项，对应 $\cos$ 与 $\sin$ 的变换对：

$$\frac{s-1}{s^2+\omega^2}=\frac{s}{s^2+\omega^2}-\frac{1}{\omega}\cdot\frac{\omega}{s^2+\omega^2}.$$

反演：$\dfrac{s}{s^2+\omega^2}\mapsto\cos\omega t$，$\dfrac{\omega}{s^2+\omega^2}\mapsto\sin\omega t$，所以

$$u(x,t)=\left[\cos\frac{\pi ct}{l}-\frac{l}{\pi c}\sin\frac{\pi ct}{l}\right]\sin\frac{\pi x}{l}.$$

与讲义 Page 46 一致。

**核对**：端点 $\sin=0$ ✓；$u(x,0)=\cos0\cdot\sin(\pi x/l)=\sin(\pi x/l)$ ✓；对 $t$ 求导 $u_t=\big[-\omega\sin\omega t-\cos\omega t\big]\sin(\pi x/l)$（用了 $\frac{l}{\pi c}\omega=1$），$t=0$ 时给 $-\sin(\pi x/l)$ ✓。

**这题的类型辨识**：有限区间 + 齐次两端条件，不要硬解 $e^{\pm\lambda x}$ 通解——那样还要用两端条件凑两个系数，很不方便。先用边界形状"猜"出空间模式，代入后只剩一个代数方程，这是"分离变量 + Laplace 变换"的混合打法，第 5 章会正式展开成级数。

### 3.4 本章自检与常见错误

**自检清单**（做完一道题，逐条过；每条都能答"是"才算过关）：

1. 我是不是把 $s$ 当常数、$x$ 当自变量解的 ODE？（若混了，方程根本不是 ODE）
2. 初值 $u(x,0)$、$u_t(x,0)$ 都代进导数公式了吗？二阶方程少代 $u_t(x,0)$ 是最常见的漏项。
3. $x\to\infty$ 时发散的那一支，我是用**有界性**杀掉，还是"凭感觉"写的？
4. $e^{-a s}$ 的下标 $a$ 是什么量？它能是负数吗？（不能，$a$ 必须是"延迟时间"，$a=x/c$、$a=x^2$ 这类非负量）
5. 我把结果代回原方程核对了吗？初值、边界两处都验了吗？

**六个高频错误**（按危害排序）：

**① 把 $\mathcal{L}\{u_t\}$ 当成 $U_t$。** $U$ 里已经没有 $t$，$U_t$ 是零。时间导数必须走 $sU-u(x,0)$ 这条公式——这是"对 $t$ 变换"的定义决定的。

**② 把 $\mathcal{L}\{u_x\}$ 当成 $sU-u(x,0)$。** 方向正好反了。对 $t$ 积分时 $x$ 只是参数，所以 $u_x$ 的变换就是 $U_x$，一个符号都不用加。

**③ 位移定理里把"衰减"和"延迟"搅在一起。** $e^{-(s+\beta)x}=e^{-\beta x}\cdot e^{-sx}$：$e^{-\beta x}$ 是振幅衰减（留在系数里），$e^{-sx}$ 是时间延迟（走 SST）。例 3.4 的 $e^{-(10s+5)x}=e^{-5x}e^{-10sx}$ 就是模板。写成 $e^{-5(t-x)}$ 之类的就是把两个角色合成了同一个变量，必错。

**④ 有界性直接用却没声明前提。** 要 $e^{(s/c)x}$ 当 $x\to\infty$ 发散，前提是 $\operatorname{Re}s>0$。讲义没写这个前提（属于讲义跳步），做题时心里要有数：反变换本来就是沿 $\operatorname{Re}s=\gamma>0$ 的竖线取积分。

**⑤ 积分因子被 OCR 骗了。** 习题 1 里的 $x^s$ 是幂函数，不是 $x\cdot s$。凡是看到 $e^{s\ln x}$ 这种形状，一律先化简成 $x^s$ 再说。

**⑥ 部分分式的系数不核。** 拆完立刻通分验一遍。例：$\dfrac{1}{s^2(s+1)}=\dfrac{1}{s^2}-\dfrac{1}{s}+\dfrac{1}{s+1}$，右边通分后分子是 $(s+1)-s(s+1)+s^2=1$ ✓。系数错一个，答案就从 $x(t-1+e^{-t})$ 变成别的函数。

**一句话总结这一章**：Laplace 变换做的事是"把时间轴积掉"，代价是答案要从 $s$ 域翻回来；而 $s$ 域的翻法只有两把钥匙——**查表**和**第二移位定理**，前者管"函数形状"，后者管"什么时候开始"。
## 4. 第 4 章 扩散（热传导）方程

### 4.1 方程的形式与物理含义（为什么是 $u_t=\kappa u_{xx}$）

**它解决什么问题**。一滴墨水滴进一杯静水，刚开始是一个点，过一会儿晕成一团模糊的云。扩散方程描述的就是这种"模糊化"过程：任何尖锐的初值都会被慢慢抹平，抹平的速度由扩散率决定。热在一根杆里的传导是同一个数学，只是把"墨水浓度"换成"温度"。

**方程**（讲义 Page 48）：

$$u_t=\kappa u_{xx},\qquad \kappa>0.$$

其中 $u=u(x,t)$ 是温度（单位 K），$x$ 是位置（单位 m），$t$ 是时间（单位 s，$t\ge0$），$\kappa$ 是**扩散率**（热扩散系数，单位 m²/s，取值由材料决定，恒正）。

> **讲义笔误**：原文写 $\kappa\ge0$。实际要求 $\kappa>0$——如果 $\kappa=0$，方程退化成 $u_t=0$，初值永远不变，那不是扩散，是"冻住"。

**符号对照表（这一章必须先过一遍，否则会看晕）**。同一个字母在不同章节、甚至同一章的不同小节里干不同的活，这是读讲义最容易翻车的地方：

| 符号 | 本文含义 | 讲义原文写法 | 单位 / 说明 |
| --- | --- | --- | --- |
| $u$ | 温度 | $u$ | K；也可以理解成浓度，无影响 |
| $x$ | 空间位置 | $x$ | m；整直线、半直线、有限区间三种定义域 |
| $t$ | 时间 | $t$ | s；$t\ge0$ |
| $\kappa$ | **扩散率** | $k$ | m²/s，恒正 |
| $\lambda$ | **热导率** | $\kappa$ | W/(m·K)，材料属性 |
| $c$ | 比热容（仅本节） | $c$ | J/(kg·K) |
| $\rho$ | 密度 | $\rho$ | kg/m³ |
| $c$（第 3 章、4.5 节） | **波速** | $c$ | m/s，与比热容同名但完全无关 |
| $H$ | Heaviside 阶跃函数 | $u(t)$ | 无量纲，0 或 1 |
| $\mathrm{Erf}$ | 误差函数 | $\mathrm{Erf}$ | 无量纲 |
| $l$ | 区间长或半区间长 | $l$ | m，按题目语境判断 |
| $p$ | 自相似变量 | $p$ | 无量纲，$p=x/\sqrt{4\kappa t}$ |
| $\varphi$ | 初值函数 | $\varphi$ | 温度，与 $u$ 同单位 |

**为什么从 $\kappa$ 讲起**：讲义 P48 把扩散率记作 $k$，又定义 $k=\dfrac{\kappa}{c\rho}$，这里的 $\kappa$ 是**热导率**。也就是说，讲义里的 $k$ 和 $\kappa$ 是两个不同的东西，而第 3 章的 $k$ 又出现在变换表里（$e^{kt}$ 的底数）。为了不让读者在三个 $k$ 之间迷路，本文从这一刻起一律把扩散率写作 $\kappa$，把所有公式里的 $k$ 换成 $\kappa$，**数值和含义完全不变**。读讲义时看到 $u_t=ku_{xx}$，心里自动翻译成 $u_t=\kappa u_{xx}$ 即可。

**推导（为什么是这种形状）**。两步，物理定律各一步：

1. **Fourier 热传导定律**：热流密度（单位时间穿过单位面积的热量，W/m²）正比于温度梯度的**负值**：

$$q=-\lambda u_x.$$

负号的意思是热从热的地方往冷的地方流（$u_x>0$ 时温度随 $x$ 升高，热流指向 $-x$）。

2. **能量守恒**：取 $[x,x+dx]$ 一小段，单位体积热容为 $\rho c$（J/(m³·K)），这段温度升高需要的热量是 $\rho c\,u_t\,dx$；它等于"左边流入减右边流出"：

$$\rho c\,u_t\,dx=q(x,t)-q(x+dx,t)=-q_x\,dx.$$

代入第 1 步：$\rho c\,u_t=\lambda u_{xx}$，即

$$u_t=\frac{\lambda}{\rho c}\,u_{xx}=\kappa u_{xx},\qquad \kappa:=\frac{\lambda}{\rho c}.$$

这就是讲义 P48 那句物理系数公式的内容（讲义原句被 OCR 打成了 "the quantity of (heat) cherry needed to rise raises..."，实际是比热容的定义：使单位质量物质升温 1 度所需的热量）。

**为什么时间是一阶、空间是二阶**——这两件事都不是随意的：

- **空间二阶**来自"通量正比于梯度（一阶）"再取一次散度（一维就是再求一次导）。所以二阶空间导数是"守恒律 + 本构关系"的必然后果。
- **时间一阶**表示这个过程**不可逆**：把 $t$ 换成 $-t$，方程变成 $-u_t=\kappa u_{xx}$，相当于"热自发地从冷处聚到热处"，物理上不可能发生。数学上的对应是：初值问题（正向）是适定的，而倒向问题不适定（初值差一点点，解就差到天上去）。第 3 章的波动方程 $u_{tt}=c^2u_{xx}$ 是二阶时间导数，所以它可以"倒着走"（波能原样退回），扩散不能。

**量纲自检（很有用的一招）**：$u_t$ 单位 K/s，$\kappa u_{xx}$ 单位 (m²/s)(K/m²)=K/s ✓。这也直接告诉我们 $\kappa$ 的量纲必须是 m²/s，于是 $x/\sqrt{\kappa t}$ 是无量纲的——后面自相似变量从哪来的，就是这一步。

**边界条件与初值的物理含义**（本章要反复用）：

- **初值** $u(x,0)=\varphi(x)$：初始温度分布。扩散方程只需要一个初值条件，不需要初速度——因为时间是一阶的。
- **Dirichlet 边界** $u(0,t)=0$：端点泡在恒温浴里，温度被"钉死"。热量流到端点就被搬走。
- **Neumann 边界** $u_x(0,t)=0$：端点**绝热**（包了保温层），没有热流穿过。由 Fourier 定律 $q=-\lambda u_x$，$u_x=0$ 就是 $q=0$。
- **无穷远条件**：整直线问题要有界或衰减；半直线问题常要求 $u\to$ 初值（远处还没被端点"察觉"）。

### 4.2 不变性与相似解

**它解决什么问题**。热方程本身没法直接积分（它不是全微分），但如果知道它在一类变换下"形状不变"，就能把无穷多个解当成一个解的"变形"，从而只需解一个最简的模型问题。这就是讲义 Page 48–49 那五条不变性的用途——**它们是把简单解搬运成一般解的杠杆**。

**a. 平移不变**

$$u(x,t)\ \text{是解}\ \Longrightarrow\ u(x-y,t)\ \text{也是解}\quad(y\ \text{固定}).$$

证明：令 $v(x,t)=u(x-y,t)$，则 $v$ 的导数只是把变量平移，$v_t=\kappa v_{xx}$ 照旧成立。物理含义：空间是均匀的，没有特殊位置。

**b. 求导保解**

$$u\ \text{是解}\ \Longrightarrow\ u_x,\ u_t,\ u_{xx}\ \text{都是解}.$$

证明（以 $u_x$ 为例）：把方程两边对 $x$ 求导，

$$\partial_x\big(u_t-\kappa u_{xx}\big)=(u_x)_t-\kappa(u_x)_{xx}=0.$$

所以 $v=u_x$ 满足同一个方程。对 $t$ 求导同理（需要 $u$ 足够光滑，讲义未讨论光滑性条件）。这一条的用处：4.3 节求热核时，$Q_x$ 就是靠它才能"免费"得到。

**c. 线性叠加**

$$u,v\ \text{是解}\ \Longrightarrow\ \alpha u+\beta v\ \text{是解},\quad\alpha,\beta\in\mathbb{R}.$$

证明：把方程作用在 $\alpha u+\beta v$ 上，线性算子可以拆开，两个零加起来还是零。（讲义 P48 这一步的式子有笔误：把 $\beta v_t$ 写成了 $\beta u_t$，不影响结论。）

**d. 积分保解（连续叠加）**

$$W(x,t)=\int_{-\infty}^{\infty}S(x-y,t)\,g(y)\,dy$$

对任意使积分收敛的 $g$ 都是解。这是"叠加原理的连续版"：离散求和 $\sum\alpha_i u_i$ 换成对源点 $y$ 的积分。**前提有两个**：$S$ 本身是解（第 4.3 节证），且积分收敛（$g$ 不能增长太快，讲义只说"任意"，严格讲要求 $g$ 有界或适当衰减，**讲义未证明**）。这是后面所有卷积公式的合法性来源。

**e. 尺度伸缩不变（最关键的一条）**

$$u(x,t)\ \text{是解}\ \Longrightarrow\ u(\sqrt{a}\,x,\,at)\ \text{也是解},\quad a>0.$$

**证明（讲义 Page 49，链式法则）**。令新自变量

$$\alpha=\sqrt{a}\,x,\qquad \beta=at,$$

记 $u=u(\alpha,\beta)$。则

$$u_x=u_\alpha\cdot\frac{\partial\alpha}{\partial x}=u_\alpha\sqrt{a},\qquad
u_{xx}=\frac{\partial}{\partial x}\big(\sqrt{a}\,u_\alpha\big)=\sqrt{a}\cdot u_{\alpha\alpha}\sqrt{a}=a\,u_{\alpha\alpha},$$

$$u_t=u_\beta\cdot\frac{\partial\beta}{\partial t}=a\,u_\beta.$$

代入 $u_t=\kappa u_{xx}$：

$$a\,u_\beta=\kappa\,a\,u_{\alpha\alpha}\ \Longrightarrow\ u_\beta=\kappa u_{\alpha\alpha}.$$

也就是说，$u(\alpha,\beta)$ 作为 $(\alpha,\beta)$ 的函数，满足同一个方程 ✓。

**注意缩放不对称**：空间缩 $\sqrt{a}$ 倍，时间缩 $a$ 倍——**空间开根，时间不开根**。写成 $u(ax,at)$ 就错了。这个不对称正是热方程（时间一阶、空间二阶）区别于波动方程（两边都二阶，空间时间缩放比例相同）的指纹。

**从不变性到自相似解**。一个函数如果满足"$x$ 缩 $\sqrt{a}$、$t$ 缩 $a$ 之后形状不变"，那它只能依赖这两个变量的某种组合。找这个组合：希望 $p$ 在变换下不变，即

$$p\big(\sqrt{a}x,\,at\big)=p(x,t)\quad\text{对所有 }a>0.$$

试 $p=x^{\mu}t^{\nu}$：$\big(\sqrt{a}x\big)^{\mu}(at)^{\nu}=a^{\mu/2+\nu}x^\mu t^\nu$，要不随 $a$ 变，必须 $\dfrac{\mu}{2}+\nu=0$，即 $\nu=-\dfrac{\mu}{2}$。取 $\mu=1$ 得 $\nu=-\dfrac12$：

$$p=\frac{x}{\sqrt{t}}.$$

带上常数和 $\kappa$（为了让后面的指数清爽，方便配套，把 $\kappa$ 和 $4$ 都放进去）：

$$p=\frac{x}{\sqrt{4\kappa t}}.$$

检验：$x\to\sqrt{a}x$、$t\to at$ 时，$p\to\dfrac{\sqrt{a}x}{\sqrt{4\kappa a t}}=\dfrac{x}{\sqrt{4\kappa t}}=p$ ✓ 不变。

**这就是"相似解"的来历**：解只依赖 $p$，即 $u(x,t)=g\!\left(\dfrac{x}{\sqrt{4\kappa t}}\right)$。$p$ 无量纲（m / (m²/s · s)^{1/2} = 无量纲），所以 $g$ 可以画成一条与时间无关的曲线——所有时刻的温度剖面都是同一条曲线被"横向拉伸"，拉伸因子 $\sqrt{4\kappa t}$。这就是扩散的"自相似"：**剖面形状不变，只变宽**。

> 为什么是 $4\kappa t$ 而不是 $\kappa t$？纯粹是标度选择，为了让热核的指数写成干净的 $e^{-p^2}$、系数写成 $1/\sqrt{4\pi\kappa t}$。换成 $p=x/\sqrt{\kappa t}$ 也能算，只是 $g$ 的形式跟着变，答案不变。

### 4.3 整直线上的热核解（基本解）

**它解决什么问题**。一根无限长的杆，给定任意初始温度 $\varphi(x)$，求 $t>0$ 的温度。答案不是一个公式去"解"，而是一条**卷积**——初值被一个叫热核的钟形函数加权平均。类比：热核就是"每个点上的热量向外扩散的方式"，整根杆的答案就是所有点各自扩散结果的叠加（连续版求和）。

**主问题（Main Problem）**（讲义 Page 50）：

$$\begin{cases}u_t=\kappa u_{xx},&-\infty<x<\infty,\ 0<t<\infty\\ u(x,0)=\varphi(x),&-\infty<x<\infty\end{cases}$$

**修改问题（Modified Problem）**：讲义的原话是"主问题有点难，我把它换成一个我觉得更容易的问题"。换法是把初值改成最简单的阶跃：

$$\begin{cases}Q_t=\kappa Q_{xx},&-\infty<x<\infty\\ Q(x,0)=\begin{cases}1,&x>0\\[2pt]0,&x<0\end{cases}\end{cases}$$

**为什么先解它**：阶跃初值没有任何特征长度（没有 $l$、没有波长），只有"方向"（$x=0$ 这个分界）。所以解不可能依赖 $x,t$ 各自的尺度，只能依赖无量纲组合 $p=x/\sqrt{4\kappa t}$——这正是 4.2 节自相似论证的结论。而一般初值 $\varphi$ 可以看成无穷多个阶跃的叠加（$\varphi$ 的每一小段跳变都是一个阶跃），这就给了"拼回去"的路。

**完整推导（讲义 Page 50–51，本文补全每一步）**

**第 1 步：假设自相似形式。** 令

$$Q(x,t)=g(p),\qquad p=\frac{x}{\sqrt{4\kappa t}}.$$

**第 2 步：算偏导数（链式法则）。** 先算 $\partial p/\partial x$ 与 $\partial p/\partial t$：

$$\frac{\partial p}{\partial x}=\frac{1}{\sqrt{4\kappa t}},\qquad
\frac{\partial p}{\partial t}=x\cdot\frac{d}{dt}\Big[(4\kappa t)^{-1/2}\Big]=x\cdot\Big(-\frac12\Big)(4\kappa t)^{-3/2}\cdot4\kappa=-\frac{x}{2t\sqrt{4\kappa t}}.$$

于是

$$Q_t=g'(p)\cdot\Big(-\frac{x}{2t\sqrt{4\kappa t}}\Big),\qquad
Q_x=g'(p)\cdot\frac{1}{\sqrt{4\kappa t}},\qquad
Q_{xx}=g''(p)\cdot\frac{1}{4\kappa t}.$$

**第 3 步：代入方程。** $Q_t=\kappa Q_{xx}$ 给

$$-\frac{x}{2t\sqrt{4\kappa t}}\,g'(p)=\kappa\cdot\frac{1}{4\kappa t}\,g''(p).$$

两边乘 $2t$，并注意 $\dfrac{x}{t\sqrt{4\kappa t}}=\dfrac{p\cdot\sqrt{4\kappa t}}{t\sqrt{4\kappa t}}=\dfrac{p}{t}$，所以左边变成 $-p\,g'(p)$；右边是 $\kappa\cdot\dfrac{2t}{4\kappa t}g''=\dfrac12 g''$。整理：

$$-p\,g'(p)-\frac12 g''(p)=0\ \Longrightarrow\ g''+2p\,g'=0.$$

> 讲义这里跳了一步（写完 $-p g' = \frac14 g''$ 的形式就直接给结论），中间"两边乘 $4$、$k$ 约掉"省略了。自己按上面的乘 $2t$ 的算法走一遍最稳。

**第 4 步：降阶。** 令 $z=g'$，则 $z'+2pz=0$，这是关于 $z$ 的一阶线性齐次方程。积分因子 $e^{\int 2p\,dp}=e^{p^2}$：

$$\big(e^{p^2}z\big)'=0\ \Longrightarrow\ z=Ae^{-p^2}.$$

**第 5 步：积分一次。** 取从 $0$ 积到 $p$ 的原函数：

$$g(p)=A\int_0^{p}e^{-q^2}dq+B.$$

（讲义用 $p$ 同时当积分上限和哑变量，符号会混；这里把哑变量换成 $q$。这一步写成 $\int_0^p$ 而不是 $\int^p$ 是为了后面初值条件好代入。）

**第 6 步：用初值定 $A,B$。** 令 $t\to0^+$，则 $\sqrt{4\kappa t}\to0$，所以 $p=x/\sqrt{4\kappa t}$ 的行为是：

- $x>0$ 时 $p\to+\infty$，初值要求 $Q\to1$：

$$1=A\int_0^{\infty}e^{-q^2}dq+B=A\frac{\sqrt{\pi}}{2}+B. \tag{I}$$

- $x<0$ 时 $p\to-\infty$，初值要求 $Q\to0$：

$$0=A\int_0^{-\infty}e^{-q^2}dq+B=-A\frac{\sqrt{\pi}}{2}+B. \tag{II}$$

(I)+(II)：$1=2B\Rightarrow B=\dfrac12$；(I)$-$(II)：$1=A\sqrt{\pi}\Rightarrow A=\dfrac{1}{\sqrt{\pi}}$。

于是

$$Q(x,t)=\frac{1}{\sqrt{\pi}}\int_0^{\frac{x}{\sqrt{4\kappa t}}}e^{-q^2}dq+\frac12.$$

**第 7 步：求导得热核。** 由不变性 b，$Q_x$ 仍是同一个方程的解（而且它满足的初值是 δ 型，见下面的性质）。直接对 $x$ 求导，上限对 $x$ 的导数是 $1/\sqrt{4\kappa t}$：

$$S(x,t):=\frac{\partial Q}{\partial x}=\frac{1}{\sqrt{\pi}}\cdot\frac{1}{\sqrt{4\kappa t}}e^{-x^2/(4\kappa t)}=\frac{1}{\sqrt{4\pi\kappa t}}\,e^{-\frac{x^2}{4\kappa t}}.$$

**第 8 步：叠加回主问题。** 一般初值 $\varphi$ 看成"每个 $y$ 处放一份强度 $\varphi(y)dy$ 的源"，由不变性 c、d：

$$u(x,t)=\int_{-\infty}^{\infty}S(x-y,t)\,\varphi(y)\,dy=\frac{1}{\sqrt{4\pi\kappa t}}\int_{-\infty}^{\infty}e^{-\frac{(x-y)^2}{4\kappa t}}\varphi(y)\,dy. \tag{4.1}$$

**这就是整直线上热方程初值问题的解**。$S$ 有六个名字，考试见到哪个都要认得（讲义 Page 57 原句）：**源函数（source function）、Green 函数（Green's function）、基本解（fundamental solution）、高斯（gaussian）、传播子（propagator）、扩散核（diffusion kernel）**。

**热核的四条性质**（讲义 Page 57–58 的 Note，本文合并）：

1. **正性**：$S(x,t)>0$。热量权重处处为正，没有"负扩散"。
2. **偶性**：$S(-x,t)=S(x,t)$。这一条是 4.4 节奇/偶延拓能成立的根源（$S$ 偶，延拓的初值奇或偶，乘积的奇偶性就定了）。
3. **归一**：$\displaystyle\int_{-\infty}^{\infty}S(x,t)\,dx=1$。验算：令 $x=\sqrt{4\kappa t}\,p$，$dx=\sqrt{4\kappa t}\,dp$，

$$\int S\,dx=\frac{1}{\sqrt{4\pi\kappa t}}\cdot\sqrt{4\kappa t}\int_{-\infty}^{\infty}e^{-p^2}dp=\frac{1}{\sqrt{\pi}}\cdot\sqrt{\pi}=1.$$

意思是"总量守恒"：热核只是把单位热量摊开，不增不减。

4. **趋 δ 峰**：对任意固定 $\delta>0$，$\displaystyle\max_{\delta\le|x|<\infty}S(x,t)\to0\ (t\to0)$。讲义 Page 57 的证法：固定 $t$ 时 $S$ 随 $|x|$ 单调减，所以尾部最大值在 $|x|=\delta$ 取到，即 $S(\delta,t)=\dfrac{1}{\sqrt{4\pi\kappa t}}e^{-\delta^2/(4\kappa t)}$。令 $t=\dfrac{1}{4\kappa s}$（$t\to0$ 对应 $s\to\infty$）：

$$S(\delta,t)\Big|_{t=\frac{1}{4\kappa s}}=\sqrt{\frac{s}{\pi}}\,e^{-\delta^2 s},$$

用 L'Hôpital 算 $\lim_{s\to\infty}\dfrac{\sqrt{s}}{e^{\delta^2 s}}=0$ ✓。

> **讲义跳步**：只证"峰外尾巴小"还不能严格说明"$S\to\delta$"，还要证"集中到原点的那部分质量趋于 1"，即 $\int_{|x|<\delta}S\,dx\to1$（用 $\mathrm{Erf}(\frac{\delta}{\sqrt{4\kappa t}})\to1$）。讲义省略了这一半，**讲义未证明**。对入门读者，记住结论即可：$t\to0$ 时热核集中于原点，所以 $u(\cdot,t)\to\varphi$。

**初值的验证（讲义 Page 53–55 的绕路）**。严格说，把 (4.1) 取 $t\to0$ 要说明 $S\to\delta$，讲义没做完整证明（**讲义未给出**）。讲义给的是一条等价路径：利用 $Q_x=-Q_y$ 和分部积分，把解改写成

$$u(x,t)=\int_{-\infty}^{\infty}Q(x-y,t)\,\varphi'(y)\,dy,$$

再验证 $t\to0$ 时 $Q(x-y,t)\to H(x-y)$，于是 $u(x,0)=\int H(x-y)\varphi'(y)dy=\int_{-\infty}^{x}\varphi'(y)dy=\varphi(x)$。具体分部积分：

$$u=\int Q_x(x-y,t)\varphi(y)\,dy=-\int Q_y(x-y,t)\varphi(y)\,dy,$$

取 $dv=Q_y\,dy$（即 $v=Q$），得

$$u=-\big[Q(x-y,t)\varphi(y)\big]_{-\infty}^{\infty}+\int_{-\infty}^{\infty}Q(x-y,t)\varphi'(y)\,dy.$$

只要 $\lim_{y\to\pm\infty}\varphi(y)=0$（讲义说"$\varphi$ 是任意的，可以假设这个极限为零"——**讲义跳步，严格应要求 $\varphi$ 有界且足够衰减**），边界项消失。这条路径与 (4.1) 结果一致，价值在于展示"导数可以在积分里搬来搬去"。**两条路径别在推导中途混用**：$\int S\varphi$ 是最终公式，$\int Q\varphi'$ 只是验证初值的工具。

**误差函数 Erf：把"积不出的积分"封成一个符号**

**它解决什么问题**。扩散方程的解里永远出现 $\int_0^z e^{-p^2}dp$，这个积分**没有初等原函数**，写不出来。于是数学家造了个符号把它打包：

$$\mathrm{Erf}(x)=\frac{2}{\sqrt{\pi}}\int_0^{x}e^{-p^2}dp.$$

（讲义写作 $\mathrm{Erf}$，很多教材写小写 $\mathrm{erf}$，同一个函数。）

**换算公式与性质**（讲义 Page 56 给了前两条，后两条本文补）：

$$\int_a^b e^{-p^2}dp=\frac{\sqrt{\pi}}{2}\big[\mathrm{Erf}(b)-\mathrm{Erf}(a)\big],$$

$$\mathrm{Erf}(0)=0,\qquad \lim_{x\to\infty}\mathrm{Erf}(x)=1,\qquad \mathrm{Erf}(-x)=-\mathrm{Erf}(x),\qquad \lim_{x\to-\infty}\mathrm{Erf}(x)=-1.$$

（饱和那条：$\mathrm{Erf}(\infty)=\frac{2}{\sqrt\pi}\cdot\frac{\sqrt\pi}{2}=1$。奇性来自被积函数偶、积分从 0 出发。）

**操作步骤**：把积分拆成 $\int_0^b-\int_0^a$；每项用 $\frac{1}{\sqrt\pi}\int_0^z=\frac12\mathrm{Erf}(z)$（注意系数是**一半**）；遇到负上限用奇性翻正号。

**易混点**：$\mathrm{Erf}$ 不是标准正态分布函数。若 $\Phi$ 是标准正态 CDF，则

$$\Phi(z)=\frac12+\frac12\mathrm{Erf}\!\left(\frac{z}{\sqrt2}\right).$$

讲义里大量出现的 $\frac12+\frac12\mathrm{Erf}\!\left(\frac{x}{\sqrt{4\kappa t}}\right)$ 其实就是 $\Phi\!\left(\frac{x}{\sqrt{2\kappa t}}\right)$，因为 $\sqrt{4\kappa t}=\sqrt2\cdot\sqrt{2\kappa t}$。别把分母写成 $\sqrt{2\kappa t}$ 又配 $\mathrm{Erf}$。

**例 4.1（Page 55–56）方波初值**

$$\begin{cases}u_t=\kappa u_{xx},&-\infty<x<\infty\\ u(x,0)=\varphi(x)=\begin{cases}1,&|x|<l\\0,&|x|>l\end{cases}\end{cases}$$

**第 1 步：套卷积。** 只有 $[-l,l]$ 上的初值贡献（其余为 0）：

$$u(x,t)=\frac{1}{\sqrt{4\pi\kappa t}}\int_{-l}^{l}e^{-\frac{(x-y)^2}{4\kappa t}}\,dy.$$

**第 2 步：换元。** 令 $p=\dfrac{y-x}{\sqrt{4\kappa t}}$，则 $dy=\sqrt{4\kappa t}\,dp$，上下限：

$$y=-l\mapsto p=\frac{-l-x}{\sqrt{4\kappa t}},\qquad y=l\mapsto p=\frac{l-x}{\sqrt{4\kappa t}}.$$

系数 $\dfrac{1}{\sqrt{4\pi\kappa t}}\cdot\sqrt{4\kappa t}=\dfrac{1}{\sqrt\pi}$：

$$u=\frac{1}{\sqrt{\pi}}\int_{\frac{-l-x}{\sqrt{4\kappa t}}}^{\frac{l-x}{\sqrt{4\kappa t}}}e^{-p^2}dp.$$

**第 3 步：拆成两段，套 Erf。** 用 $\int_a^b=\int_0^b-\int_0^a$，再除以 $\sqrt\pi$（即乘 $\frac12$ 的 Erf）：

$$u=\frac{1}{\sqrt\pi}\left[\int_0^{\frac{l-x}{\sqrt{4\kappa t}}}e^{-p^2}dp-\int_0^{\frac{-l-x}{\sqrt{4\kappa t}}}e^{-p^2}dp\right]=\frac12\mathrm{Erf}\!\left(\frac{l-x}{\sqrt{4\kappa t}}\right)-\frac12\mathrm{Erf}\!\left(\frac{-l-x}{\sqrt{4\kappa t}}\right).$$

**第 4 步：用奇性化简。** $-\frac12\mathrm{Erf}\!\left(\frac{-l-x}{\sqrt{4\kappa t}}\right)=+\frac12\mathrm{Erf}\!\left(\frac{l+x}{\sqrt{4\kappa t}}\right)$，故

$$u(x,t)=\frac12\left[\mathrm{Erf}\!\left(\frac{l-x}{\sqrt{4\kappa t}}\right)+\mathrm{Erf}\!\left(\frac{l+x}{\sqrt{4\kappa t}}\right)\right].$$

**数值核对**（取 $l=1$，$\kappa=\frac14$，$t=1$，即 $4\kappa t=1$；$x=0$）：$u=\frac12[\mathrm{Erf}(1)+\mathrm{Erf}(1)]=\mathrm{Erf}(1)\approx0.8427$。合理性：初值在 $[-1,1]$ 上是 1，经过一段时间扩散，中心温度略降、边缘略升，$0.84$ 而不是 1，正说明"已经在抹平" ✓。

**读法**：方波 = 两个台阶函数叠加（$x=+l$ 处下降一个台阶、$x=-l$ 处上升一个台阶），每个台阶被热核抹成一条 Erf 曲线。$t\to\infty$（固定 $x$）时两个 Erf 都 $\to\mathrm{Erf}(0)=0$，所以 $u\to0$——总热量 $2l$ 摊到无限长的线上，每一点都趋近于 0。

**例 4.2（Page 56，Exercise 4，讲义只给题不给解）左 3 右 1 的阶跃**

$$\varphi(x)=\begin{cases}1,&x>0\\3,&x<0\end{cases}$$

**第 1 步：分两段积分。**

$$u=\frac{1}{\sqrt{4\pi\kappa t}}\left[3\int_{-\infty}^{0}e^{-\frac{(x-y)^2}{4\kappa t}}dy+\int_0^{\infty}e^{-\frac{(x-y)^2}{4\kappa t}}dy\right].$$

**第 2 步：同一个换元 $p=\dfrac{y-x}{\sqrt{4\kappa t}}$，记 $a=\dfrac{x}{\sqrt{4\kappa t}}$。** 两个积分的限分别是：第一个 $y:-\infty\to0$ 即 $p:-\infty\to-a$；第二个 $y:0\to\infty$ 即 $p:-a\to\infty$：

$$u=\frac{1}{\sqrt\pi}\left[3\int_{-\infty}^{-a}e^{-p^2}dp+\int_{-a}^{\infty}e^{-p^2}dp\right].$$

**第 3 步：用偶性翻成"从 0 出发"。** 令 $I=\int_0^a e^{-p^2}dp$，则

$$\int_{-\infty}^{-a}e^{-p^2}dp=\int_a^{\infty}e^{-p^2}dp=\frac{\sqrt\pi}{2}-I,\qquad
\int_{-a}^{\infty}e^{-p^2}dp=\frac{\sqrt\pi}{2}+I.$$

**第 4 步：代入。**

$$u=\frac{1}{\sqrt\pi}\left[3\left(\frac{\sqrt\pi}{2}-I\right)+\left(\frac{\sqrt\pi}{2}+I\right)\right]=\frac{1}{\sqrt\pi}\big[2\sqrt\pi-2I\big]=2-\frac{2I}{\sqrt\pi}.$$

即

$$u(x,t)=2-\mathrm{Erf}\!\left(\frac{x}{\sqrt{4\kappa t}}\right).$$

**核对**：$x\to+\infty$ 时 $\mathrm{Erf}\to1$，$u\to1$ ✓（右半初值 1）；$x\to-\infty$ 时 $\mathrm{Erf}\to-1$，$u\to3$ ✓；$x=0$ 时 $u=2$，正好是左右初值的平均 $(1+3)/2$ ✓——原点离两半等距，热核权重各半。$t\to0^+$ 且 $x\ne0$ 时 $a\to\pm\infty$，还原阶跃 ✓。

**例 4.3（Page 57）线性初值：热核不改"稳态"**

$$\begin{cases}u_t-\dfrac14u_{xx}=0\\ u(x,0)=2x\end{cases}$$

**注意**：方程是 $u_t=\dfrac14u_{xx}$，所以这里 $\kappa=\dfrac14$，$4\kappa t=t$，热核变成 $S=\dfrac{1}{\sqrt{\pi t}}e^{-(x-y)^2/t}$。**别把 $\kappa$ 当 1 硬套**。

**第 1 步：套卷积，换元 $p=\dfrac{y-x}{\sqrt{4\kappa t}}=\dfrac{y-x}{\sqrt{t}}$。** 则 $y=x+\sqrt{t}\,p$，$dy=\sqrt{t}\,dp$：

$$u=\frac{1}{\sqrt\pi}\int_{-\infty}^{\infty}\big(2x+2\sqrt{t}\,p\big)e^{-p^2}dp
=\frac{2x}{\sqrt\pi}\underbrace{\int_{-\infty}^{\infty}e^{-p^2}dp}_{=\sqrt\pi}+\frac{2\sqrt{t}}{\sqrt\pi}\underbrace{\int_{-\infty}^{\infty}p\,e^{-p^2}dp}_{=0\ (\text{奇函数在对称区间})}.$$

**第 2 步：得 $u(x,t)=2x$。**

**更省事的解法**（考试这么写就够）：$u=2x$ 满足 $u_t=0$、$u_{xx}=0$，方程成立；初值也成立；由唯一性即得。讲义用热核硬算，是为了演示"卷积保留线性函数"。

**为什么**：$2x$ 的 $u_{xx}=0$，它是热方程的一个稳态解（随时间不变）；热核是加权平均，平均一个线性函数还是它自己。**记住这个对比**：$u(x,0)=2x$（整直线）是稳态，热核不动它；$u(x,0)=x^2$ 不是稳态，热核会把它抬成 $x^2+2\kappa t$（这个结论在第 4 章习题里会证）。

**例 4.4（Page 59）指数初值：配方法的标准流程**

$$\begin{cases}u_t=\kappa u_{xx}\\ u(x,0)=e^{3x}\end{cases}$$

**第 1 步：套卷积。**

$$u=\frac{1}{\sqrt{4\pi\kappa t}}\int_{-\infty}^{\infty}e^{-\frac{(x-y)^2}{4\kappa t}}\,e^{3y}\,dy.$$

**第 2 步：把两个指数合并，然后配方。** 指数部分是

$$-\frac{(x-y)^2}{4\kappa t}+3y=\frac{-y^2+2xy-x^2+12\kappa t\,y}{4\kappa t}=\frac{-y^2+\big(2x+12\kappa t\big)y-x^2}{4\kappa t}.$$

对 $y$ 配方：把 $-y^2+(2x+12\kappa t)y$ 写成 $-\big(y-(x+6\kappa t)\big)^2+(x+6\kappa t)^2$，于是分子为

$$-\big(y-x-6\kappa t\big)^2+(x+6\kappa t)^2-x^2=-\big(y-x-6\kappa t\big)^2+12\kappa t\,x+36\kappa^2t^2.$$

除以 $4\kappa t$：

$$-\frac{(x-y)^2}{4\kappa t}+3y=-\frac{\big(y-x-6\kappa t\big)^2}{4\kappa t}+3x+9\kappa t.$$

> 讲义这一步只给了结果，配方的中间展开被省略了（**讲义跳步**），上面就是补全。

**第 3 步：换元 $p=\dfrac{y-x-6\kappa t}{\sqrt{4\kappa t}}$。** 后面的常数因子提出来，剩下的就是标准高斯积分：

$$u=\frac{e^{3x+9\kappa t}}{\sqrt\pi}\int_{-\infty}^{\infty}e^{-p^2}dp=e^{3x+9\kappa t}.$$

**答案**：$u(x,t)=e^{3x+9\kappa t}$。

**核对**：$u_t=9\kappa u$，$u_{xx}=9u$，所以 $u_t-\kappa u_{xx}=9\kappa u-9\kappa u=0$ ✓；$t=0$ 时还原 $e^{3x}$ ✓。

**速算法（值得记住）**：初值 $e^{\alpha x}$ 的解是 $e^{\alpha x+\kappa\alpha^2 t}$——把 $\alpha$ 代进去，$\partial_x^2$ 给 $\alpha^2$，于是 $u_t=\kappa\alpha^2u$，解出指数增长 $\kappa\alpha^2 t$。本题 $\alpha=3$，所以是 $9\kappa t$，**不是** $3\kappa t$。

### 4.4 半直线：奇延拓与偶延拓（边界条件怎么处理）

**它解决什么问题**。杆只从 $x=0$ 往右延伸，或者只从 $x=0$ 往左（总之只有半条线），端点多了一个边界条件。整直线公式 (4.1) 需要整条线的初值，半直线没有。**办法是照镜子**：把真实杆的初值"镜像"到不存在的另一半去，凑出一条无限长杆，用 (4.1) 算出答案，再只取真实的那一半。镜子里那个"像"要取同号还是反号，由边界条件决定——这就是奇延拓与偶延拓。

**（一）Dirichlet 边界（端点温度钉死为 0）→ 奇延拓**

**问题**：

$$\begin{cases}u_t=\kappa u_{xx},&x>0,\ t>0\\ u(x,0)=\varphi(x),&x>0\\ u(0,t)=0,&t>0\end{cases}$$

**步骤清单**：

1. 把 $\varphi$ 奇延拓到整条线：

$$\varphi_{\text{odd}}(x)=\begin{cases}\varphi(x),&x>0\\-\varphi(-x),&x<0\end{cases}$$

2. 用整直线公式解：$u(x,t)=\displaystyle\int_{-\infty}^{\infty}S(x-y,t)\varphi_{\text{odd}}(y)\,dy$。
3. 限制回 $x>0$（真实杆上），记 $v(x,t)=u(x,t)$。
4. 化简成"只对 $0$ 到 $\infty$ 积分"的形式：$y<0$ 那段令 $y=-s$ 翻到正半轴。

**推导（讲义 Page 59–60）**：

$$v=\underbrace{\int_{-\infty}^{0}S(x-y,t)\big[-\varphi(-y)\big]dy}_{\text{镜像段}}+\underbrace{\int_0^{\infty}S(x-y,t)\varphi(y)dy}_{\text{真实段}}.$$

镜像段令 $y=-s$：$dy=-ds$，$y=-\infty\mapsto s=+\infty$，$y=0\mapsto s=0$，所以

$$-\int_{-\infty}^{0}S(x-y,t)\varphi(-y)dy=-\int_{\infty}^{0}S(x+s,t)\varphi(s)(-ds)=-\int_0^{\infty}S(x+s,t)\varphi(s)\,ds.$$

合并：

$$\boxed{v(x,t)=\int_0^{\infty}\big[S(x-y,t)-S(x+y,t)\big]\varphi(y)\,dy}$$

展开成显式核：

$$v(x,t)=\frac{1}{\sqrt{4\pi\kappa t}}\int_0^{\infty}\left[e^{-\frac{(x-y)^2}{4\kappa t}}-e^{-\frac{(x+y)^2}{4\kappa t}}\right]\varphi(y)\,dy.$$

> 讲义笔误：Page 60 中间一行把两支之间的减号印成了加号，下一行又变回减号。以**减号**为准（加号会让 $v(0,t)\ne0$）。

**为什么 $v(0,t)=0$（讲义 Page 60 的 Note，这是全部秘密）**：$S$ 关于第一个变量是偶函数，$\varphi_{\text{odd}}$ 是奇函数，所以被积函数 $y\mapsto S(x-y,t)\varphi_{\text{odd}}(y)$ 是"偶×奇=奇"。更直接地：$x\to-x$ 时 $S(-x-y,t)=S(x+y,t)$，再对 $y\mapsto-y$ 换元并用 $\varphi_{\text{odd}}$ 的奇性，可得 $v(-x,t)=-v(x,t)$；取 $x=0$：$v(0,t)=-v(0,t)$，故 $v(0,t)=0$ ✓。

**几何图像**：真实杆旁边接一根"带着相反初值"的镜像杆，在 $x=0$ 处两杆温度永远互为相反数，加起来恒为 0——端点就"自动"被钉在 0℃ 了。

**例 4.5（Page 61–62）半直线，初值 1、端点 0**

$$\begin{cases}u_t=\kappa u_{xx},&x\ge0,\ t\ge0\\ u(x,0)=1,&x>0\\ u(0,t)=0,&t>0\end{cases}$$

**第 1 步：套半直线公式**（$\varphi\equiv1$）：

$$u=\frac{1}{\sqrt{4\pi\kappa t}}\int_0^{\infty}\left[e^{-\frac{(x-y)^2}{4\kappa t}}-e^{-\frac{(x+y)^2}{4\kappa t}}\right]dy.$$

**第 2 步：两支各做一次换元（讲义跳步，这里写清）**。第一支 $p=\dfrac{y-x}{\sqrt{4\kappa t}}$：$y=0\mapsto p=-\dfrac{x}{\sqrt{4\kappa t}}$，$y=\infty\mapsto p=\infty$。第二支 $q=\dfrac{x+y}{\sqrt{4\kappa t}}$：$y=0\mapsto q=\dfrac{x}{\sqrt{4\kappa t}}$，$y=\infty\mapsto q=\infty$。两支的 $dy$ 都是 $\sqrt{4\kappa t}\,d(\cdot)$，系数 $\dfrac{1}{\sqrt{4\pi\kappa t}}\cdot\sqrt{4\kappa t}=\dfrac{1}{\sqrt\pi}$：

$$u=\frac{1}{\sqrt\pi}\int_{-\frac{x}{\sqrt{4\kappa t}}}^{\infty}e^{-p^2}dp-\frac{1}{\sqrt\pi}\int_{\frac{x}{\sqrt{4\kappa t}}}^{\infty}e^{-q^2}dq.$$

**第 3 步：拆成"整段 + 残缺段"。** 记 $a=\dfrac{x}{\sqrt{4\kappa t}}$，$I=\int_0^{a}e^{-z^2}dz$：

$$\int_{-a}^{\infty}=\int_{-a}^{0}+\int_0^{\infty}=I+\frac{\sqrt\pi}{2}\quad(\text{用偶性}),\qquad
\int_{a}^{\infty}=\frac{\sqrt\pi}{2}-I.$$

**第 4 步：相减。**

$$u=\frac{1}{\sqrt\pi}\Big[I+\frac{\sqrt\pi}{2}\Big]-\frac{1}{\sqrt\pi}\Big[\frac{\sqrt\pi}{2}-I\Big]=\frac{2}{\sqrt\pi}I=\mathrm{Erf}\!\left(\frac{x}{\sqrt{4\kappa t}}\right).$$

**答案**：$u(x,t)=\mathrm{Erf}\!\left(\dfrac{x}{\sqrt{4\kappa t}}\right)$。

**核对**：$x\to0^+$ 时 $u\to0$ ✓（端点 0℃）；$x\to\infty$ 时 $u\to1$ ✓（远处还没被冰水"察觉"）；$t\to0^+$ 且 $x>0$ 固定时 $a\to\infty$，$u\to1$ ✓。数值：$\kappa=\frac14$、$t=1$、$x=1$ 时 $a=1$，$u=\mathrm{Erf}(1)\approx0.8427$。

**例 4.6（Page 62）端点非齐次：先"削"成齐次**

$$\begin{cases}u_t=\kappa u_{xx},&x>0\\ u(x,0)=0,&x>0\\ u(0,t)=1,&t>0\end{cases}$$

**第 1 步：平移掉常数。** 令 $v(x,t)=u(x,t)-1$（因为常数 1 的偏导全是 0，所以它也是方程的解）。则

$$v_t=\kappa v_{xx},\qquad v(x,0)=0-1=-1,\qquad v(0,t)=1-1=0.$$

**第 2 步：$v$ 是"齐次边界 + 常数初值 $-1$"的问题**，套例 4.5 的结果乘 $-1$：

$$v(x,t)=-\mathrm{Erf}\!\left(\frac{x}{\sqrt{4\kappa t}}\right).$$

**第 3 步：加回去。**

$$u(x,t)=1-\mathrm{Erf}\!\left(\frac{x}{\sqrt{4\kappa t}}\right).$$

**核对**：$x\to0^+$ 时 $u\to1$ ✓（端点被钉在 1℃）；$x\to\infty$ 时 $u\to0$ ✓（远处仍是初始的 0℃）；$t\to0^+$ 且 $x>0$ 时 $u\to0$ ✓。

**和例 4.5 的互补关系**（本文补充，很有用）：例 4.5 是"初值 1、端点 0"，本题是"初值 0、端点 1"。两题的解相加恒等于 1。原因是常数 1 是热方程的稳态解，而两题的数据（初值 + 边界值）加起来正好给出这个稳态问题的数据。所以答案必须满足 $\mathrm{Erf}+[1-\mathrm{Erf}]=1$ ✓。

**（二）Neumann 边界（端点绝热）→ 偶延拓**

**问题**：$u_x(0,t)=0$。物理含义是端点绝热，热流为零（$q=-\lambda u_x=0$），热量走到端点会"弹回来"。

**公式**：把上面的推导重做一遍，只有两处不同——延拓**不带负号**，两支**相加**：

$$\boxed{w(x,t)=\int_0^{\infty}\big[S(x+y,t)+S(x-y,t)\big]\varphi(y)\,dy}$$

即

$$w(x,t)=\frac{1}{\sqrt{4\pi\kappa t}}\int_0^{\infty}\left[e^{-\frac{(x+y)^2}{4\kappa t}}+e^{-\frac{(x-y)^2}{4\kappa t}}\right]\varphi(y)\,dy.$$

**推导**（讲义 Page 62–63）：$\varphi_{\text{even}}(x)=\varphi(-x)\ (x<0)$，镜像段令 $y=-s$ 时出现两次负号（$\varphi$ 不带符号、$dy=-ds$ 带一次），两次负号与积分限的翻转抵消，最终得到 $+\int_0^\infty S(x+s,t)\varphi(s)ds$，与真实段同号相加。

**为什么 $w_x(0,t)=0$**：$S$ 偶、$\varphi_{\text{even}}$ 偶，所以 $w(x,t)$ 关于 $x$ 是偶函数：$w(-x,t)=w(x,t)$。两边对 $x$ 求导并令 $x=0$：$-w_x(0,t)=w_x(0,t)$，故 $w_x(0,t)=0$ ✓。

**几何图像**：镜像杆的初值与真实杆**同号**，在 $x=0$ 处两条温度曲线接成一条光滑的偶函数，顶点处斜率必为零——斜率零就是"没有热流"，正是绝热。

**对偶表（背这张表就够）**：

| | 边界条件 | 物理含义 | 延拓 | 两支符号 | 端点行为 |
| --- | --- | --- | --- | --- | --- |
| 奇延拓 | $v(0,t)=0$ | Dirichlet，温度钉死 | $\varphi_{\text{odd}}=-\varphi(-x)$ | $S(x-y)-S(x+y)$ | 温度恒为 0 |
| 偶延拓 | $w_x(0,t)=0$ | Neumann，绝热 | $\varphi_{\text{even}}=+\varphi(-x)$ | $S(x-y)+S(x+y)$ | 热流恒为 0 |

**速记**：**值是 0 用奇，导数是 0 用偶**。记忆钩子：奇函数在原点必为 0（所以钉住"值"）；偶函数在原点导数为 0（所以钉住"导数"）。

### 4.5 半直线上的波动方程（奇延拓）

**它解决什么问题**。一根半无限长的弦，端点固定，给初位移和初速度，求各点各时刻的位移。波动方程不能直接用整直线答案，因为端点会把波"反射"回来；而反射有没有反相，取决于端点条件。和扩散相比，这里必须**分两段**：波还没到端点（$x>ct$）与波已经到了端点（$0<x<ct$）。

**回顾工具**：整直线的 d'Alembert 公式（前面章节给的）

$$u(x,t)=\frac12\big[\varphi(x+ct)+\varphi(x-ct)\big]+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(s)\,ds,$$

其中 $\varphi$ 是初位移、$\psi$ 是初速度、$c$ 是波速（m/s）。它的物理含义：$x$ 处的扰动只来自初始数据依赖区间 $[x-ct,x+ct]$。

**问题**：

$$\begin{cases}v_{tt}=c^2v_{xx},&0<x<\infty\\ v(x,0)=\varphi(x),\quad v_t(x,0)=\psi(x),&x>0\\ v(0,t)=0,&x=0\end{cases}$$

**情形 A：$x>ct$（依赖区间还没碰到端点）**。镜像区根本不在依赖区间里，直接用 d'Alembert：

$$v(x,t)=\frac12\big[\varphi(x+ct)+\varphi(x-ct)\big]+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(s)\,ds.$$

**情形 B：$0<x<ct$（依赖区间越过了 $x=0$，看见了镜像）**。这一步值得慢慢做，它是本节的骨架：

**第 1 步：把初值奇延拓，然后套 d'Alembert。**

$$v=\frac12\big[\varphi_{\text{odd}}(x+ct)+\varphi_{\text{odd}}(x-ct)\big]+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi_{\text{odd}}(s)\,ds.$$

**第 2 步：把 $\varphi_{\text{odd}}$ 翻译回 $x>0$ 上的 $\varphi$。** 因为 $x>0,\ ct>0$，所以 $x+ct>0$，故 $\varphi_{\text{odd}}(x+ct)=\varphi(x+ct)$；而 $x-ct<0$，故

$$\varphi_{\text{odd}}(x-ct)=-\varphi\big(-(x-ct)\big)=-\varphi(ct-x).$$

**第 3 步：积分段换元（讲义跳步，最容易错的一步）。** 把区间拆成 $[x-ct,0]\cup[0,x+ct]$，前一段用 $s\mapsto-s$：

$$\int_{x-ct}^{0}\psi_{\text{odd}}(s)\,ds\ \overset{s=-u}{=}\ \int_{ct-x}^{0}\big(-\psi(u)\big)(-du)=\int_{ct-x}^{0}\psi(u)\,du=-\int_0^{ct-x}\psi(s)\,ds.$$

（$\psi_{\text{odd}}(-u)=-\psi(u)$、$ds=-du$，两个负号相乘为正；上下限从 $[x-ct,0]$ 变成 $[ct-x,0]$，最后那个负号来自区间方向。）

**第 4 步：合并。**

$$\int_{x-ct}^{x+ct}\psi_{\text{odd}}=\int_0^{x+ct}\psi-\int_0^{ct-x}\psi=\int_{ct-x}^{ct+x}\psi(s)\,ds.$$

**得到情形 B**：

$$\boxed{v(x,t)=\frac12\big[\varphi(x+ct)-\varphi(ct-x)\big]+\frac{1}{2c}\int_{ct-x}^{ct+x}\psi(s)\,ds,\qquad 0<x<ct.}$$

**直觉**：那个 $-\varphi(ct-x)$ 就是"反射波带着反号回来"。端点固定为零，波打到端点反射时**波形反相**（正峰变负峰）——这就是"奇反射"的名字来源。

**对照：偶延拓（端点自由，$u_x(0,t)=0$）**（讲义 Page 65）。同样分两段，但镜像项取正号、积分段取正号：

情形 A（$0<x<ct$）：

$$u=\frac12\big[\varphi(x+ct)+\varphi(ct-x)\big]+\frac{1}{2c}\left[\int_0^{ct-x}\psi(s)ds+\int_0^{x+ct}\psi(s)ds\right].$$

情形 B（$x>ct$）：退回 d'Alembert 原式。

**两处符号对照**：

| | 奇延拓（$v(0,t)=0$） | 偶延拓（$u_x(0,t)=0$） |
| --- | --- | --- |
| $\varphi$ 的镜像项 | $-\varphi(ct-x)$（反相） | $+\varphi(ct-x)$（同相） |
| $\psi$ 的积分 | $\displaystyle\int_{ct-x}^{ct+x}$（净通量相减） | $\displaystyle\int_0^{ct-x}+\int_0^{x+ct}$（净通量相加） |
| 反射波 | 反相 | 同相 |

**为什么偶延拓是两段相加**：$\psi_{\text{even}}$ 是偶函数，$\int_{x-ct}^{0}\psi_{\text{even}}=\int_0^{ct-x}\psi$（没有负号），所以整段积分等于两段之和。**这一个符号的差别，就是"反射波反相"与"反射波同相"的全部代数来源。**

**例 4.7（Page 67–68，习题 5）半无限弦，整体初值为 1、端点突然钉成 0**

$$\begin{cases}u_{tt}=4u_{xx},&0<x<\infty,\ t>0\\ u(0,t)=0\\ u(x,0)\equiv1,\quad u_t(x,0)\equiv0\end{cases}$$

**第 1 步：认出 $c$ 和特征线。** $u_{tt}=4u_{xx}=(2)^2u_{xx}$，所以 $c=2$（m/s）。特征线是 $x\pm2t=$ 常数，分界在 $x=2t$。

**第 2 步：$x>2t$ 段（波还没到端点）。** 依赖区间 $[x-2t,x+2t]$ 全在 $x>0$ 内，直接用 d'Alembert。$\varphi\equiv1$、$\psi\equiv0$：

$$u=\frac12(1+1)+0=1.$$

**第 3 步：$x<2t$ 段（依赖区间越过端点）。** 用奇延拓，$\varphi_{\text{odd}}$ 在 $x<0$ 取 $-1$。$\varphi(x+2t)=1$（正半轴），$\varphi_{\text{odd}}(x-2t)=-1$（负半轴），$\psi$ 项为零：

$$u=\frac12\big[1+(-1)\big]+0=0.$$

**答案**：

$$u(x,t)=\begin{cases}1,&x>2t\\0,&x<2t\end{cases}$$

**奇点**：沿直线 $x=2t$，解从 1 跳到 0，导数无穷大（激波型间断）。讲义原句："the solution has a singularity along the line $x=2t$"。

**物理**：初始整根弦都是位移 1，但端点在 $t>0$ 时被钉在 0——这个"归零的扰动"以速度 $c=2$ 从端点向外跑，跑到哪儿，哪儿就从 1 掉成 0。所以波前就是 $x=2t$，其上解不连续。$\dfrac{x}{t}=2=c$ 正是扰动传播的速度。

### 4.6 本章自检与常见错误

**自检清单**（做完一道扩散/波动题，逐条过）：

1. 我写的是 $\kappa$ 还是 $k$？和讲义的字母对上号了吗？方程里的系数是不是真的等于 $\kappa$（比如 $u_t-\frac14u_{xx}=0$ 时 $\kappa=\frac14$）？
2. 热核分母是 $\sqrt{4\pi\kappa t}$、指数是 $4\kappa t$ 吗？（两个地方都有 $4\kappa t$，缺一不可）
3. 换元后**积分限**跟着换了吗？下限换上限容易漏符号。
4. 结果是 Erf 还是 $\frac12$Erf？——$\frac{1}{\sqrt\pi}\int_0^z=\frac12\mathrm{Erf}(z)$，少了一半是最常见的失分点。
5. 半直线的积分是从 $0$ 到 $\infty$ 吗？（不该再写 $-\infty$，镜像已经折叠进去）
6. 边界条件验了吗？Dirichlet 验 $x=0$ 的值，Neumann 验 $x=0$ 的导数。
7. 波动方程分两段了吗？$x>ct$ 与 $x<ct$ 的公式不同。
8. 扩散的"极限"问清了吗？让 $x\to\infty$ 与让 $t\to\infty$ 的答案完全不同。

**十个高频错误**（按危害排序）：

**① 奇偶延拓和边界条件配反。** 记牢：**$u(0,t)=0$（Dirichlet，钉住值）→ 奇延拓、两支相减**；**$u_x(0,t)=0$（Neumann，绝热）→ 偶延拓、两支相加**。配反了，$x\to0$ 的极限直接错，答案差一个 Erf 的符号。

**② 半直线还写成从 $-\infty$ 积分。** 公式里的积分从 $0$ 起，是因为 $y<0$ 的部分已经被"折叠"进那两支里了。再写回 $-\infty$ 就是重复计算。

**③ Erf 系数丢 $\frac12$。** $\frac{2}{\sqrt\pi}\int_0^z=\mathrm{Erf}(z)$，而 $\frac{1}{\sqrt\pi}\int_0^z=\frac12\mathrm{Erf}(z)$。另外 $\mathrm{Erf}(-z)=-\mathrm{Erf}(z)$，看到 $-\frac12\mathrm{Erf}\left(\frac{-l-x}{\sqrt{4\kappa t}}\right)$ 要主动翻成正号，别停在那儿。

**④ 把 $\kappa$ 当 1。** 例 4.3 里 $u_t-\frac14u_{xx}=0$，$\kappa=\frac14$，$4\kappa t=t$，热核才是 $\frac{1}{\sqrt{\pi t}}e^{-(x-y)^2/t}$。**每一步都问一句"这里的 $4\kappa t$ 到底等于什么"。**

**⑤ 波动方程的"周期平移"和"奇偶翻转"顺序搞反**（有限区间问题里尤其致命）。对任意 $y$，先把 $y$ **平移**到基本区间里（减整数个周期），**再**看正负决定是否乘 $-1$。顺序反了必错。例：$\varphi_{\text{ext}}\left(\frac83\right)$ 先减 $2$ 得 $\frac23$（正），用 $\varphi$；$\varphi_{\text{ext}}\left(\frac{15}{4}\right)$ 减 $4$ 得 $-\frac14$（负），用 $-\varphi\left(\frac14\right)$。

**⑥ $\psi$ 积分别硬凑"半周期对称"。** 周期 2 的奇延拓，$\psi_{\text{ext}}$ 只有"周期 2"和"奇"两条性质，**不满足** $\psi_{\text{ext}}(y+1)=-\psi_{\text{ext}}(y)$。正确关系是 $\psi_{\text{ext}}(y+1)=-\psi_{\text{ext}}(1-y)$。最稳的算法：定义累积函数 $F(y)=\int_0^y\psi_{\text{ext}}$，先证 $F$ 偶且周期 2，再拿 $F$ 的两个值相减。

**⑦ 有界性用得不合条件。** 整直线问题里，$e^{\lambda x}$ 当 $x\to\infty$ 发散的前提是 $\operatorname{Re}s>0$（Laplace 变换的收敛域）；热方程里"无穷远有界"是物理前提，不是数学自动给的。

**⑧ 扩散的"稳态"判断错。** $u\equiv$ 常数、$u=2x$（整直线）是稳态，热核不动它们；但**半直线上**常数初值 + 端点 0 就**不是**稳态——端点会把常数"拉下来"，解是 Erf。别把整直线的直觉搬到半直线。

**⑨ 极限的先后顺序。** 同样是扩散问题：例 4.1（方波）固定 $x$、$t\to\infty$ 时 $u\to0$（有限热量摊到无限长线）；例 4.5 固定 $t$、$x\to\infty$ 时 $u\to1$，但固定 $x$、$t\to\infty$ 时 $u\to0$。写"最终温度"之前先问清是让哪个变量跑向无穷。

**⑩ 指数配方的符号。** 例 4.4 里 $-\frac{(x-y)^2}{4\kappa t}+3y$ 配方后是 $-\frac{(y-x-6\kappa t)^2}{4\kappa t}+3x+9\kappa t$。$6\kappa t$ 和 $9\kappa t$ 两个数都来自"$3$ 的一半"和"$3$ 的平方"：$3y$ 的系数是 3，配出 $(y-x-6\kappa t)$ 的 $6\kappa t=2\times3\kappa t$，常数项 $9\kappa t=(3)^2\kappa t$。**幂增大 $=$ 系数平方，这是速算法，也是检查法。**

**一句话总结这一章**：扩散方程的解 = "初值被热核加权平均"；半直线 = "给初值照个镜子，镜里的像取反号还是同号由边界条件决定"；波动方程的半直线 = "分两段，看依赖区间有没有碰到端点"。

## 5. 第 5 章 带源的扩散方程（非齐次）

先交代三个读这一部分必须记住的约定。

**页码**：本文的 Page n 一律指 PDF 第 n 页；讲义印刷页码 = PDF 页 − 4（第 5、6 章按此换算）。第 7 章的页码沿用讲义原编号（该章材料里「讲义页」与「PDF 页」编号相同），照抄材料标注即可。

**符号**：$u(x,t)$ 里的 $x$ 是空间坐标（单位：长度，如米），$t$ 是时间（单位：秒）。这两个字母在这门课里角色固定，不能互换——方程对 $t$ 是一阶、对 $x$ 是二阶，所以扩散问题只需要**一个**初始条件（$t=0$ 时刻的温度分布），这一点与后面波动方程要两个初始条件形成对照。$k>0$（有的书写成 $\kappa$）是**扩散率（diffusivity）**，单位是「长度²/时间」，不是热导率。第 6 章会出现 $c$，那是**波速**（长度/时间），两者不能混。

**字母复用**：本章 $k$ 专指扩散率；但后面（第 8 章）讲分离变量时，同一门课又用 $k$ 表示分离常数，还常用 $\lambda,\mu$。看到 $k$ 先看它紧跟的是 $u_{xx}$（系数）还是 $X''$（分离常数），别把两个 $k$ 当成一个东西。

---

### 5.1 源项怎么进方程

**它解决什么问题（生活化类比）**：第 4 章的扩散方程只管「一杯热水自己怎么变凉」——初始温度摆在那里，之后靠扩散自己抹平。第 5 章要管的是「屋里本来有初始温度，暖气片还一直在烧」：温度既从初值出发慢慢摊开，又不断被外界注入或抽走。前者是初值问题，后者是**源项（source term）**。

严格的问题提法是（讲义 (5.1)–(5.2)，Page 72 前后）：

$$
\begin{cases}
u_t-ku_{xx}=f(x,t), & -\infty<x<\infty,\quad 0<t<\infty,\\[2pt]
u(x,0)=\varphi(x), & -\infty<x<\infty .
\end{cases}
$$

逐项说明：

- $u(x,t)$：杆在位置 $x$、时刻 $t$ 的温度；
- $\varphi(x)$：**初始温度分布**，只依赖 $x$，不依赖 $t$；
- $f(x,t)$：**热源密度**，$f>0$ 表示加热、$f<0$ 表示吸热（制冷），单位是「温度/时间」；
- $k>0$：扩散率，决定热量摊开得快慢。

方程写成 $u_t-ku_{xx}=f$ 而不是 $u_t=ku_{xx}+f$，只是为了把「微分算子」整体摆到左边，方便后面写成算子形式。两种写法完全等价，做题时用哪个顺手用哪个。

**为什么可以叠加**：方程关于 $u$ 是线性的，右端 $(f,\varphi)$ 也以线性方式进入。于是

$$
\text{源} = \text{无数个瞬时小源之和}\ \Longrightarrow\ \text{解} = \text{每个瞬时小源单独产生的解之和}.
$$

这条「拆开再相加」的合法性，正是下一节 Duhamel 原理的全部内容。此处先接受，后面会证明。

**齐次情形回顾（$f=0$，第 4 章结果）**：

$$
u(x,t)=\int_{-\infty}^{\infty}S(x-y,t)\varphi(y)\,dy,\qquad
S(x,t)=\frac{1}{\sqrt{4\pi kt}}\,e^{-\frac{x^{2}}{4kt}}\quad(t>0).
$$

$S$ 叫**热核（heat kernel）**，有时也叫基本解。它有三个必须背下来的性质：

1. **归一化**：$\displaystyle\int_{-\infty}^{\infty}S(x,t)\,dx=1$（对每个 $t>0$）。这条决定了「常数源积分出来还是常数」。
2. **半群性**：先扩散 $t$ 再扩散 $s$ 等于扩散 $t+s$，即 $\rho(t)\rho(s)=\rho(t+s)$，其中 $\rho(t)$ 表示「用 $S(\cdot,t)$ 做卷积」这个算子。
3. **趋于 δ**：$t\to0^{+}$ 时 $S(\cdot,t)$ 是恒等逼近，$\displaystyle\lim_{t\to0^+}\int S(x-y,t)\varphi(y)\,dy=\varphi(x)$。

**非齐次的目标公式**（讲义先「猜」再验证，Page 72）：

$$
u(x,t)=\underbrace{\int_{-\infty}^{\infty}S(x-y,t)\varphi(y)\,dy}_{u_1:\ \text{初值自己扩散}}
+\underbrace{\int_0^t\int_{-\infty}^{\infty}S(x-y,t-s)f(y,s)\,dy\,ds}_{u_2:\ \text{源的时间累积}} .
$$

一句话读法：在时刻 $s$、位置 $y$ 注入的热量 $f(y,s)\,dy\,ds$，到时刻 $t$ 已经扩散了 $t-s$ 这么久，于是按权重 $S(x-y,\,t-s)$ 分摊到 $x$ 处；把所有 $s\in[0,t]$、所有 $y$ 加起来，就是源项的总贡献。

注意这里的**时间变量是 $t-s$**，不是 $t$。这是全章最容易写错的地方，下一节专门解释。

一个马上能用的直觉检查：若 $f\equiv C$ 是常数、$\varphi\equiv0$，则空间积分把热核归一成 1，解应为 $u=Ct$——单位时间加 $C$，$t$ 时间就是 $Ct$。这个结论后面例 5.1（$C=-1$）会严格算一遍。

---

### 5.2 Duhamel 原理（把源拆成无数个瞬时源）

**它解决什么问题（生活化类比）**：暖气不是「一次性烧到 $t$ 时刻」，而是从 $0$ 到 $t$ 每时每刻都在一小勺一小勺地加火。Duhamel 原理说：把每一勺火看成一个「瞬时点源」，它在那一瞬间相当于给杆一个初始温度分布，之后自己按齐次方程扩散；最后把所有瞬时源的后果叠加。这和 ODE 里解 $u'+Au=f$ 用的**常数变易法 / 积分因子**是同一回事。

**第一步：在 ODE 上把公式推出来。** 讲义用的模型是（讲义式 (5.3)）

$$
\frac{du}{dt}+Au(t)=f(t),\qquad u(0)=\varphi ,
$$

其中 $A$ 是一个常数（后面换成算子）。四个动作，一步都不能跳：

1. 两边乘积分因子 $e^{At}$：

$$
e^{At}u'(t)+Ae^{At}u(t)=e^{At}f(t)\ \Longrightarrow\ \frac{d}{dt}\big(e^{At}u(t)\big)=e^{At}f(t).
$$

2. 从 $0$ 到 $t$ 积分：

$$
e^{At}u(t)-u(0)=\int_0^t e^{As}f(s)\,ds .
$$

3. 用 $u(0)=\varphi$ 定常数：

$$
e^{At}u(t)=\varphi+\int_0^t e^{As}f(s)\,ds .
$$

4. 两边乘 $e^{-At}$：

$$
u(t)=e^{-At}\varphi+\int_0^t e^{-A(t-s)}f(s)\,ds .
$$

把 $S(t)=e^{-At}$ 记成「传播子」，就得到最紧凑的形式：

$$
\boxed{\,u(t)=S(t)\varphi+\int_0^t S(t-s)f(s)\,ds\,.}
$$

读法只有两句：$S(t)\varphi$ 是「没有源时初值自己演化 $t$ 时间」；$\int_0^tS(t-s)f(s)\,ds$ 是「$s$ 时刻的源先冻结成初值，再演化 $t-s$ 时间」。为什么是 $t-s$？因为源在 $s$ 时刻才出现，它能传播的时间只剩 $t-s$。写成 $S(t)$ 等于假设每个源都从 $t=0$ 开始传播，物理上就错了。

**第二步：搬到 PDE。** 把 $A$ 换成算子 $-k\partial_x^2$。验证一下：$u_t=ku_{xx}+f\iff u_t-ku_{xx}=f$，若令 $A=-k\partial_x^2$，则 $u_t+Au=u_t-ku_{xx}=f$，正好是 (5.1)。此时

$$
S(t)=e^{-At}=e^{kt\partial_x^2},
$$

而 $e^{kt\partial_x^2}$ 作用在 $\varphi$ 上恰好就是热核卷积：

$$
\rho(t)\varphi(x)=\int_{-\infty}^{\infty}S(x-y,t)\varphi(y)\,dy .
$$

逐项替换 ODE 公式，得到 PDE 版 Duhamel：

$$
u(x,t)=\rho(t)\varphi(x)+\int_0^t\rho(t-s)f(\cdot,s)\,ds
=\int S(x-y,t)\varphi(y)\,dy+\int_0^t\int S(x-y,t-s)f(y,s)\,dy\,ds .
$$

这就把上面的目标公式**推导**出来了，不再只是猜。讲义到这一步只写了一句 “the following solution is just a guess”，然后直接代回验证——它的逻辑是：算子类比给出候选，代回方程确认正确，再由第 7 章的唯一性保证这是唯一解。所以「先猜后验」不是耍赖，而是标准套路。

**第三步：为什么这个公式真的对（验证三步）。** 令 $u=u_1+u_2$。

- $u_1$ 是齐次解：由第 4 章直接得 $(u_1)_t-k(u_1)_{xx}=0$。
- 对 $u_2$ 求 $t$ 的偏导。积分上限含 $t$，必须用**莱布尼茨法则（Leibniz rule）**：

$$
\frac{d}{dt}\int_{a(t)}^{b(t)}g(y,t)\,dy=\int_{a(t)}^{b(t)}\partial_tg(y,t)\,dy+b'(t)\,g(b(t),t)-a'(t)\,g(a(t),t).
$$

这里 $a(t)=0$（导数为 0）、$b(t)=t$（导数为 1）、$g=S(x-y,t-s)f(y,s)$，于是

$$
\partial_tu_2=\int_0^t\int_{-\infty}^{\infty}\partial_tS(x-y,t-s)f(y,s)\,dy\,ds
+\int_{-\infty}^{\infty}S(x-y,0)f(y,t)\,dy .
$$

第一项里，热核自身满足热方程 $S_t=kS_{xx}$（这里二阶导是对 $x$ 求的），所以

$$
\int_0^t\int S_t f=k\,\partial_x^2\int_0^t\int Sf=k\,(u_2)_{xx}.
$$

第二项里，$t=0$ 时热核退化成狄拉克 δ：

$$
S(x-y,0)=\delta(x-y)\ \Longrightarrow\ \int_{-\infty}^{\infty}S(x-y,0)f(y,t)\,dy=f(x,t).
$$

合起来就是 $(u_2)_t-k(u_2)_{xx}=f(x,t)$。

- 初值：$u_2(x,0)=0$（积分上限为 0，积分为空），$u_1(x,0)=\varphi(x)$，故 $u(x,0)=\varphi(x)$。

代回验证通过，公式成立。

**第四步：为什么能这样叠加（半群性）。** 上一节提过 $\rho(t)\rho(s)=\rho(t+s)$：先扩散 $s$、再扩散 $t$，与一次扩散 $t+s$ 等价。这正是「源项可以按时刻切片再相加」的深层原因——每一片源在 $s$ 时刻注入后，只经历 $t-s$ 的扩散，而扩散算子对时间是可加的。用格林函数（Green's function）的语言说：$S(x-y,t-s)$ 是「在 $(y,s)$ 放一个单位点源、在 $(x,t)$ 观测」的响应，公式不过是把源分布对这个响应做加权求和。

**【步骤清单】扩散带源题的通用模板**

1. 写出热核 $S(x,t)=\dfrac{1}{\sqrt{4\pi kt}}e^{-x^2/(4kt)}$，特别检查归一化因子 $1/\sqrt{4\pi kt}$ 有没有丢。
2. 套公式：初值项 + 源项，源项里时间变量写 $t-s$。
3. 先算**内层空间积分**。若 $f=f(t)$ 不依赖 $y$，直接提出来，用 $\int S\,dy=1$。
4. 再算**外层时间积分** $\int_0^t(\cdots)ds$。
5. 求 $u_t$、$u_{xx}$ 代回原方程，并检查 $u(x,0)=\varphi(x)$。
6. 若题目要求物理解释，回到「温度/浓度随时间和位置怎么变」说一句。

**【两个容易踩的坑】**

- $S(x-y,0)$ **是 δ 不是普通函数**。不要试图把 $t=0$ 代进 $\frac{1}{\sqrt{4\pi kt}}e^{-x^2/(4kt)}$ 取极限，那个极限是「尖峰趋于无穷、宽度趋于零、积分为 1」的 δ 序列。
- 莱布尼茨法则的**边界项不能漏**。上式中 $\int S(x-y,0)f(y,t)\,dy=f(x,t)$ 这一项，正是源项 $f$ 的来源；漏掉它，你只能验出 $u_t=ku_{xx}$，与右边对不上。很多同学「验证不通过」就是漏了这一项。

---

### 5.3 例题完整解法

#### 例 5.1（讲义 Example，PDF Page 74）

**原题**：Solve the initial value problem by stating Duhamel's principle and using it（要求写全过程），并给出物理解释：

$$
u_t(x,t)-ku_{xx}(x,t)=-1\quad(t>0,\ x\in\mathbb R),\qquad u(x,0)=0\quad(x\in\mathbb R).
$$

**解**：初值为零，只剩源项。由 Duhamel 公式，

$$
u(x,t)=\int_0^t\int_{-\infty}^{\infty}S(x-y,t-s)\,(-1)\,dy\,ds .
$$

先算内层。作代换

$$
p=\frac{y-x}{\sqrt{4k(t-s)}},\qquad dy=\sqrt{4k(t-s)}\,dp ,
$$

则 $y$ 从 $-\infty$ 到 $+\infty$ 对应 $p$ 从 $-\infty$ 到 $+\infty$，且

$$
\frac{(x-y)^2}{4k(t-s)}=p^2,\qquad
S(x-y,t-s)\,dy=\frac{1}{\sqrt{4\pi k(t-s)}}e^{-p^2}\sqrt{4k(t-s)}\,dp=\frac{1}{\sqrt{\pi}}e^{-p^2}dp .
$$

于是

$$
\int_{-\infty}^{\infty}S(x-y,t-s)\,dy=\frac{1}{\sqrt{\pi}}\int_{-\infty}^{\infty}e^{-p^2}dp=\frac{1}{\sqrt{\pi}}\cdot\sqrt{\pi}=1 .
$$

代回：

$$
u(x,t)=\int_0^t(-1)\cdot1\,ds=-t .
$$

**答案**：$u(x,t)=-t$。

**核对**：$u_t=-1$，$u_{xx}=0$，$u_t-ku_{xx}=-1$ ✓；$u(x,0)=0$ ✓。

**物理解释**：细杆初始温度为 $0^\circ$C，整个杆上有一个恒定强度的「吸热源」（$f=-1$）。热量被均匀抽走，所以温度随时间线性下降，且处处相同（源与位置无关，热核又把空间均匀化），降温速率与扩散率 $k$ 无关——扩散只负责摊平，不负责总量。

#### 例 5.2（讲义 Example，PDF Page 75）

**原题**：Use Duhamel's principle to solve

$$
u_t(x,t)-\tfrac14u_{xx}(x,t)=t\quad(t>0,\ x\in\mathbb R),\qquad u(x,0)=0 .
$$

**解**：这里 $k=\frac14$，源 $f(y,s)=s$ 只依赖时间。内层仍是

$$
\int_{-\infty}^{\infty}S(x-y,t-s)\,dy=1 ,
$$

（$k$ 的具体值不影响归一化，只要 $k>0$。）于是

$$
u(x,t)=\int_0^t s\,ds=\frac{t^2}{2}.
$$

**答案**：$u(x,t)=t^2/2$。

**核对**：$u_t=t$，$u_{xx}=0$，$u_t-\frac14u_{xx}=t$ ✓；$u(x,0)=0$ ✓。

> 讲义此处把核写成 $S(x-y,t-s)=\frac12e^{-(x-y)^2/[4k(t-s)]}$，**漏了 $1/\sqrt{4\pi k(t-s)}$**。按上下文它用的就是标准热核；若真取 $\frac12e^{\cdots}$，内层积分不为 1，答案也就不会是 $t^2/2$。做题时以标准热核为准，看到讲义这类笔误要在旁边标一下。

#### 例 5.3（讲义 Example，PDF Page 76）

**原题**：

$$
u_t(x,t)-\tfrac16u_{xx}(x,t)=t^2\quad(t>0,\ x\in\mathbb R),\qquad u(x,0)=0 .
$$

**解**：同样 $f=f(t)$，内层归一化为 1：

$$
u(x,t)=\int_0^t s^2\,ds=\frac{t^3}{3}.
$$

**答案**：$u(x,t)=t^3/3$。

**核对**：$u_t=t^2$，$u_{xx}=0$，$u_t-\frac16u_{xx}=t^2$ ✓。

**小结**：三道题是同一个模子——源不依赖 $x$ 时，内层积分为 1，答案只与 $t$ 有关，且等于 $\int_0^t f(s)\,ds$。特别地，$f=t^n$ 给出 $u=t^{n+1}/(n+1)$。检查答案最快的办法：求 $u_t$ 看是否等于 $f$、$u_{xx}$ 是否为 0。

#### 补充自检题（非讲义原题，供练手）

下面三道是我按同一模板自编的，只有 $f$ 的形式不同，用来检验你是否真的会用公式（不是讲义内容，做不出来请看回步骤清单）。

**自检 A**：$u_t-ku_{xx}=\cos t$，$u(x,0)=0$。

解：$u=\int_0^t\cos s\,ds=\sin t$。核对：$u_t=\cos t$，$u_{xx}=0$ ✓。

**自检 B**：$u_t-ku_{xx}=x$，$u(x,0)=0$。

这里源依赖 $x$ 但不依赖 $t$，内层积分仍为 1（$f(y,s)=y$ 可以提出外层？不行——它依赖 $y$，不能直接提）。正确做法：$\int S(x-y,t-s)\,y\,dy$ 是热核的一阶矩。改用「猜 + 验」更快：猜 $u=xt$，则 $u_t=x$，$u_{xx}=0$，方程成立，初值 $0$ ✓。所以 $u=xt$。

**自检 C**：$u_t-ku_{xx}=e^{-t}$，$u(x,0)=0$。

解：$u=\int_0^t e^{-s}ds=1-e^{-t}$。核对：$u_t=e^{-t}$，$u_{xx}=0$ ✓。

**一个重要反例提醒**：若源是 $f=\sin x$（依赖 $x$、不依赖 $t$），**不能**写成 $u=t\sin x$。因为 $u_t=\sin x$，$u_{xx}=-t\sin x$，代入左边得 $\sin x+kt\sin x\neq\sin x$。实际上正确解是

$$
u(x,t)=\int_0^t e^{-k(t-s)\cdot 1}\sin x\,ds=\sin x\cdot\frac{1-e^{-kt}}{k}.
$$

核对：$u_t=\sin x\,e^{-kt}$，$u_{xx}=-\sin x\cdot\frac{1-e^{-kt}}{k}$，于是 $u_t-ku_{xx}=\sin x\,e^{-kt}+\sin x(1-e^{-kt})=\sin x$ ✓，初值 $0$ ✓。这说明「源与 $t$ 无关」绝不等于「解就是 $t$ 乘源」——只有当源的空间二阶导为零（如 $f=x$、常数）时才有 $u=tf$。

---

### 5.4 本章自检与常见错误

**自检清单（做完一题逐条打勾）**

1. 热核归一化因子 $1/\sqrt{4\pi kt}$ 在不在？
2. 源项里的时间变量是不是 $t-s$？
3. 内层积分用的代换是不是 $p=(y-x)/\sqrt{4k(t-s)}$，$dy$ 有没有换成 $\sqrt{4k(t-s)}\,dp$？
4. 外层是不是 $\int_0^t$，上下限有没有写反？
5. 代回验证时，$u_t$ 是否用莱布尼茨法则算全（含边界项）？
6. 初值 $u(x,0)$ 是否为 $\varphi(x)$？

**常见错误**

1. **把源项写成 $S(x-y,t)$。** 物理上 $s$ 时刻的源只传播了 $t-s$，写成 $t$ 等于让每个源都从零时刻开始传播，直接错。
2. **丢了 $1/\sqrt{4\pi kt}$。** 丢了之后 $\int S\,dy\neq1$，「常数源给常数解」这条检验立刻失效。例 5.2 讲义自己就丢过，别跟着丢。
3. **把 $S(x-y,0)$ 当普通函数代入。** 它是 δ。验证时直接用筛选性质 $\int\delta(x-y)f(y)dy=f(x)$。
4. **漏掉莱布尼茨法则的边界项。** 边界项正是 $f(x,t)$ 的来源，漏了就无法还原方程。
5. **以为「源不依赖 $x$」就万事大吉。** 这只保证内层归一化为 1；若源依赖 $x$（如 $\sin x$），内层不是 1，必须老老实实算或者猜验。
6. **把 $f$ 的量纲当成 $u$ 的量纲。** $u_t-ku_{xx}=f$ 中 $[f]=[u]/[t]$；波动方程 $u_{tt}-c^2u_{xx}=f$ 中 $[f]=[u]/[t^2]$。量纲不对，常数一定记错了。
7. **初值项与源项互相污染。** 例 5.1 初值为零，就只剩源项；别把 $\varphi$ 也塞进源项积分里。
8. **忘了物理解释题要答「趋势」。** 题目问 physical interpretation 时，答案应包含：初始状态、源的作用（加热/吸热）、随时间与空间的变化趋势，最好加一句「与 $k$ 无关」之类的观察。

---

## 6. 第 6 章 带源的波动方程

### 6.1 与扩散的异同

**它解决什么问题（生活化类比）**：第 2 章的弦只受初始拨动，之后自由振动；第 6 章允许弦在振动的同时被外力一直推——比如一根弦上挂着很多小风扇，或者一根杆在声场里被持续激励。模型是

$$
\begin{cases}
u_{tt}-c^2u_{xx}=f(x,t), & x\in\mathbb R,\ t>0,\\[2pt]
u(x,0)=\varphi(x),\quad u_t(x,0)=\psi(x).
\end{cases}
$$

符号说明：$c>0$ 是**波速**（单位：长度/时间），它决定扰动的传播速度；$\varphi$ 是**初始位移**（initial deflection）；$\psi$ 是**初始速度**（initial velocity）；$f$ 是单位质量的外力/源，量纲为「加速度」，即 $[f]=[u]/[t^2]$。注意这里有两个初始条件（位移和速度），因为方程对 $t$ 是二阶；第 5 章的扩散方程对 $t$ 一阶，只要一个初值。

**齐次解回顾（达朗贝尔公式，第 2 章）**：

$$
u(x,t)=\frac12\big[\varphi(x+ct)+\varphi(x-ct)\big]+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(y)\,dy .
$$

**带源的目标公式（讲义结果，Page 77–78）**：

$$
u=\frac12\big[\varphi(x+ct)+\varphi(x-ct)\big]
+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(y)\,dy
+\frac{1}{2c}\int_0^t\int_{x-c(t-s)}^{x+c(t-s)}f(y,s)\,dy\,ds .
$$

最后一项常写成 $\dfrac{1}{2c}\iint_{\Delta}f$，其中积分区域是以 $(x,t)$ 为顶点、向上（$s$ 减小方向）开口的**特征三角形（characteristic triangle）**：

$$
\Delta=\{(y,s):\ 0<s<t,\ |y-x|<c(t-s)\}.
$$

**与扩散的本质差别**（这张对照表要记住，第 7 章还会用到）：

| 对比项 | 扩散（第 5 章） | 波动（第 6 章） |
|---|---|---|
| 方程 | $u_t-ku_{xx}=f$ | $u_{tt}-c^2u_{xx}=f$ |
| 时间阶数 | 一阶，需 1 个初值 | 二阶，需 2 个初值 |
| 扰动传播速度 | 无限快（热核处处非零） | 有限，$\le c$ |
| 源的积分区域 | 全空间 $(-\infty,\infty)$ | 特征三角形 $\Delta$ |
| 极值原理 | 有 | 无 |
| 源项系数 | 1（热核已归一） | $\dfrac{1}{2c}$ |

「扩散的源影响全空间、波动的源只影响过去光锥」是这两章最核心的物理差别。热核 $S(x-y,t-s)$ 对任何 $y$ 都非零，所以远处的源立刻有贡献（数学上：热方程传播速度无限）；而波动方程的源在 $(y,s)$ 只能影响满足 $|x-y|\le c(t-s)$ 的点 $(x,t)$，这就是光锥（特征锥）。

**一个直观检验**：在波动方程里取 $f$ 只在 $(0,0)$ 附近有一个小凸包，则 $t$ 时刻它只影响 $|x|\le ct$ 的区间，区外严格为零；在扩散方程里同样的源，$t$ 时刻全空间都非零（虽然远处极小）。做题时若发现「波动答案在 $|x|>ct$ 处不为零」，一定是积分域写错了。

---

### 6.2 解的构造（齐次 + 特解 / 卷积）

**它解决什么问题（生活化类比）**：和 ODE 里 $u''+A^2u=f$ 一样——先解齐次方程，再用常数变易法把源项「补」进去。PDE 版本只是把 ODE 的传播子换成了达朗贝尔算子。

**第一步：ODE 类比。** 考虑

$$
u''+A^2u=f(t),\quad A^2>0,\qquad u(0)=\varphi,\quad u_t(0)=\psi .
$$

齐次方程的解可以写成两个传播子的组合：位移初值用 $S'(t)\varphi$，速度初值用 $S(t)\psi$，其中 $S(t)$ 是齐次方程满足初值 $(0,I)$ 的解算子。于是

$$
u(t)=\underbrace{S'(t)\varphi}_{\text{位移项}}+\underbrace{S(t)\psi}_{\text{速度项}}+\underbrace{\int_0^tS(t-s)f(s)\,ds}_{\text{源项}} .
$$

**第二步：对应到达朗贝尔算子。** 波动方程的源算子（source operator）就是

$$
S(t)\psi=\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(y)\,dy,\qquad
S'(t)\varphi=\frac12\big[\varphi(x+ct)+\varphi(x-ct)\big].
$$

为什么 $S'(t)$ 前面没有 $\frac{1}{2c}$？把 $S(t)\varphi$ 对 $t$ 求导：

$$
\frac{d}{dt}\left[\frac{1}{2c}\int_{x-ct}^{x+ct}\varphi(y)\,dy\right]
=\frac{1}{2c}\big[\varphi(x+ct)\cdot c-\varphi(x-ct)\cdot(-c)\big]
=\frac12\big[\varphi(x+ct)+\varphi(x-ct)\big].
$$

链式法则的两个 $c$ 与 $\frac{1}{2c}$ 抵消，同时下限求导的负号与 $-c$ 相乘变正。这一步自己补一遍，符号就不会错。

**第三步：三个退化检查（讲义逐条验证，Page 78）**

1. $\varphi=f=0$：$u=S(t)\psi=\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(y)dy$——纯初速度项，必须与达朗贝尔公式一致。
2. $\psi=f=0$：$u=S'(t)\varphi=\frac12[\varphi(x+ct)+\varphi(x-ct)]$——纯初位移项。
3. $\varphi=\psi=0$：$u=\int_0^t\rho(t-s)f(\cdot,s)ds=\frac{1}{2c}\int_0^t\int_{x-c(t-s)}^{x+c(t-s)}f(y,s)dy\,ds$——纯源项。

三个检查都通过，说明公式拼装正确。**做题时先用这三个检查扫一眼**：哪一项为零就直接划掉，能省一半计算。

**第四步：源算子的三条性质（讲义 Example，PDF Page 81 附近）**

**原题**：Show that the source operator for the wave equation solves

$$
Y_{tt}-c^2Y_{xx}=0,\qquad S(0)=0,\qquad S_t(0)=I ,
$$

where $I$ is the identity operator.

**证明**：$S(t)\psi=\dfrac{1}{2c}\int_{x-ct}^{x+ct}\psi(y)\,dy$。

（i）$S(0)=0$：上下限重合，

$$
S(0)\psi=\frac{1}{2c}\int_x^x\psi(y)\,dy=0 .
$$

（ii）$S_t(0)=I$：对 $t$ 求导（含参积分求导，上限 $x+ct$、下限 $x-ct$），

$$
\big(S(t)\psi\big)_t=\frac{1}{2c}\big[\psi(x+ct)\cdot c-\psi(x-ct)\cdot(-c)\big]
=\frac12\big[\psi(x+ct)+\psi(x-ct)\big].
$$

令 $t=0$：$\big(S(0)\psi\big)_t=\frac12[\psi(x)+\psi(x)]=\psi$，故 $S_t(0)=I$。

（iii）$S_{tt}-c^2S_{xx}=0$：再求一次导，

$$
\big(S(t)\psi\big)_{tt}=\frac{c}{2}\big[\psi'(x+ct)-\psi'(x-ct)\big],
$$

而对 $x$ 求两次导，

$$
\big(S(t)\psi\big)_{xx}=\frac{1}{2c}\big[\psi'(x+ct)-\psi'(x-ct)\big].
$$

两式相减：

$$
\big(S\psi\big)_{tt}-c^2\big(S\psi\big)_{xx}=\frac c2[\cdots]-\frac{c^2}{2c}[\cdots]=0 .
$$

证毕。

**这条例题的意义**：它把源算子从「一个积分公式」提升为「满足齐次波动方程、初值为 $(0,I)$ 的算子」。Duhamel 公式 $\int_0^tS(t-s)f\,ds$ 的合法性就建立在「$S$ 是齐次问题的传播子」这个性质上。顺带对照：热核的传播子满足 $S_{\text{heat}}(0)=\delta$（恒等），而波动源算子满足 $S(0)=0$、$S_t(0)=I$。差别来自方程的时间阶数：一阶方程只有一个初值，传播子在 $t=0$ 是恒等；二阶方程有两个初值，位移与速度分别由 $S'$ 与 $S$ 传播，所以 $S$ 自己在 $t=0$ 必须是零算子。记住这个对照，就不会问「为什么波动版要多一个 $S'$」。

**第五步：特征三角形的几何意义。** 源项 $\int_0^t\int_{x-c(t-s)}^{x+c(t-s)}f\,dy\,ds$ 里，对固定的 $s$，$y$ 的范围是 $[x-c(t-s),\,x+c(t-s)]$——这是 $s$ 时刻能影响 $(x,t)$ 的空间区间。把所有 $s\in[0,t]$ 的这些区间摞起来，正好是一个以 $(x,t)$ 为顶点、底边在 $s=0$ 的三角形 $\Delta$。若把积分写成 $\int_0^t\int_{x-ct}^{x+ct}$，等于每个时刻都用最大的区间，重复计入了时间——这是最典型的错误之一。

**【步骤清单】波动带源题的通用模板**

1. 看初值：$\varphi,\psi$ 哪些为零，先划掉对应项。
2. 初位移项用 $\frac12[\varphi(x+ct)+\varphi(x-ct)]$，初速度项用 $\frac{1}{2c}\int_{x-ct}^{x+ct}\psi$。
3. 源项先算**内层** $\int_{x-c(t-s)}^{x+c(t-s)}f(y,s)\,dy$（对 $s$ 而言是参数，可以当常数处理），再算**外层** $\int_0^t(\cdots)ds$。
4. 用和差化积把答案整理成驻波/行波形式（$\cos(x+ct)+\cos(x-ct)=2\cos x\cos ct$ 之类）。
5. 求 $u_{tt}$、$u_{xx}$ 代回方程，检查两个初值。
6. 若区域是半直线，先看边界类型（Dirichlet 用奇延拓、Neumann 用偶延拓），并在 $x=ct$ 处检查衔接。

---

### 6.3 例题完整解法

#### 例 6.1（PDF Page 79）

$$
\begin{cases}
u_{tt}-c^2u_{xx}=xt,\\
u(x,0)=0,\quad u_t(x,0)=0 .
\end{cases}
$$

**解**：两个初值都为零，只剩源项：

$$
u=\frac{1}{2c}\int_0^t\int_{x-c(t-s)}^{x+c(t-s)}ys\,dy\,ds .
$$

内层先把 $s$ 当常数，对 $y$ 积分。记 $\tau=t-s$：

$$
\int_{x-c\tau}^{x+c\tau}ys\,dy
=s\cdot\frac{y^2}{2}\Big|_{x-c\tau}^{x+c\tau}
=\frac s2\big[(x+c\tau)^2-(x-c\tau)^2\big].
$$

用平方差：

$$
(x+c\tau)^2-(x-c\tau)^2=4xc\tau ,
$$

所以内层等于 $\dfrac s2\cdot4xc\tau=2xcs\tau$。代回：

$$
u=\frac{1}{2c}\int_0^t2xcs(t-s)\,ds
=x\int_0^t s(t-s)\,ds .
$$

计算这个积分：

$$
\int_0^t s(t-s)\,ds=t\int_0^t s\,ds-\int_0^t s^2\,ds
=t\cdot\frac{t^2}{2}-\frac{t^3}{3}
=\frac{t^3}{2}-\frac{t^3}{3}=\frac{t^3}{6}.
$$

故

$$
\boxed{\,u(x,t)=\frac{xt^3}{6}\,}
$$

**核对**：$u_{tt}=\dfrac{\partial^2}{\partial t^2}\dfrac{xt^3}{6}=x\cdot\dfrac{6t}{6}=xt$；$u_{xx}=0$；$u_{tt}-c^2u_{xx}=xt$ ✓；$u(x,0)=0$，$u_t=\dfrac{xt^2}{2}$ 在 $t=0$ 为 0 ✓。

#### 例 6.2（PDF Page 79–80）

$$
\begin{cases}
u_{tt}=c^2u_{xx}+\cos x,\\
u(x,0)=\sin x,\quad u_t(x,0)=1+x .
\end{cases}
$$

**解**：三项分别算，不要互相污染。

**（0）初位移项**：

$$
\frac12\big[\sin(x+ct)+\sin(x-ct)\big]=\sin x\cos(ct).
$$

（用和差化积 $\sin A+\sin B=2\sin\frac{A+B}{2}\cos\frac{A-B}{2}$，这里 $\frac{A+B}{2}=x$，$\frac{A-B}{2}=ct$。）

**（1）初速度项**：

$$
\frac{1}{2c}\int_{x-ct}^{x+ct}(1+y)\,dy
=\frac{1}{2c}\left[y+\frac{y^2}{2}\right]_{x-ct}^{x+ct}.
$$

上下限之差：

$$
\big[(x+ct)-(x-ct)\big]+\frac{(x+ct)^2-(x-ct)^2}{2}=2ct+2xct .
$$

除以 $2c$：

$$
t+xt=t(1+x).
$$

**（2）源项**：

$$
\frac{1}{2c}\int_0^t\int_{x-c(t-s)}^{x+c(t-s)}\cos y\,dy\,ds
=\frac{1}{2c}\int_0^t\big[\sin\big(x+c(t-s)\big)-\sin\big(x-c(t-s)\big)\big]ds .
$$

令 $\sigma=t-s$（$ds=-d\sigma$，$s:0\to t$ 对应 $\sigma:t\to0$，负号把上下限翻回来）：

$$
\frac{1}{2c}\int_0^t\big[\sin(x+c\sigma)-\sin(x-c\sigma)\big]d\sigma .
$$

逐项积：$\int\sin(x+cu)\,du=-\dfrac{\cos(x+cu)}{c}$；$\int\sin(x-cu)\,du=\dfrac{\cos(x-cu)}{c}$（因为 $\frac{d}{du}\cos(x-cu)=c\sin(x-cu)$）。于是

$$
\frac{1}{2c}\left[-\frac{\cos(x+cu)}{c}-\frac{\cos(x-cu)}{c}\right]_{0}^{t}
=\frac{1}{2c^{2}}\Big[2\cos x-\cos(x+ct)-\cos(x-ct)\Big].
$$

（代上下限：括号内原函数在 $t$ 处为 $-\frac{\cos(x+ct)}{c}-\frac{\cos(x-ct)}{c}$，在 $0$ 处为 $-\frac{2\cos x}{c}$，相减得 $\frac{2\cos x-\cos(x+ct)-\cos(x-ct)}{c}$，再乘前面的 $\frac{1}{2c}$。）

用和差化积 $\cos(x+ct)+\cos(x-ct)=2\cos x\cos(ct)$：

$$
=\frac{1}{2c^{2}}\big[2\cos x-2\cos x\cos(ct)\big]
=\frac{\cos x}{c^{2}}\big[1-\cos(ct)\big].
$$

**合成**：

$$
\boxed{\,u(x,t)=\sin x\cos(ct)+t(1+x)+\frac{\cos x}{c^2}\big[1-\cos(ct)\big]\,}
$$

**核对**：

$$
u_t=-c\sin x\sin(ct)+(1+x)+\frac{\cos x}{c}\sin(ct),
$$

$$
u_{tt}=-c^2\sin x\cos(ct)+\cos x\cos(ct),
$$

$$
u_{xx}=-\sin x\cos(ct)-\frac{\cos x}{c^2}\big[1-\cos(ct)\big],
$$

而

$$
c^2u_{xx}+\cos x=-c^2\sin x\cos(ct)-\cos x\big[1-\cos(ct)\big]+\cos x
=-c^2\sin x\cos(ct)+\cos x\cos(ct)=u_{tt}\ \checkmark
$$

初值：$u(x,0)=\sin x$；$u_t(x,0)=0+(1+x)+0=1+x$ ✓。

#### 例 6.3（PDF Page 82，半直线 Dirichlet）

$$
\begin{cases}
u_{tt}=c^2u_{xx},\quad 0<x<\infty,\\
u(0,t)=t^2,\quad u(x,0)=x,\quad u_t(x,0)=0 .
\end{cases}
$$

**思路**：边界非齐次，先「齐次化」。令

$$
v(x,t)=u(x,t)-t^2 .
$$

则 $v_{tt}=u_{tt}-2$，$v_{xx}=u_{xx}$，故

$$
v_{tt}-c^2v_{xx}=-2 .
$$

初值：$v(x,0)=x$，$v_t(x,0)=0$；边界：$v(0,t)=t^2-t^2=0$。于是 $v$ 满足「齐次 Dirichlet 边界 + 常值源 $-2$」。

**情况一：$x>ct$（特征锥碰不到边界）**

初值项：$v$ 的初位移是 $x$，初速度 0，故贡献为 $x$（$v$ 本身是 $x$ 的线性函数，达朗贝尔公式给出 $\frac12[(x+ct)+(x-ct)]=x$）。

源项：$\dfrac{1}{2c}\displaystyle\int_0^t(-2)\cdot 2c(t-s)\,ds=-\int_0^t2(t-s)\,ds=-t^2$。

（内层 $\int_{x-c(t-s)}^{x+c(t-s)}(-2)dy=-2\cdot2c(t-s)$，长度是 $2c(t-s)$。）

于是

$$
v=x-t^2,\qquad u=v+t^2=x .
$$

**情况二：$x<ct$（特征锥被边界截断）**

初值项用奇延拓（Dirichlet 对应奇延拓）：$\tilde\varphi(y)=y$ 在整个实轴上就是奇函数，所以

$$
\frac12\big[\tilde\varphi(x+ct)+\tilde\varphi(x-ct)\big]=\frac12\big[(x+ct)+(x-ct)\big]=x .
$$

源项：$y<0$ 那一半的源取相反符号（奇延拓），所以「有效面积」是带符号的。讲义给出

$$
\mathrm{Area}(D)=ct^2-(ct-x)\left(t-\frac xc\right)=2xt-\frac{x^{2}}{c}.
$$

检验这个数值：取 $c=1,\ x=\frac12,\ t=1$，则 $ct^2=1$，小三角形那块是 $\frac{x^2}{2c}=\frac18$，带负号后有效面积 $=1-2\cdot\frac18=\frac34$，与 $2xt-\frac{x^2}{c}=1-\frac14=\frac34$ 一致。几何上，$D$ 是以 $(x,t)$ 为顶点、底边在 $s=0$ 的三角形，被边界 $y=0$ 切掉一块；因为边界外那一块源取相反符号，所以是「减去两倍小三角形」，不是「减去一块」（讲义只说 “the area of $D$”，跳过了这个符号讨论）。

于是

$$
v=x+\frac{1}{2c}(-2)\left(2xt-\frac{x^{2}}{c}\right)
=x-\frac{1}{c}\left(2xt-\frac{x^{2}}{c}\right)
=x-\frac{2xt}{c}+\frac{x^{2}}{c^{2}} .
$$

加回 $t^2$：

$$
\boxed{
u(x,t)=
\begin{cases}
x, & x>ct,\\[6pt]
x-\dfrac{2xt}{c}+\dfrac{x^{2}}{c^{2}}+t^{2}, & x<ct .
\end{cases}}
$$

**核对**：

- $x<ct$ 分支：$u_{tt}=2$，$u_{xx}=\dfrac{2}{c^{2}}$，$c^2u_{xx}=2=u_{tt}$ ✓；
- 边界 $x=0$：$u=t^2$ ✓；
- 衔接 $x=ct$：$u=ct-\dfrac{2ct\cdot t}{c}+\dfrac{c^2t^2}{c^2}+t^2=ct-2t^2+t^2+t^2=ct$，与 $x>ct$ 分支的 $x=ct$ 相同，连续 ✓；
- 初值：$t=0$ 属 $x>ct$（$x>0$），$u=x$ ✓；$u_t$ 在 $t=0$ 的 $x>ct$ 分支为 0 ✓。

#### 例 6.4（PDF Page 82–85，半直线 Neumann）

$$
\begin{cases}
u_{tt}=c^2u_{xx},\quad 0<x<\infty,\\
u(x,0)=0,\quad u_t(x,0)=0,\\
u_x(0,t)=k(t) .
\end{cases}
$$

（注意这里 $k(t)$ 是边界给定的函数，**不是**扩散率；本章它只是题目里借用字母 $k$，含义由边界条件定义。）

**解法一（特征线 + 延拓）**

设 $u=f(x+ct)+g(x-ct)$，其中 $f,g$ 是一元函数（与边界函数 $k(t)$ 无关，只是字母撞了）。

零初值（$x>0$）给出

$$
f(x)+g(x)=0,\qquad cf'(x)-cg'(x)=0 .
$$

对第一式求导得 $f'(x)+g'(x)=0$，与 $cf'(x)-cg'(x)=0$ 联立，得 $f'=g'=0$，所以 $f\equiv C$、$g\equiv -C$（在 $x>0$ 上）。因此 $x>ct$ 时 $u=C-C=0$，即边界还没传到。

边界条件：$u_x(0,t)=f'(ct)+g'(-ct)=k(t)$。当 $ct>0$ 时 $f'=0$（因为 $f$ 在正半轴为常数），所以

$$
g'(-ct)=k(t).
$$

令 $y=-ct<0$，则 $t=-y/c$，

$$
g'(y)=k\!\left(-\frac yc\right),\qquad y<0 .
$$

用微积分基本定理（$g(0)=-C$，衔接点）：

$$
g(y)=-C+\int_0^{y}k\!\left(-\frac sc\right)ds
=-C-c\int_0^{-y/c}k(\sigma)\,d\sigma,\qquad y<0 .
$$

（代换 $\sigma=-s/c$，$ds=-c\,d\sigma$，下限 $s=0$ 给 $\sigma=0$，上限 $s=y<0$ 给 $\sigma=-y/c>0$。）

当 $x<ct$ 时，$x-ct<0$，代入：

$$
u=f(x+ct)+g(x-ct)
=C+\left[-C-c\int_0^{t-x/c}k(\sigma)\,d\sigma\right]
=-c\int_0^{t-x/c}k(\sigma)\,d\sigma .
$$

（因为 $-y/c=-(x-ct)/c=t-x/c$。）

综合：

$$
\boxed{
u(x,t)=
\begin{cases}
0, & x>ct,\\[6pt]
-c\displaystyle\int_0^{t-x/c}k(s)\,ds, & x<ct .
\end{cases}}
$$

**核对**：$x<ct$ 分支对 $x$ 求导，用链式法则（上限 $t-x/c$ 对 $x$ 的导数是 $-1/c$）：

$$
u_x=-c\cdot k\!\left(t-\frac xc\right)\cdot\left(-\frac1c\right)=k\!\left(t-\frac xc\right),
$$

在 $x=0$ 处得 $k(t)$ ✓；$t=x/c$ 时积分上限为 0，$u=0$，与 $x>ct$ 分支连续 ✓；两阶导数代回方程也成立（特征线解自动满足）。

**解法二（齐次化 + 杜阿梅尔 + 半直线解算子）**

令 $v=u-xk(t)$。则 $v_x=u_x-k(t)$，故 $v_x(0,t)=0$；$v_{tt}=u_{tt}-xk''(t)$，$v_{xx}=u_{xx}$，所以

$$
v_{tt}-c^2v_{xx}=-xk''(t),\qquad
v(x,0)=-xk(0),\quad v_t(x,0)=-xk'(0),\quad v_x(0,t)=0 .
$$

Neumann 齐次边界对应**偶延拓**，半直线解算子分段为

$$
S(t)\binom{\varphi}{\psi}(x)=
\begin{cases}
\dfrac12[\varphi(x+ct)+\varphi(x-ct)]+\dfrac{1}{2c}\displaystyle\int_{x-ct}^{x+ct}\psi, & x>ct,\\[10pt]
\dfrac12[\varphi(x+ct)+\varphi(ct-x)]+\dfrac{1}{2c}\left[\displaystyle\int_0^{ct-x}\psi+\int_0^{ct+x}\psi\right], & x<ct .
\end{cases}
$$

先看 $x>ct$：代入 $v$ 的初值与源，逐项积分得

$$
v=-xk(0)-xtk'(0)-x\int_0^t(t-s)k''(s)\,ds .
$$

分部积分两次（$\int_0^t(t-s)k''(s)ds=\big[k'(s)(t-s)+k(s)\big]_0^t$）：

$$
\int_0^t(t-s)k''(s)\,ds=k(t)-k(0)-tk'(0).
$$

所以

$$
v=-xk(0)-xtk'(0)-x\big[k(t)-k(0)-tk'(0)\big]=-xk(t)\ \Longrightarrow\ u=v+xk(t)=0 .
$$

$x<ct$ 时源项取偶延拓（$y<0$ 部分同号），四项相加后得

$$
v=-xk(t)-c\int_0^{t-x/c}k(s)\,ds\ \Longrightarrow\ u=-c\int_0^{t-x/c}k(s)\,ds,
$$

与解法一完全一致。

> 这道题值得完整做一遍：它把「边界齐次化」「延拓符号」「解算子分段」三件事一次练齐，是考试里最像综合题的一道。解法一快但需要灵感，解法二笨但机械可靠；两种都要会。

#### 补充自检题（非讲义原题）

**自检 D**：$u_{tt}-c^2u_{xx}=g(t)$，$u(x,0)=u_t(x,0)=0$，其中 $g$ 只依赖 $t$。

解：内层 $\int_{x-c(t-s)}^{x+c(t-s)}g(s)\,dy=2c(t-s)g(s)$，所以

$$
u=\frac{1}{2c}\int_0^t2c(t-s)g(s)\,ds=\int_0^t(t-s)g(s)\,ds .
$$

核对：$u_t=\int_0^t g(s)ds$，$u_{tt}=g(t)$，$u_{xx}=0$ ✓；初值 $\int_0^0=0$ ✓。这条例题说明：源不依赖 $x$ 时，波动解与 $x$、$c$ 都无关，形态是「$g$ 的二重积分」。

---

### 6.4 本章自检与常见错误

**自检清单**

1. 初值哪些为零？先划掉对应项，别三项全算。
2. 源项内层的上下限是不是 $x\pm c(t-s)$（带 $t-s$）？
3. 内层积分对 $y$ 做、$s$ 当常数，算完后外层才是 $\int_0^t$。
4. 答案是否用和差化积整理成驻波形式？
5. 代回 $u_{tt}$、$u_{xx}$ 是否只差 $c^2$ 的倍数？
6. 半直线题在 $x=ct$ 处是否连续？边界条件是否代回验证？

**常见错误**

1. **源项写成 $S(t)$ 而不是 $S(t-s)$。** 这是本章第一号错误，物理上等于让每个时刻的源都从 $t=0$ 开始传播。
2. **积分域写成矩形 $\int_0^t\int_{x-ct}^{x+ct}$。** 必须用特征三角形，否则重复计入时间，答案偏大。
3. **漏掉初位移项前面的 $\frac12$、初速度项前面的 $\frac{1}{2c}$。** 记法：位移项没有 $c$（两个 $c$ 抵消了），速度项和源项都有 $\frac{1}{2c}$。
4. **半直线选错延拓。** Dirichlet（$u(0,t)=0$）用奇延拓；Neumann（$u_x(0,t)=0$）用偶延拓。两者差一个符号，照抄公式必错。
5. **齐次化后忘了加回去。** 例 6.3 最后要 $+t^2$，例 6.4 要 $+xk(t)$，漏了就白算。
6. **把边界给的 $k(t)$ 当成扩散系数。** 例 6.4 里的 $k$ 是边界函数，与第 5 章的 $k$ 毫无关系；读题先看它出现在 $u_x(0,t)=k(t)$ 还是 $u_t-ku_{xx}$。
7. **以为波动方程也有极值原理。** 没有（第 7 章例 7.1 给反例）。波动的解可以在内部取到比初值更大的值，这是振动叠加的正常现象。
8. **解出 $u$ 后不检查支集。** $x>ct$ 处应严格为零（零初值情形），若不是零，说明积分域或延拓用错。
9. **量纲不查。** $[f]=[u]/[t^2]$，而扩散的 $[f]=[u]/[t]$；两者混用会让系数 $\frac{1}{2c}$ 记错。

---

## 7. 第 7 章 适定问题（well-posed）

前六章一直在用各种技巧把解算出来，但有一个更基本的问题始终没回答：**你算出来的东西，凭什么保证它是对的、是唯一的、是有意义的？** 第 7 章就是补这一课。它一个显式解也不给，只回答三个定性问题：解有没有、是不是只有一个、数据抖一下解会不会炸。

> 本章页码沿用讲义原编号（Page 83、84、85、86、91 等）：该章材料里「讲义页」与「PDF 页」编号相同，照抄材料标注即可，不套「印刷页 = PDF 页 − 4」的换算。

### 7.1 什么叫适定（存在、唯一、稳定）

**它解决什么问题（生活化类比）**：把这门课想成「给别人指路」。一个合格的指路必须满足三件事：第一，**真有路可走**（存在性）；第二，**只有一条路**（唯一性），不能你说往左、换个算法又得出往右；第三，**路况别太敏感**（稳定性）——差一个路口不会导致目的地跑偏一百公里。少一条，这个「答案」就不能拿来用。

**定义（讲义 Page 83，无编号）**：一个 PDE 问题称为**适定的（well-posed）**，若同时满足

1. **存在性（Existence）**：至少存在一个解 $u(x,t)$ 满足全部条件（方程 + 初始条件 + 边界条件）；
2. **唯一性（Uniqueness）**：至多只有一个解；
3. **稳定性（Stability）**：唯一解 $u(x,t)$ **连续依赖（continuously dependent）于问题的数据**。意思是：数据变一点点，对应的解也只变一点点。

讲义原句是：*"Stability: The unique solution $u(x,t)$ depends in a stable manner on the data of the problem. This means that if the data are changed a little, the corresponding solution changes only a little."*（PDF Page 83）

**为什么稳定性最容易被忽略、却最重要**：数值计算时初值、边界值、系数都只能取近似（测量有误差、浮点有舍入）。如果问题是稳定的，输入误差 $\delta$ 只造成解误差 $C\delta$，算出来的东西可信；如果问题不稳定，一个 $10^{-6}$ 的扰动可能被放大成 $10^{6}$，那么无论用什么算法、多高精度，结果都是噪声。**一个不适定的问题，即使理论上存在唯一解，也没有实际意义。**

**三个必须记住的反例（本章后面逐个展开）**

1. **波动方程没有极值原理**（例 7.1）：初值全为零，$t>0$ 时解却可以在内部取到正值——最大值不在初始时刻，也不在边界。所以「扩散方程那套极值原理」不是所有 PDE 的通用性质。
2. **扩散方程倒着解时间是不适定的**（例 7.2）：把 $t$ 换成 $-t$，数据差 $1/n$，解差 $e^{kn^2}/n$，$n$ 一大就爆炸。物理上对应「热量自发聚回一点」，违反热力学第二定律。
3. **变系数方程可能没有极值原理**（例 7.5）：$u_t=xu_{xx}$ 在 $x<0$ 的区域把符号翻了，极值原理的证明断在那里。

这三个反例合起来说明一件事：**适定性不是方程名字自带的属性，而是「方程 + 初值 + 边界 + 区域」整套问题的属性。** 换一个边界条件、换一个区域、换一个系数符号，结论都可能变。

**方法论意义**：拿到一个 PDE，先问「它适定吗」，再动手解。第 8 章的分离变量法会给出无穷级数解，你怎么知道那个级数就是「唯一正确的解」？靠的正是本章的唯一性定理——**不管用什么方法找到的解，只要是解，就是同一个解**。这就是为什么讲义把第 7 章放在第 8 章前面。

---

### 7.2 极值原理（maximum principle）

**它解决什么问题（生活化类比）**：一盆水，初始各处温度不同，之后只靠热传导（没有热源）。你的直觉是：**最热的地方一定是「一开始就最热的地方」或「被外界一直烤着的边界」**，绝不会在盆中间凭空冒出一个更热的点。极值原理就是把这条直觉写成定理——而且它的价值在于**不需要解出 $u$ 就能用**。

#### 7.2.1 弱版本（Weak Version）

**定义 7.1（讲义 Page 83）**：设 $u(x,t)$ 在时空矩形

$$
0\le x\le l,\qquad 0\le t\le T
$$

内满足扩散方程 $u_t=ku_{xx}$（$k>0$ 为常数，$l,T>0$）。则 $u$ 的最大值**要么在初始时刻 $t=0$ 取得，要么在两侧边 $x=0$ 或 $x=l$ 取得**——不可能在内部（$0<x<l,\ 0<t<T$）或上边（$t=T$）取得。

紧凑写法：令 $M$ 为三条边 $t=0$、$x=0$、$x=l$ 上 $u$ 的最大值，则

$$
u(x,t)\le M,\qquad \forall\,(x,t)\in[0,l]\times[0,T] .
$$

注意这里的「边界」是**抛物型区域的边界**：底边（$t=0$，初值）加两侧边（$x=0,l$，边界条件）。**上边 $t=T$ 不算边界**——这是抛物型问题的特殊之处：未来时刻的值由「过去 + 侧边」控制，不由「未来边界」控制。这也是为什么扩散方程可以只给一个初始条件就定解。

**证明（讲义 Page 83–85 完整推了一遍，五步）**

这是本章最重要的证明，唯一性、稳定性全靠它，务必自己动手推一遍。

**Step 1：为什么要引入扰动 $v=u+\varepsilon x^2$？**
直接证 $u\le M$ 有个技术麻烦：$u$ 的最大值可能恰好在边界上取到，此时「内部取不到最大值」的论证只能给出「非严格」的不等式，边界情形无法干净处理。于是引入

$$
v(x,t)=u(x,t)+\varepsilon x^{2},\qquad \varepsilon>0 .
$$

目的是把不等式**变严格**（让 $v$ 严格满足一个「扩散不等式」），最后再令 $\varepsilon\to0^{+}$ 把 $u$ 收回来。

**Step 2：$v$ 满足一个「扩散不等式」。**
$v_t=u_t$，$v_{xx}=u_{xx}+2\varepsilon$。代入 $u_t-ku_{xx}=0$：

$$
v_t-kv_{xx}=\underbrace{u_t-ku_{xx}}_{=0}-2k\varepsilon=-2k\varepsilon\le0 .
$$

即

$$
\boxed{\,v_t-kv_{xx}\le0\,}\qquad(\ast)
$$

讲义称之为**扩散不等式（diffusion inequality）**。

**Step 3：$v$ 在内部取不到最大值。**
反设 $v$ 在内部点 $(x_0,t_0)$（$0<x_0<l,\ 0<t_0<T$）取到最大值。由多元微积分的极值必要条件：

$$
v_t(x_0,t_0)=0,\qquad v_{xx}(x_0,t_0)\le0 .
$$

于是

$$
v_t-kv_{xx}\big|_{(x_0,t_0)}=0-k\cdot(\le0)\ \ge\ 0 ,
$$

与 $(\ast)$ 的 $\le0$ 矛盾（$k>0$）。所以内部不可能取最大值。

**Step 4：$v$ 在上边 $t=T$ 也取不到最大值。**
反设 $v$ 在 $(x_0,T)$（$0<x_0<l$）取到最大值。此时 $t=T$ 是区间的端点，$v_t$ 要用**单侧导数**：因为 $(x_0,T)$ 是最大值点，对 $\delta>0$ 有 $v(x_0,T)\ge v(x_0,T-\delta)$，故

$$
v_t(x_0,T)=\lim_{\delta\to0^{+}}\frac{v(x_0,T)-v(x_0,T-\delta)}{\delta}\ \ge\ 0 .
$$

同时 $x_0$ 是内部极大点，$v_x(x_0,T)=0$、$v_{xx}(x_0,T)\le0$。代回 $(\ast)$：

$$
v_t-kv_{xx}\ \ge\ 0-k\cdot(\le0)\ \ge\ 0 ,
$$

又与 $\le0$ 矛盾。所以上边也取不到最大值。

**Step 5：结论与 $\varepsilon\to0^{+}$。**
综上，$v$ 的最大值只能在三条边 $t=0$、$x=0$、$x=l$ 上取到。在这三条边上：
- $x=0$ 或 $x=l$：$\varepsilon x^2\le\varepsilon l^2$，故 $v=u+\varepsilon x^2\le M+\varepsilon l^2$；
- $t=0$：同理 $v\le M+\varepsilon l^2$。

于是整个矩形上 $v\le M+\varepsilon l^2$。又 $v=u+\varepsilon x^2\ge u$，所以

$$
u\le v\le M+\varepsilon l^{2},
$$

更精细地，$u=v-\varepsilon x^{2}\le M+\varepsilon l^{2}-\varepsilon x^{2}=M+\varepsilon(l^{2}-x^{2})$。此式对任意 $\varepsilon>0$ 成立，令 $\varepsilon\to0^{+}$，得

$$
\boxed{\,u(x,t)\le M\,}
$$

**讲义跳步**：最后一步「$u\le M+\varepsilon(l^2-x^2)$ 对一切 $\varepsilon>0$ 成立 ⇒ $u\le M$」用到了「若 $a\le b+\varepsilon c$ 对一切 $\varepsilon>0$ 成立（$c$ 固定），则 $a\le b$」，讲义没展开，这是标准极限论证：若 $a>b$，取 $\varepsilon<\dfrac{a-b}{c}$ 就矛盾。

**OCR 提醒**：讲义 Page 84 把 $M+\varepsilon l^{2}$ 印成（或被 OCR 成）$M+\varepsilon e^{2}$，以 $l^{2}$ 为准。

#### 7.2.2 强版本（Strong Version）

**定理 7.1（讲义 Page 85）**：若 $u$ 在矩形**内部**（$0<x<l$、$0<t\le T$）满足扩散方程，则 $u$ 不可能在内部取得最大值——除非 $u$ 是常数。最大值只能在底边 $t=0$ 或两侧边取得。

**最小值有同样的性质（minimum principle）**：最小值也只能在底边或侧边取得。

**证明（讲义只给一行）**：对 $-u$ 应用最大值原理。理由：$(-u)_t-k(-u)_{xx}=-(u_t-ku_{xx})=0$，且 $\max(-u)=-\min u$，把弱/强极值原理用在 $-u$ 上，就得到 $u$ 的最小值也只能在边界。

**弱版与强版的差别（概念题常考）**

| | 弱版本 | 强版本 |
|---|---|---|
| 结论 | 最大值**可以**在边界取得（内部是否可能没排除干净） | 最大值**只能在**边界取得，内部取不到（除非常数） |
| 假设 | $u$ 连续、方程在闭矩形内成立 | 同上，另加 $u$ 非常数 |
| 典型用途 | 估计 $\max|u|$、证明唯一性、稳定性 | 断言严格不等式，如 $u<1$（例 7.4a） |

严格说，弱版是「$u\le M$ 的上界估计」，强版是「内部严格小于 $M$」的定性结论。做证明题时，只要上界就够（唯一性、稳定性都只要上界），别把两者混着用。

#### 7.2.3 极值原理的三个例题

**例 7.3（讲义例题，答案见材料汇总表）**：讨论 $u(x,t)=1-x^{2}-2kt$ 在矩形 $\{0\le x\le1,\ 0\le t\le T\}$ 上的最大、最小值。

**解**：先验证它满足方程：

$$
u_t=-2k,\qquad u_{xx}=-2,\qquad u_t-ku_{xx}=-2k+2k=0\ \checkmark
$$

所以极值原理适用。$u$ 关于 $x$ 是开口向下的抛物线（顶点 $x=0$），关于 $t$ 单调递减，所以

- 最大值在 $t=0,\ x=0$：$u(0,0)=1$；
- 最小值在 $t=T,\ x=1$：$u(1,T)=1-1-2kT=-2kT$。

两者都落在边界上（$x=0$ 侧边、$x=1$ 侧边与上边 $t=T$ 的交点），与极值原理一致 ✓。

注意这个例子的最小值取在**角点** $(1,T)$，而角点属于边界，不违反定理。

**例 7.4a（讲义例题，Page 96 附近）**：设 $u_t=u_{xx}$，$0<x<1$，$t>0$，$u(0,t)=u(1,t)=0$，$u(x,0)=4x(1-x)$。证明 $t>0$、$0<x<1$ 时 $0<u<1$。

**解**：初值 $4x(1-x)$ 在 $[0,1]$ 上的最大值：配方得 $4x(1-x)=1-(2x-1)^{2}$，故最大值 $1$ 在 $x=\frac12$ 取到，最小值 $0$ 在 $x=0,1$ 取到（这两个点属于边界）。

- 上界：初值与边界上的最大值都是 $1$（边界上 $u=0$），由**强**极值原理，$t>0$ 的内部点取不到最大值，所以 $u<1$；
- 下界：对 $-u$ 用强极值原理。$-u$ 的初值为 $-4x(1-x)\in[-1,0]$，边界为 $0$，最大值 $0$ 在边界取得，内部取不到，故 $-u<0$，即 $u>0$。

合起来 $0<u<1$（$t>0,\ 0<x<1$）。这里必须用**强**极值原理才拿得到严格不等号；只用弱版只能得 $0\le u\le1$。

**例 7.5a（讲义习题）**：$u_t=xu_{xx}$，解 $u=-2xt-x^{2}$，矩形 $\{-2\le x\le2,\ 0\le t\le1\}$，求最大最小值。

**解**：先验证方程：

$$
u_t=-2x,\qquad u_{xx}=-2,\qquad xu_{xx}=-2x=u_t\ \checkmark
$$

把 $u=-2xt-x^{2}$ 看作 $x$ 的二次函数：$u=-(x+t)^{2}+t^{2}$，顶点在 $x=-t$。由于 $t\in[0,1]$，顶点 $x=-t\in[-1,0]\subset[-2,2]$，在区域内部。

- 最大值：$u(-t,t)=t^{2}$，$t\le1$，故最大值 $1$ 在 $(-1,1)$ 取到——**恰在上边 $t=1$，且 $x=-1$ 是内部点**；
- 最小值：比较角点，$u(2,1)=-4-4=-8$，$u(-2,1)=4-4=0$，$u(-2,0)=-4$，$u(2,0)=-4$，最小为 $-8$，在 $(2,1)$（角点）。

**例 7.5b**：问 7.5a 为什么没有违反极值原理。

**答**：极值原理的证明（Step 3、Step 4）依赖两件事：在最大值点 $u_t\ge0$（单侧）、$u_{xx}\le0$（内部极大），合起来推出 $u_t-ku_{xx}\ge0$，与 $u_t-ku_{xx}=0$（或 $\le0$）矛盾。但 7.5a 的方程是 $u_t=x\,u_{xx}$，系数是 $x$ 而不是正常数 $k$，会变号：

在最大点 $(-1,1)$ 处，$u_t=2>0$，$u_{xx}=-2$，$xu_{xx}=(-1)(-2)=2>0$，于是 $u_t-xu_{xx}=2-2=0$，**与方程完全一致，没有矛盾**。矛盾论证之所以失效，是因为 $x<0$ 时 $x u_{xx}\ge0$，把不等号方向翻了过来，Step 3 里「$0-k\cdot(\le0)\ge0$ 与 $\le0$ 矛盾」那一步推不下去。

这也解释了为什么极值原理要求 $k>0$ 是**常数**：系数一旦变号，最大值就可以跑到内部去。

---

### 7.3 唯一性与稳定性证明的套路

**它解决什么问题（生活化类比）**：唯一性像「两张地图必须画出同一条路」——假设有两条（两个解），把它们叠在一起看差异，证明差异只能是零。稳定性像「地图误差不能放大」——起点标记偏了一毫米，终点不许偏出一公里。

#### 7.3.1 唯一性（Uniqueness，讲义 Page 85）

**问题设定**：

$$
\begin{cases}
\text{微分方程 (D.E.)} & u_t-ku_{xx}=f(x),\qquad 0<x<l,\ 0<t,\\[2pt]
\text{初始条件 (I.C.)} & u(x,0)=\varphi(x),\\[2pt]
\text{边界条件 (B.C.)} & u(0,t)=g(t),\qquad u(l,t)=h(t).
\end{cases}
$$

**关键构造：差值函数**。设 $u_1,u_2$ 都是解，令

$$
w=u_1-u_2 .
$$

则

$$
w_t-kw_{xx}=\big[(u_1)_t-k(u_1)_{xx}\big]-\big[(u_2)_t-k(u_2)_{xx}\big]=f(x)-f(x)=0,
$$

$$
w(x,0)=u_1(x,0)-u_2(x,0)=\varphi(x)-\varphi(x)=0,
$$

$$
w(0,t)=g(t)-g(t)=0,\qquad w(l,t)=h(t)-h(t)=0 .
$$

也就是说：**$w$ 满足齐次方程 + 零初值 + 零边值**。

**【步骤清单】**

1. 构造差值函数 $w=u_1-u_2$；
2. 验证 $w$ 满足齐次方程（$f$ 相减消掉）、零初值、零边值；
3. 对 $w$ 用最大值原理：矩形内 $w\le0$（因为 $M=0$）；
4. 对 $w$ 用最小值原理（等价于对 $-w$ 用最大值原理）：矩形内 $w\ge0$；
5. 合并：$w\equiv0$，即 $u_1=u_2$。

$$
\boxed{\,(1)\ w\le0,\quad (2)\ w\ge0\ \Longrightarrow\ w=0\ \Longrightarrow\ u_1=u_2\,}
$$

**注意这个证明的「不讲理」之处**：它完全不需要知道 $f,\varphi,g,h$ 长什么样，只要它们给定（两个解共享同一组数据）。这就是极值原理的威力——不给显式解，也能断言唯一。

**一个细节**：$w$ 在边界上恒为 0，所以 $M=0$；若初值不为零而边界仍为零，$M$ 就由初值决定，结论变成「$w$ 不超过初值差的最大值」，那正是稳定性的形式。

#### 7.3.2 稳定性（Stability，讲义 Page 86）

**问题设定**：

$$
\begin{cases}
u_t-ku_{xx}=0,\\
u(x,0)=\varphi(x),\\
u(0,t)=0,\qquad u(l,t)=0 .
\end{cases}
$$

设 $u_1,u_2$ 满足同一方程、同一边界，但初值分别为 $\varphi_1,\varphi_2$。令 $w=u_1-u_2$，则

$$
w_t-kw_{xx}=0,\qquad w(0,t)=w(l,t)=0,\qquad w(x,0)=\varphi_1(x)-\varphi_2(x).
$$

这里初值不再为零，记

$$
\delta=\max_{0\le x\le l}\big|\varphi_1(x)-\varphi_2(x)\big| .
$$

**关键估计**：注意 $w$ 的边界值为 0，所以边界上的最大值不超过 $\delta$；初值 $|w(x,0)|\le\delta$，所以初值上的最大值也不超过 $\delta$。三条边上的最大值 $M\le\delta$。由最大值原理：

$$
w(x,t)\le\delta \qquad (1)
$$

再对 $-w$ 用最大值原理（或对 $w$ 用最小值原理），注意 $-w$ 的初值 $\le\delta$、边界为 0：

$$
-w(x,t)\le\delta\ \Longrightarrow\ w(x,t)\ge-\delta \qquad (2)
$$

$(1)(2)$ 合并：

$$
-\delta\le w(x,t)\le\delta\ \Longrightarrow\ |w(x,t)|\le\delta ,
$$

即

$$
\boxed{\ \max_{0\le x\le l}\big|u_1(x,t)-u_2(x,t)\big|\ \le\ \max_{0\le x\le l}\big|\varphi_1(x)-\varphi_2(x)\big|\ }
$$

**这就是稳定性**：解的 $\max$ 范数误差不超过初值的 $\max$ 范数误差。初值差 $\delta$，解最多差 $\delta$——Lipschitz 常数等于 1 的稳定估计。

**【通用套路】**

1. 两个解相减得 $w$：齐次方程 + 零边值 + 非零初值；
2. 对 $w$ 用最大值原理得上界，对 $-w$ 用最大值原理得下界；
3. 合并成 $|w|\le\max_x|\varphi_1-\varphi_2|$。

**与唯一性的关系**：唯一性是 $\delta=0$ 的特例——初值差为零时，稳定性估计直接给 $|w|\le0$，即 $u_1=u_2$。所以这两个证明是同一个模子：**差值函数 + 上下夹**。理解了这一点，两个定理只需记一个。

**注意「$\max$ 范数」四个字不能省**。结论是「整体的最大偏差有界」，不是「逐点 $|u_1-u_2|\le|\varphi_1-\varphi_2|$」。逐点一般不对：初值扰动可以在某点很大、其他点很小，扩散会把扰动摊开，导致原来扰动小的点反而偏差大。写答案时必须带 $\max_x$。

#### 7.3.3 另一条路：能量法（讲义例 7.4c）

除了极值原理，还有一个常用工具是**能量积分（energy method）**。讲义在例 7.4c 里演示了它的基本操作：设 $u_t=u_{xx}$，$u(0,t)=u(1,t)=0$，定义

$$
E(t)=\int_0^{1}u^{2}(x,t)\,dx\ \ge0 .
$$

求导（把导数移进积分号），并用方程 $u_t=u_{xx}$ 替换：

$$
E'(t)=2\int_0^{1}u u_t\,dx=2\int_0^{1}u u_{xx}\,dx .
$$

分部积分：

$$
2\int_0^{1}u u_{xx}\,dx=2\big[u u_x\big]_0^{1}-2\int_0^{1}u_x^{2}\,dx
=-2\int_0^{1}u_x^{2}\,dx\ \le0 .
$$

边界项因为 $u(0,t)=u(1,t)=0$ 而消失。于是 $E$ 单调不增；若 $u$ 不是常数（结合边界为零，即 $u\not\equiv0$），则 $E'<0$ **严格递减**。这条结论的用途和极值原理类似：它是「解随时间衰减/稳定」的定量证据。

**对照**：极值原理给的是「逐点的上界」，能量法给的是「整体平方积分递减」。前者更强（能给出每一点的界），后者更灵活（对变系数、非线性问题也常能用）。考试里若题目要求「证明唯一性」而没提示用极值原理，能量法往往也行：设两个解之差 $w$，则 $\frac{d}{dt}\int w^2=-2\int w_x^2\le0$，而 $w(x,0)=0$，故 $\int w^2\equiv0$，$w\equiv0$。

#### 7.3.4 波动方程与扩散方程的性质对照（讲义 Page 91）

这张表必须记住，它是定性题的宝库：

| 性质 | 波动方程（Waves） | 扩散方程（Diffusion） |
|---|---|---|
| (i) 传播速度（speed of propagation） | 有限，$\le c$ | 无限（infinite） |
| (ii) $t>0$ 时的奇性 | 沿特征线输运，速度 $c$ | 立即被抹平（lost immediately） |
| (iii) $t>0$ 是否适定 | 是 | 是（至少对**有界解**） |
| (iv) $t<0$ 是否适定 | 是 | **否** |
| (v) 是否有极值原理 | **否** | **是** |
| (vi) $t\to+\infty$ 的行为 | 能量守恒，不衰减 | 衰减到 0（若 $\varphi$ 可积） |
| (vii) 信息 | 被输运 | 逐渐丢失 |

三行最关键：

- **(i)**：扩散的热核 $S(x-y,t)$ 对一切 $y$ 非零，所以「远处立刻有影响」，数学上传播速度无限；波动的解在 $|x-y|>c(t-s)$ 处严格为零。
- **(iv)**：把扩散方程倒着解（$t<0$），等价于解 $u_t=-ku_{xx}$，这是**反向热方程**，极不适定（例 7.2）。波动方程时间可逆（$c^2$ 不变），所以 $t<0$ 也适定。
- **(v)**：波动方程的极值原理失效（例 7.1），因为振动可以叠加出比初值更大的位移；扩散方程有极值原理，因为「抹平」机制不允许内部冒出新极值。

**讲义未证明的地方要标出来**：这七条里，(i)(ii)(vi) 属于物理论证，(iii)(iv)(v) 的严格证明讲义没有逐条给出，只用例题（7.1、7.2）演示了反例。做题时若要求「证明波动方程没有极值原理」，标准答法是构造反例（例 7.1），而不是试图正面证明。

**例 7.1（波动方程无极大值原理的反例）**：取 $c>0$，初始位移 $\varphi\equiv0$，初始速度

$$
\psi(x)=\begin{cases}1, & |x|<1,\\ 0, & |x|\ge1 .\end{cases}
$$

（形象的读法：用锤子在 $|x|<1$ 处敲一下，给一段初速度，但初始位移为零。）

由达朗贝尔公式，$t>0$ 时

$$
u(x,t)=\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(y)\,dy .
$$

取 $x=0$、$t>1/c$：积分区间 $(-ct,ct)\supset(-1,1)$，而 $\psi$ 在 $(-1,1)$ 上积分为 $2$，故

$$
u(0,t)=\frac{2}{2c}=\frac{1}{c}>0 .
$$

但初始时刻 $t=0$ 时 $u\equiv0$，边界在无穷远。所以 $t>0$ 时最大值 $1/c$ 出现在**内部点** $(0,t)$，既不在 $t=0$ 也不在侧边——极值原理失效。物理上完全正常：锤子敲下去，弦会鼓起来，内部当然可以比初始状态「高」。

**例 7.2（扩散方程 $t<0$ 不适定）**：考虑齐次热方程 $u_t=ku_{xx}$ 在 $x\in\mathbb R$ 上的一族解

$$
u_n(x,t)=\frac1n\sin(nx)\,e^{-n^{2}kt},\qquad n=1,2,3,\dots
$$

**核对它是解**：$u_t=-kn^{2}\cdot\frac1n\sin(nx)e^{-n^2kt}$，$u_{xx}=-n^{2}\cdot\frac1n\sin(nx)e^{-n^2kt}$，故 $u_t=ku_{xx}$ ✓。

**数据**：$u_n(x,0)=\frac1n\sin(nx)$，于是

$$
\max_x\big|u_n(x,0)\big|=\frac1n\to0\quad(n\to\infty),
$$

即初值数据可以任意接近零（一致收敛到零）。

**但解在 $t=-1$ 处**：

$$
u_n(x,-1)=\frac1n\sin(nx)\,e^{kn^{2}} .
$$

$e^{kn^{2}}/n\to+\infty$，且 $\sin(nx)$ 可取 $\pm1$，所以解在 $t=-1$ 无界。**数据差 $1/n$，解差 $e^{kn^2}/n$**——数据无穷小，解无穷大。稳定性彻底失效，问题不适定。

**物理读法**：$t<0$ 的扩散方程描述「热量从均匀状态自发聚回一个尖峰」，违反热力学第二定律；数学上就是反向热方程把高频误差指数放大。

**例 7.4b（对称性，用唯一性）**：设 $u_t=u_{xx}$，$0<x<1$，$u(0,t)=u(1,t)=0$，$u(x,0)=4x(1-x)$。证明 $u(x,t)=u(1-x,t)$。

**证**：令 $v(x,t)=u(1-x,t)$。链式法则：

$$
v_t(x,t)=u_t(1-x,t)=u_{xx}(1-x,t),
$$

而

$$
v_x(x,t)=-u_x(1-x,t),\qquad v_{xx}(x,t)=u_{xx}(1-x,t),
$$

所以 $v_t=v_{xx}$ —— $v$ 满足同一方程。边界：$v(0,t)=u(1,t)=0$，$v(1,t)=u(0,t)=0$ ✓。初值：$v(x,0)=u(1-x,0)=4(1-x)x=4x(1-x)=u(x,0)$ ✓。

于是 $u$ 与 $v$ 是同一初边值问题的两个解，由唯一性 $v\equiv u$，即 $u(x,t)=u(1-x,t)$。

（讲义此处把 $v$ 说成 “also a solution of the wave equation”，应为 **diffusion** equation，是笔误。）

---

### 7.4 本章自检与常见错误

**自检清单**

1. 题目问的是「存在」「唯一」还是「稳定」？三者的证明套路不同。
2. 用极值原理前，先确认方程是 $u_t-ku_{xx}=0$、$k>0$ 常数、区域是矩形、边界是底边加两侧边。
3. 弱版给的是「$\le$」，强版给的是「内部取不到」（严格）；要用严格不等式就必须用强版。
4. 唯一性证明里，$w$ 必须是齐次方程 + 零初值 + 零边界；$f$ 要相减消掉。
5. 稳定性结论必须写 $\max_x$，不能写逐点。
6. 反例题（证明不适定/无极值原理）要给出**具体函数**，不能只讲道理。
7. 用能量法时，分部积分的边界项要检查是否为零（靠边界条件）。

**常见错误**

1. **把极值原理当成所有 PDE 的通用性质。** 它只对扩散型方程（$u_t-ku_{xx}=0$，$k>0$ 常数）成立。波动方程（例 7.1）、变系数方程（例 7.5）都不满足。考试问「下列方程哪个满足极值原理」，先看形式，不要凭印象。
2. **弱版、强版混用。** 弱版只说「最大值可在边界取得」，并未断言内部一定取不到；强版才断言「内部一定取不到（除非常数）」。要严格不等式（如 $u<1$）必须引强版。
3. **$v=u+\varepsilon x^{2}$ 的符号搞反。** 必须是 $+\varepsilon x^{2}$（$\varepsilon>0$），这样 $v_t-kv_{xx}=-2k\varepsilon\le0$ 才成立；若写 $-\varepsilon x^{2}$，不等号反向，整个矛盾论证崩掉。
4. **忘了排除「上边」$t=T$。** 弱版证明的 Step 4 专门处理 $t=T$，因为那里的 $v_t$ 是单侧导数。很多同学只证「内部取不到」，漏了上边，结论就只是半个。
5. **唯一性里 $f$ 没减掉。** $w=u_1-u_2$ 后要写 $w_t-kw_{xx}=f-f=0$。这一步漏掉，$w$ 不是齐次解，极值原理用不上。
6. **稳定性写成逐点不等式。** 正确结论是 $\max_x|u_1-u_2|\le\max_x|\varphi_1-\varphi_2|$；写成「逐点 $|u_1-u_2|\le|\varphi_1-\varphi_2|$」是错的。
7. **用极值原理时没检查 $k>0$。** $k=0$ 时方程退化成 $u_t=0$，极值原理的「扩散」机制消失（虽然结论还可能对，但论证不成立）；$k<0$ 时是反向热方程，结论直接错。
8. **反例构造不完整。** 例 7.1 必须同时说明「初值为零」和「$t>0$ 时内部取正值」，只说「解会振荡」不算证明。例 7.2 必须给出初值差的量级 $1/n$ 与解的量级 $e^{kn^2}/n$ 的对比。
9. **把「$t<0$ 不适定」误解成「$t>0$ 不适定」。** 扩散方程正向是适定的（至少对有界解），不适定只发生在反向。波动方程两个方向都适定。
10. **OCR 陷阱**：Page 84 的 $M+\varepsilon l^{2}$ 被 OCR 成 $M+\varepsilon e^{2}$；Page 85 定理 7.1 的 “unless $a$ is constant” 应为 “unless $u$ is constant”。抄讲义时以数学内容为准，不要照搬错字。
11. **以为「存在性」是本章证明的。** 讲义对存在性只作陈述（引用前面的构造与后续第 8 章的级数），没有给出一般存在性定理的完整证明；本章实际证明的是**唯一性**与**稳定性**，存在性靠具体构造（热核、达朗贝尔公式、分离变量级数）。写答案时说清楚「讲义未证明存在性」比硬编一个证明安全。
12. **把「稳定」与「有界」混为一谈。** 稳定性要求的是「数据到解的映射连续」，即解差被数据差控制；单纯「解有界」不构成稳定性。反向热方程（例 7.2）就是现成的反例：数据差可以任意小，而解差无界。

---

## 本部分小结：一条从「算」到「判断」的线

第 5、6 章解决「有源怎么算」，第 7 章解决「算出来的东西为什么可信」。三章合起来的心智模型只有三层：

1. **线性叠加**：源 = 无数瞬时源之和，解 = 各自传播子的积分（Duhamel）。扩散的传播子是热核卷积（全空间），波动的传播子是达朗贝尔积分（特征三角形）。
2. **验证链条**：先猜公式，再代回方程验证，最后靠唯一性确认「这就是那个解」。三步缺一不可——只猜不验是赌博，验了不证唯一是半成品。
3. **定性判断**：极值原理一句话——扩散问题的极值只在「过去 + 侧边」；它撑起唯一性、稳定性，也划出波动方程与扩散方程的分界线。

做题时的顺序建议：先判类型（扩散/波动、齐次/有源、全轴/半轴）、再套对应模板、最后做三个检查（代回方程、初值、边界/衔接）。三章的所有例题都逃不出这个流程。

## 8. 第 8 章 分离变量法

第 8 章把前七章零散用过的「技巧」变成一条可以照着走的流水线：分离 → 特征值问题 → 时间演化 → 叠加 → 用初值定系数。在它前面，第 7 章补上了适定性（存在、唯一、稳定），回答了「凭什么说这个无穷级数就是我要的那个解」。本笔记的 Page n 一律指 PDF 物理页，印刷页码 = n − 4。

先把后面反复出现的字母交代清楚，因为讲义在复用同一批字母时**不给任何提示**，这是很多人卡住的地方：

| 符号 | 是什么 | 取值 / 量纲 | 出现在哪 |
| --- | --- | --- | --- |
| $x$ | 空间坐标 | $0<x<l$，或整直线 | 波动、扩散 |
| $t$ | 时间 | $t\ge 0$（只有单侧） | 波动、扩散 |
| $c$ | **波速**（wave speed） | $c>0$，m/s | $u_{tt}=c^2u_{xx}$ |
| $k$ | **扩散率**（diffusivity） | $k>0$，m²/s | $u_t=ku_{xx}$ |
| $k$ | **分离常数**（separation constant） | 可正、可负、可零 | $X''=kX$，$\Theta''+k\Theta=0$ |
| $\lambda$ | 特征值 | 本章取 $\lambda\ge 0$ | 第 8、9 章 |
| $l$ | 区间长度 | $l>0$ | 第 8 章 |
| $\kappa$ | 热导率 | W/(m·K) | $k=\kappa/(c\rho)$ |

两个必须记住的字母复用：

1. **$c$ 在两个地方意思不同。** 波动方程里 $c$ 是波速（m/s）；而扩散方程的热物性公式 $k=\dfrac{\kappa}{c\rho}$ 里，$c$ 是**比热容**（J/(kg·K)），$\rho$ 是密度（Page 48）。同一个字母，一个讲波跑多快，一个讲材料存多少热。
2. **$k$ 有三种身份。** 扩散率（$u_t=ku_{xx}$，恒正）；分离常数（$X''=kX$，可正可负）；第 9 章里还是分离常数（$\Theta''+k\Theta=0$）。看见 $k$ 先看它出现在哪个等式里。

### 8.1 为什么能假设 $u=X(x)T(t)$（线性叠加）

**它解决什么问题。** 一条弦上有一千种可能的振动形状，一根棒里有一万个可能的温度分布，直接对偏微分方程下手，无从下口。分离变量先只找那种「形状固定、整体只按一个节拍变」的特殊解——像把一段和弦拆成一个个单音：单音好算，和弦只是单音的叠加。

**第一步：乘积假设为什么能把方程拆开。**

以扩散方程为例，设 $u(x,t)=X(x)T(t)$，代入 $u_t=ku_{xx}$：

$$
X(x)T'(t)=kX''(x)T(t).
$$

两边除以 $kXT$（$X,T$ 不恒为零）：

$$
\frac{T'(t)}{kT(t)}=\frac{X''(x)}{X(x)}.
$$

左边只含 $t$，右边只含 $x$。一个只依赖 $t$ 的量恒等于一个只依赖 $x$ 的量，唯一的可能是两边都等于同一个常数。把它记成 $-\lambda$（为什么取负号，8.2 节会说），于是 PDE 裂成两个 ODE：

$$
T'+k\lambda T=0,\qquad X''+\lambda X=0.
$$

这一步能成立的**技术前提**是：方程线性、齐次，而且系数不依赖 $x$、$t$。这也解释了后面为什么变系数方程（$u_t=xu_{xx}$）不能这么做——系数里带了 $x$，除以 $XT$ 之后右边还留着一个 $x$，分不干净。

**第二步：$x$ 和 $t$ 的角色为什么不对称。**

这是整章真正的骨架。$u(x,t)$ 里两个自变量分工完全不同：

- $x$ 在有界区间 $[0,l]$ 上，两端挂着**齐次边界条件**（$u(0,t)=0$、$u(l,t)=0$）。这是「每一时刻都必须满足」的硬约束，它不产生新信息，只负责**筛选允许的形状**。
- $t$ 只跑单侧 $t\ge 0$，条件只落在 $t=0$ 这一条线上的**初值** $u(x,0)=\varphi(x)$、$u_t(x,0)=\psi(x)$。$t$ 方向没有「另一端」，所以 $T$ 的方程不需要边界条件，只有自由常数。

结论就出来了：**边界条件筛 $x$，得到一列离散的 $\lambda_n$；初值条件定 $t$，把自由常数定死。** 把这句话记住，第 8 章一大半的题就不用想「为什么这里要解特征值」。

$X$ 的边值问题叫**特征值问题**（eigenvalue problem）：不是随便哪个 $\lambda$ 都有非零解，只有一列离散的 $\lambda_n$ 才行，对应的解 $X_n$ 叫**特征函数**（eigenfunction）。这个「离散」不是数学上的凑巧，是「有界区间 + 两端齐次条件」逼出来的，8.2 节会亲手验证。

**第三步：一个特解不够，靠线性叠加拼出通解。**

$X_n(x)T_n(t)$ 只满足方程和边界，满足不了任意初值。办法是把所有特解加起来：

$$
u(x,t)=\sum_{n}X_n(x)T_n(t).
$$

合法性来自**叠加原理**（superposition principle）：算子 $L$ 线性 ⇒ $L\Big(\sum_n u_n\Big)=\sum_n Lu_n=0$；边界齐次 ⇒ 每一项在 $x=0,l$ 处为零 ⇒ 无穷和也为零。所以「每一项都是解」就推出「和也是解」。

叠加原理有两个不能松口的前提，抄在草稿纸最上面：

1. **方程必须齐次。** 右端有 $f(x,t)\neq 0$ 时，$L(u_1+u_2)=2f\neq f$，加起来不是解。得先找一个特解 $u_p$，再对 $u-u_p$ 用叠加。
2. **边界必须齐次。** $u(0,t)=g(t)\neq 0$ 时，先减掉一个满足边界的「抬升函数」$w$（$u=v+w$，$w(0,t)=g(t)$、$w(l,t)=0$），让 $v$ 的边界变齐次再分离。本章例题和讲义的边界全是齐次的，所以讲义没有展开这一步；但作业里一旦出现非齐次边界，这是唯一正确的起手式。

**第四步：这个假设什么时候不能用。**

三种情况要当场换路：非线性（$u^3$、$uu_x$）、变系数（$u_t=xu_{xx}$）、非齐次右端。前两种连叠加都不成立，第三种要拆特解。

### 8.2 边界条件决定特征值（Sturm–Liouville 的雏形）

**它解决什么问题。** 一根两端固定的吉他弦，不是任意波长都能站住——只有能「卡进」这两个端点的波长才行，所以它只能发出基频和一列泛音。边界条件就是那把尺子，它决定了允许哪些 $\lambda$。同一根弦，你把两端改成自由滑动（Neumann），允许的频率立刻变了。

**标准特征值问题。**

$$
X''=-\lambda X,\qquad \text{two homogeneous boundary conditions}.
$$

必须把 $\lambda>0$、$\lambda=0$、$\lambda<0$ 三种情形都过一遍，**这是最容易漏的一步**。以两端为零的 Dirichlet 情形为例（讲义 Page 95–98 走了一遍完整的）：

**情形 $\lambda=\beta^2>0$：**
$$
X=C\cos\beta x+D\sin\beta x.
$$
$X(0)=0\Rightarrow C=0$；$X(l)=0\Rightarrow D\sin\beta l=0$。$D\neq 0$（否则平凡），故
$$
\sin\beta l=0\ \Rightarrow\ \beta l=n\pi\ \Rightarrow\ \lambda_n=\left(\frac{n\pi}{l}\right)^2,\quad X_n=\sin\frac{n\pi x}{l},\quad n=1,2,\dots
$$

**情形 $\lambda=0$：**
$$
X=Ax+B.
$$
$X(0)=0\Rightarrow B=0$；$X(l)=0\Rightarrow Al=0\Rightarrow A=0$。平凡，舍弃。

**情形 $\lambda=-\gamma^2<0$：**
$$
X=A\cosh\gamma x+B\sinh\gamma x.
$$
$X(0)=0\Rightarrow A=0$；$X(l)=B\sinh\gamma l=0$。$\gamma l\neq 0$ 时 $\sinh\gamma l\neq 0$，故 $B=0$。平凡，舍弃。

只有 $\lambda>0$ 给出了非零解。直观上：$\lambda<0$ 时 $X$ 是单调或指数型的，没有「振荡」的本事，没法在 $[0,l]$ 内部拐回来同时两端归零；$\lambda=0$ 时 $X$ 是直线，两端归零只能整条为零；只有 $\lambda>0$ 让 $X$ 变成三角函数，才能振荡出节点并在两端压到零。

**四族边界条件对照表**（这张表要背，但背的时候必须连带边界条件一起背，不能只背结论）：

| 边界条件 | 特征值 $\lambda_n$ | 特征函数 $X_n$ | $n$ 从几开始 |
| --- | --- | --- | --- |
| Dirichlet：$X(0)=X(l)=0$ | $\left(\dfrac{n\pi}{l}\right)^2$ | $\sin\dfrac{n\pi x}{l}$ | $n=1$ |
| Neumann：$X'(0)=X'(l)=0$ | $\left(\dfrac{n\pi}{l}\right)^2$，另有 $\lambda_0=0$ | $\cos\dfrac{n\pi x}{l}$，另有 $X_0=1$ | $n=0$ |
| 混合：$X(0)=X'(l)=0$ | $\left(\dfrac{(n+\frac12)\pi}{l}\right)^2$ | $\sin\dfrac{(n+\frac12)\pi x}{l}$ | $n=0$ |
| 混合：$X'(0)=X(l)=0$ | $\left(\dfrac{(n+\frac12)\pi}{l}\right)^2$ | $\cos\dfrac{(n+\frac12)\pi x}{l}$ | $n=0$ |
| 周期：$X(-l)=X(l)$，$X'(-l)=X'(l)$ | $\left(\dfrac{n\pi}{l}\right)^2$，另有 $\lambda_0=0$ | $\cos\dfrac{n\pi x}{l}$、$\sin\dfrac{n\pi x}{l}$，另有 $X_0=1$ | $n=0$ |

四个坑，现在就得记住：

- **Neumann 和周期边界有 $\lambda_0=0$**，对应 $X_0=1$ 这个常数特征函数。漏掉它，答案就少一整项（后面例题 8.5 会看到这一项变成 $a_0+b_0t$，是线性增长，不是常数）。
- **混合边界给的是「半整数」特征值**，$\beta l=(n+\frac12)\pi$，不是 $n\pi$。
- **$n$ 的起点不一样**：Dirichlet 从 1 开始（因为 $n=0$ 给 $X\equiv 0$），混合和 Neumann 从 0 开始。写求和号时 $\sum_{n=1}$ 还是 $\sum_{n=0}$ 写错，整道题的答案就错一项。
- **特征函数跟边界条件配对**，不能把 $\sin$ 配 Neumann。讲义在 Page 111 就印错过一次（把 $\sin\lambda_nx$ 印成 $\sinh\lambda_nx$）。

**Sturm–Liouville 的雏形。** 上面这些问题都能写成同一个形式：

$$
-(p(x)X')'+q(x)X=\lambda w(x)X.
$$

本章的所有情形都是 $p\equiv 1$、$q\equiv 0$、$w\equiv 1$ 的特例——也就是最干净的那种。这个一般形式下的结论是：特征值全为实数、可数、可以排成一列趋于无穷；不同特征值的特征函数在权重 $w$ 下正交；这族特征函数**完备**（任何「合理的」函数都能按它展开）。这三条正是 8.3 节能用 Fourier 级数定系数的底气。

**讲义未证明**这套一般理论。第 8 章只在一个个具体边界条件上验证了「$\lambda_n$ 存在、$X_n$ 正交」，没有给出「所有 $X_n$ 加起来能表示任意函数」的证明。所以本笔记也只用、不证，遇到「为什么一定完备」的追问，如实说这是 Sturm–Liouville 理论的内容（Page 95–100 只有具体例子，没有一般定理）。

### 8.3 Fourier 级数定系数

**它解决什么问题。** 初值 $\varphi(x)$ 是已知的、形状任意的函数，现在手里有一族特征函数 $\{X_n\}$，要问「$\varphi$ 里每个 $X_n$ 各占多少」。这件事的本质是**投影**：就像用一组标准砝码去称一份重量，每个分量多重，用内积（积分）量出来。

**正交性从哪来。**

$$
\int_0^l \sin\frac{n\pi x}{l}\sin\frac{m\pi x}{l}\,dx=\frac{l}{2}\delta_{nm}.
$$

推导用积化和差：$\sin A\sin B=\frac12[\cos(A-B)-\cos(A+B)]$，当 $n\neq m$ 时两个余弦在一个整周期上积分为零；$n=m$ 时只剩 $\frac12\int_0^l\big(1-\cos\frac{2n\pi x}{l}\big)dx=\frac l2$。整套定系数的方法就架在这一个等式上。

**通用公式（最好记的形式）。**

$$
C_n=\frac{\displaystyle\int_0^l f(x)X_n(x)\,dx}{\displaystyle\int_0^l X_n^2(x)\,dx}.
$$

分子是把 $f$ 投影到 $X_n$ 上，分母是 $X_n$ 自己的「长度平方」。四族边界、各种区间，全用这一个式子，只要把 $X_n$ 和区间换掉。各族的 $\int X_n^2$ 列在下表，用的时候直接查：

| 特征函数族 | 区间 | $\int X_n^2$ |
| --- | --- | --- |
| $\sin\frac{n\pi x}{l}$ 或 $\cos\frac{n\pi x}{l}$ | $[0,l]$ | $l/2$ |
| 常数 $1$（$n=0$ 项） | $[0,l]$ | $l$ |
| $\sin\frac{n\pi\theta}{\beta}$ | $[0,\beta]$ | $\beta/2$ |
| $1,\cos n\theta,\sin n\theta$ | $[0,2\pi]$ | 常数项 $2\pi$，其余 $\pi$ |

**波动方程的两个系数公式**（这是第 8 章最常考的一组）：

$$
C_n=\frac{2}{l}\int_0^l\varphi(x)\sin\frac{n\pi x}{l}\,dx,\qquad
D_n=\frac{2}{cn\pi}\int_0^l\psi(x)\sin\frac{n\pi x}{l}\,dx.
$$

$C_n$ 和 $D_n$ 长得不对称，原因只有一个：$D_n$ 来自「对 $t$ 求一次导再令 $t=0$」。$u_t$ 会把 $\sin\frac{n\pi ct}{l}$ 求导成 $\frac{n\pi c}{l}\cos\frac{n\pi ct}{l}$，多出来的 $\frac{n\pi c}{l}$ 必须除回去：

$$
D_n\frac{n\pi c}{l}=\frac{2}{l}\int_0^l\psi\sin\frac{n\pi x}{l}\,dx
\ \Longrightarrow\
D_n=\frac{l}{n\pi c}\cdot\frac2l\int_0^l\psi\sin\frac{n\pi x}{l}\,dx=\frac{2}{cn\pi}\int_0^l\psi\sin\frac{n\pi x}{l}\,dx.
$$

扩散方程只有一组系数（因为只有一个初值条件），所以不会出现这个 $\frac{1}{cn\pi}$——看见它就知道题是波动的。

**一个经常被忽略的细节：初值匹配是投影，不是逐项比对。** 只有当初值恰好就是某个特征函数（比如 $\varphi=\sin4x$）时，才能直接说「$C_4=1$，其余为零」。一般情况下必须真的去算积分，哪怕初值是常数 $1$ 也一样（教材习题 1 就是拿 $1$ 去展开，Page 101–102）。

### 8.4 例题完整解法

#### 例题 8.1（Page 95–98）两端固定弦的振动：波动 + Dirichlet

**原题。**

$$
\begin{cases}
u_{tt}=c^2u_{xx}, & 0<x<l,\ t>0\\[2pt]
u(0,t)=0=u(l,t), & \text{B.C. (Dirichlet)}\\[2pt]
u(x,0)=\varphi(x),\quad u_t(x,0)=\psi(x), & \text{I.C.}
\end{cases}
$$

**Step 1：分离。** 设 $u=X(x)T(t)$，代入得 $X\ddot T=c^2X''T$，两边除以 $c^2XT$：

$$
\frac{X''}{X}=\frac{\ddot T}{c^2T}=k\quad(\text{separation constant}).
$$

**Step 2：解 $X$ 的特征值问题。** $X''=kX$，分三种情形：

- $k=0$：$X=Ax+B$。$X(0)=B=0$；$X(l)=Al=0\Rightarrow A=0$。平凡解，舍弃。
- $k=\mu^2>0$：$X=Ae^{\mu x}+Be^{-\mu x}$。$X(0)=0\Rightarrow B=-A$；$X(l)=A\big(e^{\mu l}-e^{-\mu l}\big)=0$。因 $\mu l\neq 0$，$e^{2\mu l}\neq1$，故 $A=0$。平凡，舍弃。
- $k=-\lambda^2<0$：$X=A\cos\lambda x+B\sin\lambda x$。$X(0)=0\Rightarrow A=0$；$X(l)=B\sin\lambda l=0$。$B\neq0$ 故

$$
\lambda_n=\frac{n\pi}{l},\qquad X_n(x)=\sin\frac{n\pi x}{l},\quad n=1,2,3,\dots
$$

（常数 $B$ 取 1，因为叠加时还会有一个总系数吸收它。）

**Step 3：解 $T$。** 把 $k=-\lambda^2$ 代回 $\dfrac{\ddot T}{c^2T}=-\lambda^2$：

$$
\ddot T+\lambda^2c^2T=0\ \Longrightarrow\
T_n(t)=C_n\cos\frac{n\pi ct}{l}+D_n\sin\frac{n\pi ct}{l}.
$$

**Step 4：叠加。**

$$
u(x,t)=\sum_{n=1}^{\infty}\left[C_n\cos\frac{n\pi ct}{l}+D_n\sin\frac{n\pi ct}{l}\right]\sin\frac{n\pi x}{l}.
$$

**Step 5：用两个初值定 $C_n$、$D_n$。**

令 $t=0$：

$$
\varphi(x)=\sum_{n=1}^{\infty}C_n\sin\frac{n\pi x}{l}
\ \Longrightarrow\
C_n=\frac{2}{l}\int_0^l\varphi(x)\sin\frac{n\pi x}{l}\,dx.
$$

对 $t$ 求导后再令 $t=0$：

$$
u_t=\sum_{n=1}^{\infty}\left[-C_n\frac{n\pi c}{l}\sin\frac{n\pi ct}{l}+D_n\frac{n\pi c}{l}\cos\frac{n\pi ct}{l}\right]\sin\frac{n\pi x}{l},
$$

$$
\psi(x)=\sum_{n=1}^{\infty}D_n\frac{n\pi c}{l}\sin\frac{n\pi x}{l}
\ \Longrightarrow\
D_n=\frac{2}{cn\pi}\int_0^l\psi(x)\sin\frac{n\pi x}{l}\,dx.
$$

**答案。** 上式四个式子合起来就是解。

**核对（具体数值）。** 取 $l=\pi$、$c=1$、$\varphi(x)=\sin x$、$\psi(x)=0$。此时 $C_1=1$、其余 $C_n=0$、全部 $D_n=0$，解化简为

$$
u(x,t)=\cos t\,\sin x .
$$

验算：$u_{tt}=-\cos t\sin x$，$u_{xx}=-\cos t\sin x$，故 $u_{tt}=u_{xx}=c^2u_{xx}$ ✓；$u(x,0)=\sin x$ ✓；$u_t=-\sin t\sin x$，$u_t(x,0)=0$ ✓；$u(0,t)=u(\pi,t)=0$ ✓。这个特例说明一件很有用的事：**驻波 $\cos t\sin x$ 就是两个方向相反的行波 $\frac12\sin(x-t)+\frac12\sin(x+t)$ 叠出来的**——分离变量解出来的「驻波」，物理上就是行波在两端来回反射的结果。

#### 例题 8.2（Page 98–99）一端定温、一端绝热：扩散 + 混合边界

**原题。**

$$
u_t=ku_{xx},\quad 0<x<l,\ t>0;\qquad u(0,t)=0,\quad u_x(l,t)=0 .
$$

（$x=0$ 端温度钉为零，$x=l$ 端绝热——法向导数为零。附带初值 $u(x,0)=f(x)$。）

**Step 1：分离。** $u=XT$，代入 $u_t=ku_{xx}$：$XT'=kX''T$，除以 $kXT$：

$$
\frac{X''}{X}=\frac{T'}{kT}=-\lambda.
$$

**Step 2：特征值问题。**

$$
X''=-\lambda X,\qquad X(0)=0,\quad X'(l)=0.
$$

- $\lambda=-\gamma^2<0$：$X=A\cosh\gamma x+B\sinh\gamma x$。$X(0)=0\Rightarrow A=0$，$X=B\sinh\gamma x$；$X'(l)=B\gamma\cosh\gamma l=0\Rightarrow B=0$。无解。
- $\lambda=0$：$X=Ax+B$。$X(0)=0\Rightarrow B=0$，$X'(l)=A=0$。无解。**零不是特征值**（这是混合边界与 Neumann 的关键差别）。
- $\lambda=\beta^2>0$：$X=C\cos\beta x+D\sin\beta x$。$X(0)=0\Rightarrow C=0$，$X=D\sin\beta x$；$X'(l)=D\beta\cos\beta l=0$，$D\neq0$ 故

$$
\cos\beta l=0\ \Longrightarrow\ \beta l=\frac{\pi}{2}+n\pi=\left(n+\frac12\right)\pi,\quad n=0,1,2,\dots
$$

$$
\lambda_n=\left(\frac{(n+\frac12)\pi}{l}\right)^2,\qquad X_n(x)=\sin\frac{(n+\frac12)\pi x}{l}.
$$

**Step 3：时间因子。** $T_n'=-k\lambda_nT_n\Rightarrow T_n(t)=e^{-k\lambda_nt}$。

**Step 4：叠加 + 定系数。**

$$
u(x,t)=\sum_{n=0}^{\infty}C_n\sin\frac{(n+\frac12)\pi x}{l}\,e^{-k\left(\frac{(n+\frac12)\pi}{l}\right)^2t},
$$

$$
C_n=\frac{2}{l}\int_0^l f(x)\sin\frac{(n+\frac12)\pi x}{l}\,dx .
$$

**核对。** 端点条件：$x=0$ 处 $\sin0=0$ ✓；$x=l$ 处的导数

$$
X_n'(l)=\frac{(n+\frac12)\pi}{l}\cos\left((n+\frac12)\pi\right)=0,
$$

因为 $(n+\frac12)\pi$ 是 $\frac{\pi}{2}$ 的奇数倍 ✓。求和从 $n=0$ 开始也对：$\lambda_0=(\pi/2l)^2\neq0$，所以 $n=0$ 项不退化。

**补充手算（讲义未给，按上面公式算出）：** 若 $f\equiv1$，

$$
\int_0^l\sin\frac{(n+\frac12)\pi x}{l}\,dx=\frac{l}{(n+\frac12)\pi},
\qquad
C_n=\frac{2}{l}\cdot\frac{l}{(n+\frac12)\pi}=\frac{4}{(2n+1)\pi}.
$$

于是 $u(x,t)=\dfrac{4}{\pi}\displaystyle\sum_{n=0}^{\infty}\frac{1}{2n+1}\sin\frac{(2n+1)\pi x}{2l}\,e^{-k\left(\frac{(2n+1)\pi}{2l}\right)^2t}$。这个形式和例题 8.4 的答案结构一样，都只剩奇数阶——原因是初值 $f\equiv1$ 关于 $x=l$ 的对称性与特征函数的奇偶性。

#### 例题 8.3（Page 100–101）扩散系数不是 1：$u_t=2u_{xx}$

**原题。**

$$
u_t-2u_{xx}=0,\quad t>0,\ x\in(0,\pi);\qquad u(x,0)=\sin4x,\quad u(0,t)=u(\pi,t)=0 .
$$

**Step 1：分离。** $u=XT$，代入：

$$
\frac{T'}{2T}=\frac{X''}{X}=-\lambda
\ \Longrightarrow\
T'+2\lambda T=0,\quad X''+\lambda X=0 .
$$

**Step 2：特征值问题。** $X(0)=X(\pi)=0$，由 8.2 节的 Dirichlet 结果（$l=\pi$）：

$$
X_n=\sin nx,\qquad \lambda_n=n^2,\quad n\in\mathbb N .
$$

**Step 3：时间因子。** 代回 $T'+2n^2T=0$：

$$
T_n(t)=c_ne^{-2n^2t}.
$$

**Step 4：叠加并定系数。**

$$
u(x,t)=\sum_{n=1}^{\infty}c_ne^{-2n^2t}\sin nx .
$$

初值 $u(x,0)=\sin4x$ 本身就是第 4 个特征函数，直接比对：$c_4=1$，其余全为零。

**答案。**

$$
\boxed{\,u(x,t)=e^{-2\cdot4^2t}\sin4x=e^{-32t}\sin4x\,}
$$

**核对。** $u_t=-32e^{-32t}\sin4x$；$u_{xx}=-16e^{-32t}\sin4x$，$2u_{xx}=-32e^{-32t}\sin4x$，两式相等 ✓；$u(x,0)=\sin4x$ ✓；两端 $\sin4\cdot0=\sin4\pi=0$ ✓。指数 $-32$ 的来源是「$2$（扩散率）× $4^2$（特征值）」，两个因子都不能少。

#### 例题 8.4（Page 101–102）金属棒两端突然入冰浴

**原题。** 长度 $l$ 的金属棒，侧面绝热，初始温度处处为 $1$。$t=0$ 时两端突然浸入 $0^\circ$ 冰浴。写方程、边界条件、初始条件和解。已知展开式

$$
1=\frac{4}{\pi}\left(\sin\frac{\pi x}{l}+\frac13\sin\frac{3\pi x}{l}+\frac15\sin\frac{5\pi x}{l}+\cdots\right).
$$

**Step 1：建模。**

$$
\begin{cases}
u_t-ku_{xx}=0, & 0<x<l,\ t>0\\[2pt]
u(x,0)=1, & 0<x<l\\[2pt]
u(0,t)=0=u(l,t), & t>0
\end{cases}
$$

**Step 2：分离 + 特征值。** 与例题 8.1 的 Dirichlet 部分完全一样：

$$
\frac{T'}{kT}=\frac{X''}{X}=-\lambda,\qquad
X_n=\sin\frac{n\pi x}{l},\quad \lambda_n=\left(\frac{n\pi}{l}\right)^2,\quad n=1,2,\dots
$$

**Step 3：时间因子。**

$$
T_n=A_ne^{-k(n\pi/l)^2t},\qquad
u(x,t)=\sum_{n=1}^{\infty}A_n\sin\frac{n\pi x}{l}\,e^{-k(n\pi/l)^2t}.
$$

**Step 4：定系数。** 令 $t=0$：$\displaystyle\sum_{n=1}^\infty A_n\sin\frac{n\pi x}{l}=1$。与讲义给的展开式逐项比较：

$$
A_n=\frac{4}{n\pi}\ (n\ \text{odd}),\qquad A_n=0\ (n\ \text{even}).
$$

**答案。**

$$
\boxed{\,u(x,t)=\frac{4}{\pi}\sum_{n\ \text{odd}}\frac{1}{n}\sin\frac{n\pi x}{l}\,e^{-k(n\pi/l)^2t}\,}
$$

**核对。** $t=0$ 时回到讲义给的展开式 ✓；$x=0$、$x=l$ 时 $\sin(n\pi)=0$ ✓。

**物理读法（这部分比公式重要）。** 每个模态的衰减率是 $k(n\pi/l)^2$，**和 $n$ 的平方成正比**。取 $l=\pi$、$k=1$，第 $n$ 个模态就是 $e^{-n^2t}$：$n=1$ 衰减到一半要 $t=\ln2\approx0.69$；到那一刻，$n=3$ 已经衰减 $2^{-9}\approx2.0\times10^{-3}$，$n=5$ 是 $2^{-25}\approx3.0\times10^{-8}$。所以很短时间之后：温度分布先被抹得**极其光滑**（高频先死），再整体指数趋零。这就是「扩散抹平奇性」的具体样子，也和第 7 章对照表里「$t\to+\infty$ 衰减到 0」一致（Page 91）。

#### 例题 8.5（Page 99–100）波动 + Neumann：讲义只写了一半

**原题。**

$$
u_{tt}=c^2u_{xx},\quad 0<x<l;\qquad u_x(0,t)=0=u_x(l,t);\qquad u(x,0)=\varphi(x),\ u_t(x,0)=\psi(x).
$$

**Step 1：分离**，得 $\dfrac{X''}{X}=\dfrac{\ddot T}{c^2T}=k$。

**Step 2：讨论 $k$（讲义写出了全过程）。**

- $k=0$：$X=Ax+B$。$u_x(0,t)=AT(t)=0\Rightarrow A=0$，$B$ 任意，故 $X_0=1$。同时 $\dfrac{\ddot T}{c^2T}=0\Rightarrow T(t)=C+Dt$。**$k=0$ 给出非平凡解**，这是 Neumann 边界最特殊的地方。
- $k=\mu^2>0$：$X=Ae^{\mu x}+Be^{-\mu x}$。$X'(0)=0\Rightarrow A=B$；$X'(l)=A\mu(e^{\mu l}-e^{-\mu l})=0\Rightarrow A=B=0$。舍弃。
- $k=-\lambda^2<0$：$X=A\cos\lambda x+B\sin\lambda x$。$X'(0)=\lambda B=0\Rightarrow B=0$，$X=A\cos\lambda x$；$X'(l)=-\lambda A\sin\lambda l=0\Rightarrow$

$$
\sin\lambda l=0\ \Longrightarrow\ \lambda_n=\frac{n\pi}{l},\quad X_n(x)=\cos\frac{n\pi x}{l},\quad n=1,2,\dots
$$

> **讲义到此为止**：Page 100 末尾停在「$\lambda=n\pi/l$，取 $A=1$」，**没有写 $T_n(t)$、没有写叠加式、也没有给系数公式**。下面是按标准推导补齐的，**讲义未证明、也未给出**，作业以老师板书为准。

**Step 3（补齐）：时间因子。** 对 $n\ge1$：$\ddot T_n+\left(\dfrac{n\pi c}{l}\right)^2T_n=0$，故

$$
T_n=A_n\cos\frac{n\pi ct}{l}+B_n\sin\frac{n\pi ct}{l}.
$$

对 $n=0$：$T_0=C_0+D_0t$。

**Step 4（补齐）：叠加。**

$$
u(x,t)=\frac{a_0+b_0t}{2}+\sum_{n=1}^{\infty}\left[A_n\cos\frac{n\pi ct}{l}+B_n\sin\frac{n\pi ct}{l}\right]\cos\frac{n\pi x}{l}.
$$

**Step 5（补齐）：定系数。** 令 $t=0$：

$$
\varphi(x)=\frac{a_0}{2}+\sum_{n=1}^{\infty}A_n\cos\frac{n\pi x}{l}
\ \Longrightarrow\
a_0=\frac{2}{l}\int_0^l\varphi(x)\,dx,\quad
A_n=\frac{2}{l}\int_0^l\varphi(x)\cos\frac{n\pi x}{l}\,dx .
$$

对 $t$ 求导令 $t=0$：

$$
\psi(x)=\frac{b_0}{2}+\sum_{n=1}^{\infty}B_n\frac{n\pi c}{l}\cos\frac{n\pi x}{l}
\ \Longrightarrow\
b_0=\frac{2}{l}\int_0^l\psi(x)\,dx,\quad
B_n=\frac{2}{n\pi c}\int_0^l\psi(x)\cos\frac{n\pi x}{l}\,dx .
$$

**核对 $b_0$ 这一项。** $u_t$ 在 $t=0$ 是 $\dfrac{b_0}{2}+\sum B_n\dfrac{n\pi c}{l}\cos(\cdots)$；而 $\psi$ 的余弦展开是 $\dfrac{\alpha_0}{2}+\sum\alpha_n\cos(\cdots)$，其中 $\alpha_0=\dfrac2l\int_0^l\psi$、$\alpha_n=\dfrac2l\int_0^l\psi\cos$。对应起来 $\dfrac{b_0}{2}=\dfrac{\alpha_0}{2}$ 得 $b_0=\dfrac2l\int\psi$，$\dfrac{B_n n\pi c}{l}=\alpha_n$ 得上面的 $B_n$，两处都对得上 ✓。

**物理读法。** Neumann 边界对应「两端可以自由滑动」的弦：整体平移和整体匀速漂移都不受约束，所以会出现 $a_0+b_0t$ 这一项——它是**动量守恒**的直接体现，不是数学垃圾。如果 $b_0\neq0$，弦会整体匀速漂走；这也是纯 Neumann 问题解不唯一（差一个常数）的同一个根源。

### 8.5 本章自检与常见错误

**交卷前对着这张单子过一遍。**

1. $\lambda>0$、$\lambda=0$、$\lambda<0$ 三种情形都讨论了吗？只写 $\lambda>0$ 那一支、跳过另外两种，大概率扣分。
2. 边界条件是哪一种？$\lambda_0=0$ 该不该有？求和号从 $n=0$ 还是 $n=1$ 开始？
3. 特征函数和边界条件配对了吗（Dirichlet 配 $\sin$，Neumann 配 $\cos$，混合配半整数）？
4. 求 $D_n$ 时除掉了 $\dfrac{n\pi c}{l}$ 吗？扩散方程没有这一项。
5. 正交性的范数是 $l/2$、$l$、$\beta/2$ 还是 $2\pi/\pi$？
6. 初值是「投影」算出来的，还是「恰好是特征函数」？后者才能直接读系数。
7. 方程和边界都齐次吗？不齐次时叠加原理**直接**不能用。
8. 答案代回原方程和初值验算了吗？（至少抽查 $n=1$ 那一项。）

**五个高频错误。**

- **漏 $k=0$。** Dirichlet 下它是平凡解，可以直接排除；Neumann、周期边界下它给出常数特征函数，漏了就少一项。判断标准是「边界允许常数函数吗」。
- **把半整数特征值写成整数。** 混合边界 $\cos\beta l=0$ 的解是 $(n+\frac12)\pi$，凡是出现 $\cos$ 在端点为零的条件，几乎都会冒出 $\frac12$。
- **$D_n$ 漏因子。** $D_n=\frac{2}{cn\pi}\int\psi\sin$，分母里的 $n\pi$ 来自「对 $t$ 求导」，扩散方程没有。写成 $\frac2l\int\psi\sin$ 是最常见的失分点。
- **$\sin$ 与 $\sinh$ 混。** 解 $T$ 用 $\cos/\sin$（振荡），解 $\lambda<0$ 的 $X$ 才用 $\cosh/\sinh$（增长/衰减）。两者在题里常同时出现，抄的时候盯住是哪一个方程。
- **非齐次问题硬套叠加。** 右端有 $f\neq0$ 时，先求特解再叠加齐次解；边界非齐次时，先抬升再分离。讲义本章没有这类例题，但它一定是作业的第一道坎。

---

## 9. 第 9 章 拉普拉斯方程

### 9.1 方程与物理来源（稳态、无源）

**它解决什么问题。** 一杯热水放一整夜，温度不再随时间变了——扩散已经「跑到头」。数学上就是把扩散方程里的 $u_t$ 换成 0：$u_t=ku_{xx}$ 变成 $u_{xx}=0$，二维就是

$$
\Delta u=u_{xx}+u_{yy}=0 .
$$

所以 Laplace 方程本质上是**扩散方程的稳态极限**：它描述的不是「怎么变化」，而是「变化停下来的样子」。像一张拉紧了晾干的床单，形状完全由边框决定，中间不再自己动。

**定义（Page 105）。** 一维 $u_{xx}=0$；二维 $\Delta u=u_{xx}+u_{yy}=0$；三维 $\Delta u=u_{xx}+u_{yy}+u_{zz}=0$。非齐次版本

$$
\Delta u=f
$$

叫 **Poisson 方程**（Poisson's equation）。$\Delta u=0$ 的解叫**调和函数**（harmonic function）。

**三个物理来源（Page 105–107）。**

1. **复解析函数的实部与虚部。** 设 $f(z)=\sum c_nz^n$，$z=x+iy$，$f=u+iv$。由 Cauchy–Riemann 方程 $u_y=-v_x$、$v_y=u_x$，再交叉求导得 $u_{xx}+u_{yy}=0$。所以任何解析函数的实部、虚部都调和——这是复变与 PDE 之间的桥。
2. **静电场。** $\nabla\times E=0$ 给出 $E=-\nabla\varphi$（$\varphi$ 是电位）；$\nabla\cdot E=4\pi\rho$ 代入得

$$
\Delta\varphi=-\nabla\cdot E=-4\pi\rho ,
$$

即 $\Delta\varphi=f$，$f=-4\pi\rho$。无电荷处 $\rho=0$，就是 Laplace 方程。

3. **无旋不可压定常流。** $\nabla\times v=0\Rightarrow v=-\nabla\varphi$（速度势）；无源无汇 $\nabla\cdot v=0\Rightarrow\Delta\varphi=0$。

**结构上的关键变化：没有时间，就没有初值。** 第 8 章是「初边值问题」（初值 + 边界），第 9 章是纯粹的**边值问题**（boundary value problem）：整个解由区域边界上的数据唯一决定，没有「从某个初始状态演化过来」这回事。$x$、$y$ 都是空间变量，地位完全对称——这和第 8 章里 $x$、$t$ 的不对称正好相反。

**边值问题凭什么适定。** 第 7 章的极值原理在稳态下退化成一条极强的断言：调和函数在区域**内部**既取不到严格最大值，也取不到严格最小值（除非它恒为常数）。于是「两个解相减得零」的唯一性论证原样搬过来：差值函数调和、边界为零 ⇒ 恒为零。**讲义的第九章没有重证这一条**，它用的是第 7 章（Page 83–85）那套极值原理，退化情形 $u_t=0$ 时结论直接继承。

**一个反直觉点，值得单独记。** 椭圆型方程没有「有限传播速度」：边界上改一点点，内部**处处**都会跟着变，远处的点也立刻受影响。这和第 7 章对照表里「扩散方程传播速度无限」那一行是同一条性质（Page 91）。波动方程不是这样——边界动一下，要等 $t=x/c$ 才传到 $x$ 处。

### 9.2 极坐标下的形式

**它解决什么问题。** 方形房间用直角坐标，圆形地毯必须用极坐标——区域形状决定坐标系。讲义先花了整整一节讲 $\Delta$ 的平移不变性和旋转不变性（Page 107–108），目的就是告诉你：**圆的问题在极坐标下一定最简单**，因为 $\Delta$ 本身不认方向。

**变换与取值范围。**

$$
x=r\cos\theta,\qquad y=r\sin\theta,\qquad r\ge0,\quad 0\le\theta<2\pi .
$$

Jacobian（讲义按 $(r,\theta)\to(x,y)$ 排）：

$$
F=\begin{pmatrix}\cos\theta & \sin\theta\\ -r\sin\theta & r\cos\theta\end{pmatrix},\qquad \det F=r .
$$

**第一个坑：$\dfrac{\partial r}{\partial x}\neq\left(\dfrac{\partial x}{\partial r}\right)^{-1}$。** 单独看，$\dfrac{\partial x}{\partial\theta}=-r\sin\theta$，而 $\dfrac{\partial\theta}{\partial x}=-\dfrac{\sin\theta}{r}$，两者差一个 $1/r$。所以求逆必须走矩阵：

$$
F^{-1}=\begin{pmatrix}\cos\theta & -\dfrac{\sin\theta}{r}\\[4pt] \sin\theta & \dfrac{\cos\theta}{r}\end{pmatrix}.
$$

由此得到两个一阶算子：

$$
\frac{\partial}{\partial x}=\cos\theta\frac{\partial}{\partial r}-\frac{\sin\theta}{r}\frac{\partial}{\partial\theta},\qquad
\frac{\partial}{\partial y}=\sin\theta\frac{\partial}{\partial r}+\frac{\cos\theta}{r}\frac{\partial}{\partial\theta}.
$$

**第二个坑：平方时算子要作用在乘积上。** 系数里含 $\theta$、$1/r$，它们也会被另一个算子求导，于是多出低阶项。老老实实乘完相加（交叉项一正一负抵消，$\sin^2+\cos^2=1$）：

$$
\boxed{\ \Delta_2=\frac{\partial^2}{\partial r^2}+\frac{1}{r}\frac{\partial}{\partial r}+\frac{1}{r^2}\frac{\partial^2}{\partial\theta^2}\ }
$$

即

$$
u_{rr}+\frac1r u_r+\frac1{r^2}u_{\theta\theta}=0 .
$$

**记忆法。** 写成

$$
\Delta_2=\frac1r\frac{\partial}{\partial r}\left(r\frac{\partial}{\partial r}\right)+\frac{1}{r^2}\frac{\partial^2}{\partial\theta^2},
$$

展开就是三项，比硬背三项少记一个符号。

**自检技巧（讲义没写，但两分钟能救命）。** 取 $u=x=r\cos\theta$（它显然调和）。算：$u_r=\cos\theta$，$u_{rr}=0$，$u_{\theta\theta}=-r\cos\theta$。代入：

$$
\Delta u=0+\frac{\cos\theta}{r}+\frac{1}{r^2}(-r\cos\theta)=\frac{\cos\theta}{r}-\frac{\cos\theta}{r}=0\ \checkmark
$$

再拿 $u=\ln r$ 试：$u_r=1/r$，$u_{rr}=-1/r^2$，$u_{\theta\theta}=0$，得 $-1/r^2+1/r^2=0$ ✓。公式记错的时候（最常见是漏掉 $\frac1ru_r$）用这两个一验就露馅。

**径向解。** 若 $u$ 只依赖 $r$：

$$
0=u_{rr}+\frac1r u_r=\frac{1}{r}(ru_r)_r
\ \Longrightarrow\
ru_r=c_1
\ \Longrightarrow\
u=c_1\ln r+c_2 .
$$

$\ln r$ 就是二维的基本解，圆外、圆内问题的 $r^{-n}$ 和 $\ln r$ 全从这儿长出来（Page 110）。一维的对应物是 $u=c_1x+c_2$（直线），三维则是 $c_1/r+c_2$——维数不同，径向解的形式就不同（三维这一条是标准结果，讲义本块未涉及）。

### 9.3 楔形域 / 环形域 / 圆外 / 圆内（Poisson 公式）

**分离变量的一般框架。** 设 $u=R(r)\Theta(\theta)$，代入极坐标方程，除以 $R\Theta$ 再乘 $r^2$：

$$
\frac{r^2R''+rR'}{R}=-\frac{\Theta''}{\Theta}=k .
$$

**⚠️ 这里的 $k$ 是分离常数，可正可负可零，和第 8 章的扩散率 $k>0$ 毫无关系。** 同一份讲义重复用这个字母，是本课最容易混的一处。

于是得到一对 ODE：

$$
\Theta''+k\Theta=0,\qquad r^2R''+rR'-kR=0 .
$$

径向那个是 Euler 方程，试解 $R=r^\alpha$，得指标方程 $\alpha(\alpha-1)+\alpha-k=0$，即 $\alpha^2=k$。三种情形：

| $k$ | 角向 $\Theta$ | 径向 $R$ |
| --- | --- | --- |
| $k=-\mu^2<0$ | $A\cosh\mu\theta+B\sinh\mu\theta$ | $C\cos(\mu\ln r)+D\sin(\mu\ln r)$（少用） |
| $k=0$ | $A\theta+B$ | $C+D\ln r$（重根） |
| $k=\mu^2>0$ | $A\cos\mu\theta+B\sin\mu\theta$ | $Cr^{\mu}+Dr^{-\mu}$ |

**选解的三条判据（本节真正的灵魂，比公式重要）。**

1. **区域含原点**（圆盘、半圆盘、四分之一圆盘）：$r^{-\mu}$ 在 $r=0$ 发散，$\ln r$ 也发散，必须扔掉。
2. **环形域、圆外域**：不含原点，径向两支都保留。
3. **角向条件**：
   - 整圆要求 $\Theta$ 以 $2\pi$ 为周期：$k=0$ 时 $A=0$（否则 $\theta=0$ 与 $\theta=2\pi$ 接不上）；$k=\mu^2>0$ 时 $\mu=n\in\mathbb N$。
   - 楔形域 $\theta\in[0,\beta]$ 要求两端为零：$\Theta=\sin\dfrac{n\pi\theta}{\beta}$，$\mu=\dfrac{n\pi}{\beta}$（**一般不是整数**）。

这三条判据的作用，就是把这三种 $k$ 情形里「物理上不能用」的那些解直接掐掉。解题时先问「区域长什么样」，比先背公式有用得多。

**（一）楔形域（Wedge，Page 112–113）。** 问题：

$$
u(r,0)=0=u(r,\beta),\qquad \frac{\partial u}{\partial r}(a,\theta)=h(\theta),\qquad \Delta u=0 .
$$

注意边界是 **Neumann 型**（给定法向导数 $u_r$），不是给定 $u$ 本身。

角向：$\Theta(0)=0\Rightarrow A=0$；$\Theta(\beta)=0\Rightarrow\sin\mu\beta=0\Rightarrow\mu=\dfrac{n\pi}{\beta}$，$n=1,2,\dots$

径向：$\alpha=\pm\dfrac{n\pi}{\beta}$；$r^{-n\pi/\beta}$ 在 $r=0$ 发散，舍去。故

$$
u(r,\theta)=\sum_{n=1}^{\infty}A_nr^{\,n\pi/\beta}\sin\frac{n\pi\theta}{\beta}.
$$

用导数边界条件：

$$
u_r(a,\theta)=\sum_{n=1}^{\infty}A_n\frac{n\pi}{\beta}a^{\,n\pi/\beta-1}\sin\frac{n\pi\theta}{\beta}=h(\theta).
$$

在 $[0,\beta]$ 上用正弦正交性（$\int_0^\beta\sin\frac{n\pi\theta}{\beta}\sin\frac{m\pi\theta}{\beta}d\theta=\frac{\beta}{2}\delta_{nm}$），两边乘 $\sin\frac{m\pi\theta}{\beta}$ 再积分：

$$
A_m\frac{m\pi}{\beta}a^{\,m\pi/\beta-1}\cdot\frac{\beta}{2}=\int_0^\beta h(\theta)\sin\frac{m\pi\theta}{\beta}\,d\theta ,
$$

$$
\boxed{\ A_n=\frac{2}{n\pi}a^{\,1-n\pi/\beta}\int_0^\beta h(\theta)\sin\frac{n\pi\theta}{\beta}\,d\theta\ }
$$

**几何直觉（值得记）。** $\beta=\pi$ 时指数是 $n$，得 $r^n$（半平面）；$\beta=\pi/2$ 时是 $2n$，得 $r^{2n}$（四分之一平面）；$\beta=2\pi$ 时是 $n/2$——**指数不是整数**，$r=0$ 处 $u_r$ 会发散，所以整圆不能直接套这个解，必须用 $\mu=n$ 的整数形式。这也是「楔形域公式和整圆公式长得像但不能互换」的根本原因。

**（二）环形域（Annulus，Page 116–117）。** 区域 $a<r<b$（$0<a$），边界

$$
u(a,\theta)=g(\theta),\qquad u(b,\theta)=h(\theta),\qquad \Delta u=0 .
$$

- $k=0$：$\Theta=A\theta+B$，$2\pi$ 周期 $\Rightarrow A=0$，$\Theta=B$；径向 $r^2R''+rR'=0\Rightarrow R=C+D\ln r$。
- $k=\mu^2>0$：周期 $\Rightarrow\mu=n\in\mathbb N$；$R=Cr^n+Dr^{-n}$，**两支都留**（不含原点）。

通解（用四组系数写，匹配边界时最不容易混）：

$$
u(r,\theta)=\tfrac12(C_0+D_0\ln r)+\sum_{n=1}^{\infty}\Big[(C_nr^n+D_nr^{-n})\cos n\theta+(E_nr^n+F_nr^{-n})\sin n\theta\Big].
$$

匹配两圈边界：对每圈数据做 Fourier 展开，比较同阶系数。对每个 $n$ 得到一个 $2\times2$ 方程组：

$$
C_na^n+D_na^{-n}=\alpha_n^{(a)},\qquad C_nb^n+D_nb^{-n}=\alpha_n^{(b)},
$$

其中 $\alpha_n^{(a)}$、$\alpha_n^{(b)}$ 分别是 $g$、$h$ 的第 $n$ 个余弦系数。$n=0$ 时换成 $C_0+D_0\ln a=\dots$、$C_0+D_0\ln b=\dots$。解出 $(C_n,D_n)$，$\sin$ 那一组 $(E_n,F_n)$ 同理。

**（三）圆外域（Page 117）。** $r>a$，$u(a,\theta)=h(\theta)$，$r\to\infty$ 有界。有界性杀掉 $r^n$：

$$
u(r,\theta)=\tfrac12C_0+\sum_{n=1}^{\infty}r^{-n}(A_n\cos n\theta+B_n\sin n\theta).
$$

写成积分形式就是 Poisson 公式：

$$
u(r,\theta)=\frac{r^2-a^2}{2\pi}\int_0^{2\pi}\frac{h(\varphi)}{a^2-2ar\cos(\theta-\varphi)+r^2}\,d\varphi,\qquad r>a .
$$

**（四）圆内域（Page 117）。** $r<a$，$u(a,\theta)=h(\theta)$。含原点，杀掉 $r^{-n}$ 与 $\ln r$：

$$
u(r,\theta)=\tfrac12C_0+\sum_{n=1}^{\infty}r^n(A_n\cos n\theta+B_n\sin n\theta),
$$

$$
u(r,\theta)=\frac{a^2-r^2}{2\pi}\int_0^{2\pi}\frac{h(\varphi)}{a^2-2ar\cos(\theta-\varphi)+r^2}\,d\varphi,\qquad r<a .
$$

> **讲义情况说明**：Page 117 的 9.4 节只写了题目，然后一句 “The solution left as an exercise”，**没有给出圆内 Poisson 公式**。上面这个式子是标准结果补的，**讲义未证明**。若作业以老师板书为准，请对照。

**两式只差分子。** 圆内用 $a^2-r^2$，圆外用 $r^2-a^2$（都保证非负，因为核是个「权重」，不能变号）。分母

$$
a^2-2ar\cos(\theta-\varphi)+r^2
$$

是点 $(r,\theta)$ 到边界点 $(a,\varphi)$ 距离的平方——就是余弦定理。角度用 $\theta-\varphi$，不是 $\theta+\varphi$；写成加号，整个核就错了。

### 9.4 例题完整解法

#### 例题 9.1（Page 110）环形域里的 Poisson 方程：$\Delta u=1$，边界为零

**原题。** 在环形域 $a<r<b$ 上解 $u_{xx}+u_{yy}=1$，边界条件 $u(a)=0=u(b)$，且 $u$ 只依赖 $r$。

**Step 1：方程退化成一维。** $\partial_\theta=0$，极坐标方程只剩

$$
u_{rr}+\frac1r u_r=1 .
$$

**Step 2：两次积分。**

$$
(ru_r)_r=r\ \Rightarrow\ ru_r=\frac{r^2}{2}+c_1\ \Rightarrow\ u_r=\frac r2+\frac{c_1}{r},
$$

$$
u=\frac{r^2}{4}+c_1\ln r+c_2 .
$$

**Step 3：代入两个边界。**

$$
\frac{a^2}{4}+c_1\ln a+c_2=0,\qquad \frac{b^2}{4}+c_1\ln b+c_2=0 .
$$

相减消去 $c_2$：

$$
\frac{b^2-a^2}{4}+c_1\ln\frac{b}{a}=0
\ \Longrightarrow\
c_1=\frac{a^2-b^2}{4\ln\dfrac ba}=\frac{b^2-a^2}{4(\ln a-\ln b)} .
$$

回代第一个式子：

$$
c_2=-\frac{a^2}{4}-c_1\ln a=\frac{a^2\ln b-b^2\ln a}{4(\ln a-\ln b)} .
$$

**答案。**

$$
u(r)=\frac{r^2}{4}+c_1\ln r+c_2,\qquad
c_1=\frac{b^2-a^2}{4(\ln a-\ln b)},\quad
c_2=\frac{a^2\ln b-b^2\ln a}{4(\ln a-\ln b)} .
$$

**核对（取 $a=1$、$b=2$）。** $\ln a=0$、$\ln b=\ln2\approx0.6931$。

$$
c_1=\frac{4-1}{4(0-0.6931)}=\frac{3}{-2.7726}\approx-1.0820,\qquad
c_2=\frac{1\cdot\ln2-4\cdot0}{4(0-\ln2)}=\frac{\ln2}{-4\ln2}=-\frac14 .
$$

$u(1)=\frac14+0-\frac14=0$ ✓；$u(2)=1+c_1\ln2-\frac14=1+(-1.0820)(0.6931)-0.25=1-0.7500-0.25=0$ ✓（因为 $c_1\ln2=-\frac{3}{4\ln2}\ln2=-\frac34$）。

#### 例题 9.2（Page 114）半圆盘

**原题。** 在 $\{r<1,\ 0<\theta<\pi\}$ 内求调和函数，直径上 $u=0$（$\theta=0,\pi$），圆弧上

$$
u(1,\theta)=\pi\sin\theta-\sin2\theta .
$$

**Step 1：分离 + 角向。** 得 $\Theta''+\lambda\Theta=0$、$r^2R''+rR'-\lambda R=0$，取 $\lambda=\mu^2>0$：

$$
\Theta=A\cos\mu\theta+B\sin\mu\theta,\quad
\Theta(0)=0\Rightarrow A=0,\quad
\Theta(\pi)=B\sin\mu\pi=0\Rightarrow\mu=n .
$$

**Step 2：径向。** $\alpha^2=n^2\Rightarrow\alpha=\pm n$；$r^{-n}$ 在 $r=0$ 发散，舍去，$R=r^n$。

$$
u(r,\theta)=\sum_{n=1}^{\infty}A_nr^n\sin n\theta .
$$

**Step 3：匹配圆弧。** $r=1$：

$$
\sum_{n=1}^{\infty}A_n\sin n\theta=\pi\sin\theta-\sin2\theta .
$$

这是现成的正弦级数，逐项比较：$A_1=\pi$、$A_2=-1$、$n>2$ 时 $A_n=0$。

**答案。**

$$
\boxed{\,u(r,\theta)=\pi r\sin\theta-r^2\sin2\theta\,}
$$

**核对。** 用回直角坐标：$r\sin\theta=y$，$r^2\sin2\theta=2r^2\sin\theta\cos\theta=2xy$。两者都调和（$y_{xx}=y_{yy}=0$；$(2xy)_{xx}=(2xy)_{yy}=0$）✓。$\theta=0$、$\theta=\pi$ 上 $\sin\theta=0$、$\sin2\theta=0$，直径边界为零 ✓。$r=1$ 时回到 $\pi\sin\theta-\sin2\theta$ ✓。

#### 例题 9.3（Page 117–118）正方形：边值是 $\cos^2y$

**原题。** $D=\{0<x<\pi,\ 0<y<\pi\}$。$u_y=0$ 在 $y=0$、$y=\pi$；$u=0$ 在 $x=0$；$u=\cos^2y=\frac12(1+\cos2y)$ 在 $x=\pi$。

**Step 1：分离。** $\dfrac{X''}{X}+\dfrac{Y''}{Y}=0$，令 $\dfrac{Y''}{Y}=-\lambda$。

**Step 2：$Y$ 的特征值问题。** $Y''=-\lambda Y$，$Y'(0)=Y'(\pi)=0$——Neumann，由 8.2 节表格：$\lambda_n=n^2$，$Y_n=\cos ny$，$n=0,1,2,\dots$（$n=0$ 时 $Y_0=1$）。

**Step 3：$X$ 的方程。** $X''=n^2X$，$X(0)=0$：

- $n\ge1$：$X_n=\sinh nx$（另一支 $\cosh$ 被 $X(0)=0$ 杀掉）；
- $n=0$：$X''=0\Rightarrow X=A_0x+B_0$，$X(0)=0\Rightarrow B_0=0$，$X_0=x$。

**这里 $n=0$ 必须单独处理**：常数特征值对应的是**线性解** $x$，不是 $\sinh$（$\sinh0=0$ 会把整项杀掉）。

**Step 4：叠加。**

$$
u(x,y)=A_0x+\sum_{n=1}^{\infty}A_n\sinh nx\cos ny .
$$

**Step 5：匹配 $x=\pi$ 的边值。**

$$
\tfrac12(1+\cos2y)=A_0\pi+\sum_{n=1}^{\infty}A_n\sinh n\pi\cos ny .
$$

左边已经是 $\cos ny$ 的现成展开（只有 $n=0$ 和 $n=2$ 两项），逐项比较：

$$
A_0\pi=\tfrac12\Rightarrow A_0=\frac{1}{2\pi},\qquad
A_2\sinh2\pi=\tfrac12\Rightarrow A_2=\frac{1}{2\sinh2\pi},
$$

其余 $A_n=0$。

**答案。**

$$
\boxed{\,u(x,y)=\frac{x}{2\pi}+\frac{\sinh2x\cos2y}{2\sinh2\pi}\,}
$$

**核对。** $x=\pi$：$u=\frac12+\frac12\cos2y=\cos^2y$ ✓（因为 $\cos^2y=\frac{1+\cos2y}{2}$）。$x=0$：两项都为零 ✓。$y=0,\pi$：$\partial_y\big(\sinh2x\cos2y\big)=-2\sinh2x\sin2y$，在 $y=0,\pi$ 处 $\sin2y=0$ ✓。方程：$\frac{\partial^2}{\partial x^2}\sinh2x=4\sinh2x$，$\frac{\partial^2}{\partial y^2}\cos2y=-4\cos2y$，相加为零 ✓。

#### 例题 9.4（Page 119–120）圆外问题：$u=1+3\sin\theta$

**原题。** $u_{xx}+u_{yy}=0$ 在 $r>a$，$u(a,\theta)=1+3\sin\theta$，$r\to\infty$ 有界。

**Step 1：选解。** 圆外只有 $r^{-n}$ 一支（有界性杀掉 $r^n$），也没有 $\ln r$ 那一项的增长：

$$
u(r,\theta)=\tfrac12C_0+\sum_{n=1}^{\infty}r^{-n}(A_n\cos n\theta+B_n\sin n\theta).
$$

**Step 2：匹配 $r=a$。**

$$
1+3\sin\theta=\tfrac12C_0+\sum_{n=1}^{\infty}a^{-n}(A_n\cos n\theta+B_n\sin n\theta).
$$

逐项比较：常数项 $\frac12C_0=1\Rightarrow C_0=2$；$n=1$ 的正弦项 $a^{-1}B_1=3\Rightarrow B_1=3a$；其余 $A_n=0$、$B_n=0$（$n\neq1$）。

**答案。**

$$
\boxed{\,u(r,\theta)=1+\frac{3a}{r}\sin\theta=1+\frac{3ay}{x^2+y^2}\,}
$$

**核对。** $r=a$ 时回到 $1+3\sin\theta$ ✓。$\dfrac{y}{x^2+y^2}$ 在 $\mathbb R^2\setminus\{0\}$ 上调和——它就是二维「偶极子势」，原点是奇点，而这里区域是 $r>a$，奇点在区域外，所以合法 ✓。$r\to\infty$ 时第二项趋零，$u\to1$，有界 ✓。

**如果忘了有界性条件会怎样。** 通解里会多出 $\sum r^n(\cdots)$，$r\to\infty$ 时爆炸，边界数据定不住它们（只给了 $r=a$ 一圈），解就不唯一。这正是「无穷远条件」在无界域里的作用——它相当于第 8 章里 $t$ 方向的「另一组条件」。

#### 例题 9.5（Page 120）四分之一圆盘，Neumann 边值

**原题。** $x^2+y^2<a^2$，$x>0$、$y>0$；$u=0$ 在 $x=0$ 与 $y=0$；$\partial u/\partial r=1$ 在 $r=a$。写成无穷级数并写出前两个非零项。

**Step 1：识别区域。** 这是楔形域，$\beta=\pi/2$，$\mu=\dfrac{n\pi}{\beta}=2n$。含原点，舍 $r^{-2n}$：

$$
u(r,\theta)=\sum_{n=1}^{\infty}A_nr^{2n}\sin2n\theta .
$$

**Step 2：用 9.3 的系数公式（$\beta=\pi/2$、$h(\theta)=1$）。**

$$
A_n=\frac{2}{n\pi}a^{1-2n}\int_0^{\pi/2}\sin2n\theta\,d\theta
=\frac{2a^{1-2n}}{n\pi}\cdot\frac{1-\cos n\pi}{2n}
=\frac{a^{1-2n}\big(1-(-1)^n\big)}{n^2\pi}.
$$

**Step 3：分类。** $n$ 偶时 $1-(-1)^n=0$，$A_n=0$；$n$ 奇时 $1-(-1)^n=2$，

$$
A_n=\frac{2a^{1-2n}}{n^2\pi},\qquad n=1,3,5,\dots
$$

**答案。**

$$
u(r,\theta)=\sum_{n\ \text{odd}}\frac{2a^{1-2n}}{n^2\pi}r^{2n}\sin2n\theta
=\frac{2r^2}{\pi a}\sin2\theta+\frac{2r^6}{9\pi a^5}\sin6\theta+\cdots
$$

**核对（这一步值得亲手做一遍）。** $u_r=\sum A_n\cdot2n\,a^{2n-1}\sin2n\theta$，在 $r=a$ 处

$$
u_r(a,\theta)=\sum_{n\ \text{odd}}\frac{2a^{1-2n}}{n^2\pi}\cdot2n\,a^{2n-1}\sin2n\theta=\sum_{n\ \text{odd}}\frac{4}{n\pi}\sin2n\theta .
$$

而 $1$ 在 $[0,\pi/2]$ 上按 $\sin2n\theta$ 展开的系数是 $\dfrac{2}{\pi/2}\int_0^{\pi/2}\sin2n\theta\,d\theta=\dfrac{4}{\pi}\cdot\dfrac{1-\cos n\pi}{2n}=\dfrac{4}{n\pi}(n\ \text{odd})$，正好是 $\sum_{n\ \text{odd}}\frac{4}{n\pi}\sin2n\theta=1$ ✓。前两个非零项的系数 $2/(\pi a)$ 与 $2/(9\pi a^5)$ 也对得上。

### 9.5 本章自检与常见错误

**自检清单。**

1. 区域含不含原点？含就扔 $r^{-\mu}$ 和 $\ln r$；不含（环、外）就两支都留。
2. 角向是整圆还是楔形？整圆要 $2\pi$ 周期（$\mu=n$ 整数），楔形要两端为零（$\mu=n\pi/\beta$）。
3. $k=0$ 那一支处理了吗？环形域里 $C_0+D_0\ln r$ 不能丢。
4. 边界是 Dirichlet 还是 Neumann？Neumann 要给的是 $u_r$，系数公式里会多一个 $\frac{n\pi}{\beta}$ 的因子。
5. Poisson 核的分子是 $a^2-r^2$ 还是 $r^2-a^2$？角度是 $\theta-\varphi$ 还是 $\theta+\varphi$？
6. 极坐标 Laplacian 三项都写全了吗（$\frac1ru_r$ 最容易漏）？
7. 解出来的每一项代回 $\Delta u=0$ 抽查了吗（$x$、$y$、$xy$、$\ln r$ 都是好用的试验函数）？
8. 无界域加了「$r\to\infty$ 有界」吗？不缺这一条，解就不唯一。

**高频错误。**

- **把极坐标算子记成 $u_{rr}+\frac{1}{r^2}u_{\theta\theta}$。** 漏掉 $\frac1ru_r$。用例题 9.2 的 $y=r\sin\theta$ 一验就知道错。
- **对 $\partial r/\partial x$ 取倒数。** 必须走逆矩阵；$\theta$ 的导数天然带 $1/r$。
- **$k=0$ 时以为径向是常数。** Euler 方程重根，第二个解是 $\ln r$；环形域里 $D_0\ln r$ 不能丢。
- **整圆套楔形公式。** $\beta=2\pi$ 给出 $r^{n/2}$，在原点导数发散；整圆必须用 $\mu=n$。
- **环形域只匹配一圈边界。** 两个未知系数必须两个方程，只写 $r=a$ 那一圈是解不出来的。
- **Poisson 核写成 $a^2+2ar\cos(\theta-\varphi)+r^2$。** 余弦定理中间是减号；写成加号，核就不是距离平方了。

---

## 10. 全套方法对照表（拿到一道题先看什么、选哪条路）

这一节是整份笔记的「索引」。拿到题不要先想公式，先问三个问题，答案会把方法直接筛出来。

**第一问：方程里有 $t$ 吗？**

没有 $t$ ⇒ 椭圆型（Laplace / Poisson），边值问题，区域形状决定坐标系。
有 $t$ ⇒ 看最高阶导数：一阶走特征线，二阶看是波动还是扩散。

**第二问：区域是什么形状？**

- 矩形 / 半无限带 / 直角区域 → 直角坐标分离变量；
- 圆盘、半圆盘、四分之一圆盘、环形、圆外 → 极坐标分离变量；
- 整直线 → 热核卷积（扩散）或 d'Alembert（波动，本块未涉及）；
- 半无限 $x>0$ + 阶跃/分段边界 → Laplace 变换。

**第三问：边界与数据是什么类型？**

齐次 Dirichlet / Neumann / 混合 / 周期 → 分离变量 + Fourier；
非齐次边界 → 先抬升再分离，或 Laplace 变换；
非齐次右端 → 特解 + 齐次解；
纯 Neumann 矩形 → 直接猜二次多项式（Page 118 的 hint）。

**方程类型总表。**

| 方程 | 类型 | 带什么条件 | 首选方法 | 章节 / 页号 |
| --- | --- | --- | --- | --- |
| $u_t+cu_x=0$ | 一阶线性（输运） | 初值 | 特征线 / 坐标法 | 第 1 章，Page 5–11 |
| $au_x+bu_y+cu=0$ | 一阶线性 | 初值 | 坐标法 + 积分因子 | 第 1 章，Page 7 |
| $u_{tt}=c^2u_{xx}$ | 二阶双曲（波动） | 初值 + 边界 | 有界：分离变量；整直线：d'Alembert（本块未讲） | 第 8 章，Page 95–100 |
| $u_t=ku_{xx}$ | 二阶抛物（扩散） | 初值 + 边界 | 有界：分离变量；整直线：热核卷积 | 第 8 章，Page 98–104；第 4 章，Page 50–55 |
| $\Delta u=0$ | 二阶椭圆 | 只边界 | 形状决定坐标系 | 第 9 章，Page 105–120 |
| $\Delta u=f$ | 二阶椭圆非齐次 | 只边界 | 径向问题直接积两次；一般情形拆特解 | 第 9 章，Page 110 |

**按区域选方法。**

| 区域 / 数据的形式 | 走哪条路 | 依据 |
| --- | --- | --- |
| 有界区间 + 齐次边界 | 分离变量 + Fourier 级数 | 第 8 章 |
| 有界区间 + 半无限（$y\to\infty$ 有界） | 分离变量，用 $e^{-ny}$ 杀掉增长支 | Page 110–111 混合边界例题 |
| 整直线 $-\infty<x<\infty$ | 热核卷积 $u=\int S(x-y,t)\varphi(y)dy$ | Page 50–55 |
| 半无限 $x>0$ + 阶跃/截断边界 | Laplace 变换（对 $t$ 变换，解 $x$ 的 ODE） | 第 3 章，Page 35–46 |
| 直角矩形 + 一半 Dirichlet 一半 Neumann | 分离变量，特征值跟着边界走 | 例题 9.3 |
| 纯 Neumann 矩形 | 猜 $u=Ax^2+Bxy+Cy^2+Dx+Ey+F$ | Page 118 |
| 圆盘 / 半圆盘 / 四分之一圆盘 | 极坐标分离，扔 $r^{-\mu}$、$\ln r$ | 9.3 节 |
| 环形域 | 极坐标分离，径向两支都留，两圈匹配 | 9.3 节 |
| 圆外 | 极坐标，只用 $r^{-n}$，加 $r\to\infty$ 有界 | 例题 9.4 |
| 楔形域 + Neumann 边值 | 极坐标，$\mu=n\pi/\beta$ | 9.3 节 |

**边界条件对特征值的影响（这张表决定你会不会少一项）。**

| 边界 | 特征值起点 | 有没有零特征值 | 求和从哪开始 |
| --- | --- | --- | --- |
| 两端 Dirichlet | $n=1$ | 没有 | $n=1$ |
| 两端 Neumann | $n=0$ | 有，$X_0=1$ | $n=0$ |
| 一端 Dirichlet 一端 Neumann | $n=0$（半整数） | 没有 | $n=0$ |
| 周期 | $n=0$ | 有，$X_0=1$ | $n=0$ |

**最后一条判断：这道题适定吗？** 第 7 章的三条标准（存在、唯一、稳定）要随时能背。有界域 + 合理边界数据 + 光滑初值，一般适定；但纯 Neumann 问题解差一个常数（Page 118 的矩形例题），扩散方程倒着算时间（$t<0$）不适定（Page 84–85 的例 7.2），这些都要能当场说出理由。

---

## 11. 关键公式速查表

**一阶方程（第 1 章）。**

| 内容 | 公式 |
| --- | --- |
| 输运方程 | $u_t+cu_x=0$，$c$ 为传播速度 |
| 特征线 | $x-ct=\text{const}$ |
| 通解 | $u=f(x-ct)$，$f$ 任意可微 |
| 坐标法 | $\alpha=ax+by$，$\beta=bx-ay$，$(a^2+b^2)u_\alpha=0$ |
| 含一阶项 | $au_x+bu_y+cu=0\Rightarrow u=f(bx-ay)e^{-c(ax+by)/(a^2+b^2)}$ |

**扩散方程的不变性（Page 48–49）。** 平移 $u(x-y,t)$；求导 $u_x,u_t,u_{xx}$；叠加 $\alpha u+\beta v$；积分 $\int S g$；尺度伸缩 $u(\sqrt a\,x,at)$（空间开根、时间不开根，这是 $x/\sqrt t$ 自相似变量的来源）。

**热核（Page 50–55）。**

$$
S(x,t)=\frac{1}{\sqrt{4\pi kt}}e^{-x^2/(4kt)},\qquad
u(x,t)=\int_{-\infty}^{\infty}S(x-y,t)\varphi(y)\,dy .
$$

**分离变量的四族特征值。**

| 边界 | $\lambda_n$ | $X_n$ |
| --- | --- | --- |
| $X(0)=X(l)=0$ | $(n\pi/l)^2$ | $\sin(n\pi x/l)$ |
| $X'(0)=X'(l)=0$ | $(n\pi/l)^2$ | $\cos(n\pi x/l)$，另 $\lambda_0=0,X_0=1$ |
| $X(0)=X'(l)=0$ | $((n+\frac12)\pi/l)^2$ | $\sin((n+\frac12)\pi x/l)$ |
| 周期 | $(n\pi/l)^2$ | $\cos$、$\sin$，另 $\lambda_0=0,X_0=1$ |

**波动方程（Dirichlet）的完整解。**

$$
u=\sum_{n=1}^{\infty}\left[C_n\cos\frac{n\pi ct}{l}+D_n\sin\frac{n\pi ct}{l}\right]\sin\frac{n\pi x}{l},
$$

$$
C_n=\frac2l\int_0^l\varphi\sin\frac{n\pi x}{l}dx,\qquad
D_n=\frac{2}{cn\pi}\int_0^l\psi\sin\frac{n\pi x}{l}dx .
$$

**扩散方程（Dirichlet）的完整解。**

$$
u=\sum_{n=1}^{\infty}A_n\sin\frac{n\pi x}{l}\,e^{-k(n\pi/l)^2t},\qquad
A_n=\frac2l\int_0^lf(x)\sin\frac{n\pi x}{l}dx .
$$

**极坐标 Laplacian。**

$$
\Delta_2=\frac{\partial^2}{\partial r^2}+\frac1r\frac{\partial}{\partial r}+\frac1{r^2}\frac{\partial^2}{\partial\theta^2}
=\frac1r\frac{\partial}{\partial r}\left(r\frac{\partial}{\partial r}\right)+\frac1{r^2}\frac{\partial^2}{\partial\theta^2}.
$$

**极坐标分离后的两个 ODE。**

$$
\Theta''+k\Theta=0,\qquad r^2R''+rR'-kR=0\quad(R=r^\alpha,\ \alpha^2=k).
$$

**楔形域（Neumann 边值）。**

$$
u=\sum A_nr^{n\pi/\beta}\sin\frac{n\pi\theta}{\beta},\qquad
A_n=\frac{2}{n\pi}a^{1-n\pi/\beta}\int_0^\beta h(\theta)\sin\frac{n\pi\theta}{\beta}d\theta .
$$

**圆外 / 圆内 Poisson 公式。**

$$
u=\frac{r^2-a^2}{2\pi}\int_0^{2\pi}\frac{h(\varphi)}{a^2-2ar\cos(\theta-\varphi)+r^2}d\varphi\quad(r>a),
$$

$$
u=\frac{a^2-r^2}{2\pi}\int_0^{2\pi}\frac{h(\varphi)}{a^2-2ar\cos(\theta-\varphi)+r^2}d\varphi\quad(r<a).
$$

**极值原理与稳定性（第 7 章）。**

| 内容 | 结论 |
| --- | --- |
| 弱极值原理 | 扩散方程在矩形上的最大值在 $t=0$ 或 $x=0,l$ 上取到 |
| 强极值原理 | 内部取不到最大/最小值（除非常数） |
| 唯一性 | 差值函数齐次 + 零边界 ⇒ 恒零 |
| 稳定性 | $\max_x\lvert u_1-u_2\rvert\le\max_x\lvert\varphi_1-\varphi_2\rvert$ |

**Laplace 变换（第 3 章）。**

| 内容 | 公式 |
| --- | --- |
| 时间导数 | $\mathcal L\{u_t\}=sU-u(x,0)$，$\mathcal L\{u_{tt}\}=s^2U-su(x,0)-u_t(x,0)$ |
| 空间导数 | $\mathcal L\{u_x\}=U_x$（对 $t$ 变换、对 $x$ 求导可交换） |
| 位移定理 | $\mathcal L^{-1}\{e^{-as}F(s)\}=f(t-a)H(t-a)$ |

---

## 12. 常见错误清单（按章：错误做法 → 正确做法 → 为什么错）

| 章 | 错误做法 | 正确做法 | 为什么错 |
| --- | --- | --- | --- |
| 第 1 章 | 把 $2u_t-u_x=0$ 的方向直接读成 $(1,\tfrac12)$ | 化标准形 $u_t-\frac12u_x=0$，方向向量 $(1,-\frac12)$，特征线 $t+2x=\text{const}$ | 标准形里 $x$ 的系数是 $-\frac12$，信息朝 $x$ 的负方向走，符号不能丢 |
| 第 1 章 | 判断线性时只看「能不能解出来」 | 看结构：每项都是「自变量系数 × $u$ 或其偏导的一次方」 | $u_x+uu_y$ 里系数含 $u$，乘开会出 $u^2$，不满足 $L(au+bv)=aLu+bLv$ |
| 第 1 章 | 用初值定 $f$ 时不管初值线覆盖范围 | 只在「特征线能追到初值线」的区域断言唯一 | Page 6 习题 5 的初值只定义 $f(s)$ 在 $s\le0$，所以唯一性只在 $x^2\le y^2$ 成立 |
| 第 1 章 | 一阶线性非齐次直接积分 $u_\alpha=\cdots$ | 先化标准形用积分因子，保留 $e^{-\alpha/2}$ 因子 | $u_\alpha+\frac12u=\frac12e^\alpha$ 的齐次解会被丢掉 |
| 第 3 章 | 认为 $\mathcal L\{u_x\}=U_x$ 和 $\mathcal L\{u_t\}=U_t$ 是一回事 | 前者可以（对 $t$ 变换、对 $x$ 求导可交换），后者绝对不行 | $U$ 里已经没有 $t$，时间导数必须用 $sU-u(x,0)$ |
| 第 3 章 | 反变换时把 $e^{-(s+1)x}$ 整个丢进位移定理 | 先拆成 $e^{-x}\cdot e^{-sx}$，$e^{-x}$ 留作系数，$e^{-sx}$ 走位移 | 位移定理只认「纯 $e^{-as}$」；把 $\beta x$ 的衰减和 $x/c$ 的延迟混在一起是最常见的错 |
| 第 3 章 | 把积分因子 $x^s$ 抄成 $x\cdot s$ | $e^{s\ln x}=x^s$，是幂函数 | 上标被压平后像乘积，抄错整题都废 |
| 第 4 章 | 尺度伸缩写成 $u(ax,at)$ | 正确形式是 $u(\sqrt a\,x,at)$ | 热方程一阶时间、二阶空间，量纲逼着空间开根；这就是 $p=x/\sqrt{4kt}$ 的由来 |
| 第 4 章 | 热核分母写成 $\sqrt{4\pi t}$ | $\sqrt{4\pi kt}$，指数里是 $4kt$ | 扩散率 $k$ 不能漏，量纲上也不对 |
| 第 7 章 | 以为极值原理对所有 PDE 都成立 | 只对扩散型 $u_t=ku_{xx}$（$k>0$ 常数）成立 | 波动方程「锤击」反例、变系数 $u_t=xu_{xx}$ 都失效 |
| 第 7 章 | 弱版、强版混用 | 弱版只说「可在边界取到」，强版说「内部取不到」（除非常数） | 教材例 7.4a 要严格不等式 $0<u<1$，必须用强版 |
| 第 7 章 | 稳定性写成逐点 $\lvert u_1-u_2\rvert\le\lvert\varphi_1-\varphi_2\rvert$ | 结论是 max 范数：$\max\lvert u_1-u_2\rvert\le\max\lvert\varphi_1-\varphi_2\rvert$ | 初值扰动可以在某点很大、别处很小，逐点比较不成立 |
| 第 8 章 | 只讨论 $k<0$（即 $\lambda>0$），跳过 $k=0$、$k>0$ | 三种情形都过一遍，逐一排除或保留 | Neumann、周期边界下 $k=0$ 给非平凡解；跳过分情形就漏项 |
| 第 8 章 | 求 $D_n$ 时漏掉 $\frac{1}{cn\pi}$ | $D_n=\frac{2}{cn\pi}\int\psi\sin$，因为 $u_t$ 会带出 $\frac{n\pi c}{l}$ | 那个因子必须除回去；扩散方程没有这一项 |
| 第 8 章 | Neumann 边界下特征值从 $n=1$ 开始写 | 从 $n=0$ 开始，$\lambda_0=0$、$X_0=1$ | 漏掉常数模态，答案少一项线性项 $(a_0+b_0t)/2$ |
| 第 8 章 | 混合边界写成 $\lambda_n=(n\pi/l)^2$ | $\lambda_n=((n+\frac12)\pi/l)^2$ | $\cos\beta l=0$ 的解是半整数，不是整数 |
| 第 8 章 | 非齐次方程直接叠加 | 先求特解，或先抬升边界，再对差用叠加 | 叠加原理要求方程齐次、边界齐次 |
| 第 9 章 | 极坐标 Laplacian 漏 $\frac1ru_r$ | 写成 $\frac1r\partial_r(r\partial_r)+\frac1{r^2}\partial_{\theta\theta}$ | 对 $u=x=r\cos\theta$ 一验立刻露馅 |
| 第 9 章 | 求 $\partial r/\partial x$ 时对 $\partial x/\partial r$ 取倒数 | 走逆矩阵，$\partial r/\partial x=\cos\theta$，$\partial\theta/\partial x=-\sin\theta/r$ | 单独偏导不能取倒数，$\theta$ 的导数带 $1/r$ |
| 第 9 章 | $k=0$ 时径向解写常数 | $R=C+D\ln r$（Euler 方程重根） | 环形域里 $D_0\ln r$ 这一项真实存在，丢了边界匹配不上 |
| 第 9 章 | 含原点的区域保留 $r^{-\mu}$ | 圆盘、半圆盘、四分之一圆盘一律扔 $r^{-\mu}$ 与 $\ln r$ | $r=0$ 处发散，不是合法解 |
| 第 9 章 | 把整圆的 $\mu=n$ 套到楔形域 | 楔形域用 $\mu=n\pi/\beta$ | $\beta=2\pi$ 时给出 $r^{n/2}$，原点导数发散；整圆必须整数 |
| 第 9 章 | Poisson 核分子写反 | 圆内 $a^2-r^2$，圆外 $r^2-a^2$ | 分子要保证非负（核是权重），写反符号就错 |
| 第 9 章 | 分母写成 $a^2+2ar\cos(\theta-\varphi)+r^2$ | 减号，角度 $\theta-\varphi$ | 那是余弦定理，$(a,\varphi)$ 与 $(r,\theta)$ 的距离平方 |
| 第 9 章 | 纯 Neumann 问题硬求唯一解 | 承认差一个常数，用附加条件或相容性条件定 | Page 118 矩形例题里的 $F$ 任意；纯 Neumann 的相容性还要求边界导数积分为零 |

**最后一句实话。** 上面这些错误里，真正让人丢分的从来不是「不会某个公式」，而是「跳过了一整类情形」（比如只算 $k<0$）和「符号方向反了」（比如 Poisson 核、特征线方向）。做题时把 8.5、9.5 的自检清单当检查表用，比多刷十道题有效。

*笔记整理于 2026-11-26*
