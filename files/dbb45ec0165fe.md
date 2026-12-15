---
title: "七题型答卷操作卡"
aliases: [七题型模板, 考场操作卡, 题型识别卡]
year: 2026
type: notes
tags: [期末复习, 考试模板, 操作卡]
created: 2026-12-13
status: 已完成
---

# 七题型答卷操作卡

> **这份卡的用法**：不看原理，只看「认题 → 抄公式 → 填空 → 检查」。每道题你只需做四件事：
> ① 认出来是哪一型；② 把模板公式写上去（这一步就有分）；③ 按编号填空；④ 用扣分点自查一遍。
>
> 考试 2 小时、七道题。**认题 10 秒，写模板 2 分钟，剩下全是算数。**

---

## 0. 30 秒认题表（先扫一遍题目）

| 题目里出现这些词/符号 | 就是 | 翻到 |
|---|---|---|
| $\mathbf{r}(t)$、curve、tangent、normal、curvature、torsion | 题型 1 向量分析 | §1 |
| $\oint_C$、flux、circulation、closed curve + 区域 $R$ | 题型 2 格林定理 | §2 |
| $y''+P(x)y'+Q(x)y=f(x)$、Green's function、second-order ODE | 题型 3 格林函数 | §3 |
| periodic、Fourier series、$[-\pi,\pi]$ 或 $[0,L]$ 上给 $f(x)$、求 $a_n,b_n$ | 题型 4 傅里叶级数 | §4 |
| $u_t=\kappa u_{xx}$ 或 $u_{tt}=c^2u_{xx}$ **+ 边界条件 + 初值**（有限区间 $0<x<L$） | 题型 5 分离变量 | §5 |
| $u_{tt}=c^2u_{xx}$ **+ 初值**（**无限长**、没有边界条件） | 题型 6 D'Alembert | §6 |
| $u_t-\kappa u_{xx}=f(x,t)$（右边不是零） | 题型 7 Duhamel | §7 |

> **两个最容易混的**：题型 5 和 6 都是波动方程。区别：**给了边界条件（$x=0$、$x=L$）用分离变量；说"无限长"或没给边界用 D'Alembert。**

---

## 1. 题型 1：向量分析与曲线论

### ① 看到什么就是它

题目给一条参数曲线 $\mathbf{r}(t)=\big(x(t),y(t),z(t)\big)$，问 $T$、$N$、$B$、$\kappa$、$\tau$ 中的一个或几个，或问弧长、速度、加速度。

### ② 模板（直接抄这六行）

$$
\mathbf{v}=\mathbf{r}'(t),\qquad \mathbf{a}=\mathbf{r}''(t),\qquad v=\lvert\mathbf{r}'\rvert
$$

$$
\mathbf{T}=\frac{\mathbf{r}'}{\lvert\mathbf{r}'\rvert},\qquad
\kappa=\frac{\lvert\mathbf{r}'\times\mathbf{r}''\rvert}{\lvert\mathbf{r}'\rvert^{3}},\qquad
\mathbf{N}=\frac{\mathbf{T}'}{\lvert\mathbf{T}'\rvert}
$$

$$
\mathbf{B}=\mathbf{T}\times\mathbf{N},\qquad
\tau=\frac{(\mathbf{r}'\times\mathbf{r}'')\cdot\mathbf{r}'''}{\lvert\mathbf{r}'\times\mathbf{r}''\rvert^{2}}
$$

弧长：$\displaystyle s(t)=\int_0^t\lvert\mathbf{r}'(u)\rvert\,\mathrm{d}u$。

### ③ 填空步骤

1. 求 $\mathbf{r}'$、$\mathbf{r}''$（要 $\tau$ 再求 $\mathbf{r}'''$）——**每个分量单独求导**；
2. 求 $\lvert\mathbf{r}'\rvert=\sqrt{x'^2+y'^2+z'^2}$；
3. 求 $\mathbf{r}'\times\mathbf{r}''$（3×3 行列式，中间那项记得取负）；
4. 套 $\kappa$ 公式（分母是 $\lvert\mathbf{r}'\rvert^3$，不是平方）；
5. 要 $\tau$ 就再算 $\mathbf{r}'''$，做点积、除 $\lvert\mathbf{r}'\times\mathbf{r}''\rvert^2$。

### ④ 例题（3 道，完整演算）

#### 例题 1-1（易，约 3 分钟）

**题目**：设空间曲线 $\mathbf r(t)=(2\cos t,\;2\sin t,\;3t)$，$t\in\mathbb R$。求速度大小 $v(t)=\lvert\mathbf r'(t)\rvert$、单位切向量 $\mathbf T(t)$ 与曲率 $\kappa(t)$。

**解**：

1. 每个分量单独求导：$x'=-2\sin t$，$y'=2\cos t$，$z'=3$，故
   $$\mathbf r'(t)=(-2\sin t,\;2\cos t,\;3).$$
2. 速度大小：
   $$v=\lvert\mathbf r'\rvert=\sqrt{x'^2+y'^2+z'^2}=\sqrt{4\sin^2t+4\cos^2t+9}=\sqrt{4+9}=\sqrt{13}.$$
   它与 $t$ 无关，说明这是匀速参数化，速度恒为 $\sqrt{13}$。
3. 套模板第一式：
   $$\mathbf T=\frac{\mathbf r'}{\lvert\mathbf r'\rvert}=\frac{1}{\sqrt{13}}\bigl(-2\sin t,\;2\cos t,\;3\bigr).$$
4. 求二阶导：$x''=-2\cos t$，$y''=-2\sin t$，$z''=0$，故
   $$\mathbf r''(t)=(-2\cos t,\;-2\sin t,\;0).$$
5. 求 $\mathbf r'\times\mathbf r''$（3×3 行列式，中间项取负）：
   - $\mathbf i$ 分量：$y'z''-z'y''=(2\cos t)\cdot0-3\cdot(-2\sin t)=6\sin t$；
   - $\mathbf j$ 分量：$-(x'z''-z'x'')=-\bigl[(-2\sin t)\cdot0-3\cdot(-2\cos t)\bigr]=-6\cos t$；
   - $\mathbf k$ 分量：$x'y''-y'x''=(-2\sin t)(-2\sin t)-(2\cos t)(-2\cos t)=4\sin^2t+4\cos^2t=4$；
   $$\mathbf r'\times\mathbf r''=(6\sin t,\;-6\cos t,\;4).$$
6. 模长：
   $$\lvert\mathbf r'\times\mathbf r''\rvert=\sqrt{36\sin^2t+36\cos^2t+16}=\sqrt{36+16}=\sqrt{52}=2\sqrt{13}.$$
7. 套曲率公式（分母是 $\lvert\mathbf r'\rvert^3$，三次方，不是平方）：
   $$\kappa=\frac{\lvert\mathbf r'\times\mathbf r''\rvert}{\lvert\mathbf r'\rvert^3}=\frac{2\sqrt{13}}{(\sqrt{13})^3}=\frac{2\sqrt{13}}{13\sqrt{13}}=\frac{2}{13}.$$

**答案**：$v=\sqrt{13}$；$\displaystyle \mathbf T(t)=\frac{1}{\sqrt{13}}\bigl(-2\sin t,\;2\cos t,\;3\bigr)$；$\displaystyle \kappa=\frac{2}{13}$。

**检查**：① 单位性：$\lvert\mathbf T\rvert^2=\dfrac{4\sin^2t+4\cos^2t+9}{13}=\dfrac{13}{13}=1$ ✓；② 代 $t=0$ 检验：$\mathbf T(0)=\left(0,\dfrac{2}{\sqrt{13}},\dfrac{3}{\sqrt{13}}\right)$，模长 $\sqrt{4+9}/\sqrt{13}=1$ ✓；③ 交叉核对：圆柱螺旋线（半径 $\rho=2$、高度系数 $b=3$）的曲率应为 $\dfrac{\rho}{\rho^2+b^2}=\dfrac{2}{4+9}=\dfrac{2}{13}$，与第 7 步完全一致 ✓。

#### 例题 1-2（中，约 5 分钟）

**题目**：设曲线 $\mathbf r(t)=\left(t,\;t^2,\;\dfrac{2t^3}{3}\right)$，$t>0$。求 $\mathbf T$、$\mathbf N$、$\mathbf B$、$\kappa$、$\tau$。

**解**：

1. 一阶导：$\mathbf r'(t)=(1,\;2t,\;2t^2)$。
2. 模：$\lvert\mathbf r'\rvert=\sqrt{1+4t^2+4t^4}=\sqrt{(1+2t^2)^2}=1+2t^2$（完全平方，可开根）。
3. 切向量：$\displaystyle \mathbf T=\frac{1}{1+2t^2}(1,\;2t,\;2t^2)$。
4. 二阶导：$\mathbf r''(t)=(0,\;2,\;4t)$。
5. 叉积：$\mathbf i$ 分量 $2t\cdot4t-2t^2\cdot2=8t^2-4t^2=4t^2$；$\mathbf j$ 分量 $-(1\cdot4t-2t^2\cdot0)=-4t$；$\mathbf k$ 分量 $1\cdot2-2t\cdot0=2$，故
   $$\mathbf r'\times\mathbf r''=(4t^2,\;-4t,\;2).$$
6. 模：$\lvert\mathbf r'\times\mathbf r''\rvert=\sqrt{16t^4+16t^2+4}=2\sqrt{4t^4+4t^2+1}=2(1+2t^2)$。
7. 曲率：$\displaystyle \kappa=\frac{2(1+2t^2)}{(1+2t^2)^3}=\frac{2}{(1+2t^2)^2}$。
8. 求 $\mathbf T'$：令 $u=(1,2t,2t^2)$、$w=1+2t^2$，则 $u'=(0,2,4t)$、$w'=4t$，由商法则 $\mathbf T'=\dfrac{u'w-uw'}{w^2}$。其中 $u'w=(0,\;2+4t^2,\;4t+8t^3)$，$uw'=(4t,\;8t^2,\;8t^3)$，相减得 $(-4t,\;2-4t^2,\;4t)$，于是
   $$\mathbf T'=\frac{(-4t,\;2-4t^2,\;4t)}{(1+2t^2)^2}.$$
9. $\lvert\mathbf T'\rvert=\dfrac{\sqrt{16t^2+(2-4t^2)^2+16t^2}}{(1+2t^2)^2}=\dfrac{\sqrt{16t^4+16t^2+4}}{(1+2t^2)^2}=\dfrac{2(1+2t^2)}{(1+2t^2)^2}=\dfrac{2}{1+2t^2}$，故
   $$\mathbf N=\frac{\mathbf T'}{\lvert\mathbf T'\rvert}=\frac{(-2t,\;1-2t^2,\;2t)}{1+2t^2}.$$
10. 主法向量不必再叉一次：直接 $\displaystyle \mathbf B=\frac{\mathbf r'\times\mathbf r''}{\lvert\mathbf r'\times\mathbf r''\rvert}=\frac{(2t^2,\;-2t,\;1)}{1+2t^2}$。
11. 三阶导 $\mathbf r'''=(0,0,4)$，点积 $(\mathbf r'\times\mathbf r'')\cdot\mathbf r'''=4t^2\cdot0+(-4t)\cdot0+2\cdot4=8$。
12. 挠率：$\displaystyle \tau=\frac{8}{\lvert\mathbf r'\times\mathbf r''\rvert^2}=\frac{8}{4(1+2t^2)^2}=\frac{2}{(1+2t^2)^2}$。

**答案**：$\mathbf T=\dfrac{(1,2t,2t^2)}{1+2t^2}$，$\mathbf N=\dfrac{(-2t,1-2t^2,2t)}{1+2t^2}$，$\mathbf B=\dfrac{(2t^2,-2t,1)}{1+2t^2}$，$\kappa=\tau=\dfrac{2}{(1+2t^2)^2}$。

**检查**：① $\lvert\mathbf N\rvert^2=\dfrac{4t^2+(1-2t^2)^2+4t^2}{(1+2t^2)^2}=\dfrac{4t^4+4t^2+1}{(1+2t^2)^2}=1$ ✓；② $\mathbf T\cdot\mathbf N=\dfrac{-2t+2t(1-2t^2)+2t^2\cdot2t}{(1+2t^2)^2}=\dfrac{0}{(1+2t^2)^2}=0$ ✓；③ 代 $t=0$：$\mathbf T=(1,0,0)$、$\mathbf N=(0,1,0)$、$\mathbf B=(0,0,1)$，恰好是右手标准基 ✓；④ 交叉核对 Frenet 公式 $\lvert\mathbf T'\rvert=\kappa v$：右边 $\kappa v=\dfrac{2}{(1+2t^2)^2}\cdot(1+2t^2)=\dfrac{2}{1+2t^2}$，恰等于第 9 步的 $\lvert\mathbf T'\rvert$ ✓；此外 $\kappa\equiv\tau$，说明曲率与挠率同步变化，是一条一般螺旋线。

#### 例题 1-3（难，约 8 分钟）

**题目**：设曲线 $\mathbf r(t)=(e^t\cos t,\;e^t\sin t,\;e^t)$，$t\in\mathbb R$。求曲率 $\kappa$、挠率 $\tau$、副法向量 $\mathbf B$，并判断 $\kappa/\tau$ 是否为常数。

**解**：

1. 一阶导（乘积法则，逐分量）：
   $x'=e^t\cos t-e^t\sin t=e^t(\cos t-\sin t)$，
   $y'=e^t\sin t+e^t\cos t=e^t(\sin t+\cos t)$，
   $z'=e^t$，故 $\mathbf r'=e^t(\cos t-\sin t,\;\sin t+\cos t,\;1)$。
2. 模（交叉项 $2\cos t\sin t$ 一正一负抵消）：
   $$\lvert\mathbf r'\rvert=e^t\sqrt{(\cos t-\sin t)^2+(\sin t+\cos t)^2+1}=e^t\sqrt{2+1}=\sqrt3\,e^t.$$
3. $\mathbf T=\dfrac{1}{\sqrt3}(\cos t-\sin t,\;\sin t+\cos t,\;1)$（$e^t$ 约掉，只剩单位长度）。
4. 二阶导：
   $\dfrac{d}{dt}[e^t(\cos t-\sin t)]=e^t(\cos t-\sin t)+e^t(-\sin t-\cos t)=-2e^t\sin t$，
   $\dfrac{d}{dt}[e^t(\sin t+\cos t)]=e^t(\sin t+\cos t)+e^t(\cos t-\sin t)=2e^t\cos t$，
   故 $\mathbf r''=e^t(-2\sin t,\;2\cos t,\;1)$。
5. 叉积 $e^{2t}\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\ \cos t-\sin t&\sin t+\cos t&1\\ -2\sin t&2\cos t&1\end{vmatrix}$：
   $\mathbf i$：$(\sin t+\cos t)\cdot1-1\cdot2\cos t=\sin t-\cos t$；
   $\mathbf j$：$-[(\cos t-\sin t)\cdot1-1\cdot(-2\sin t)]=-(\sin t+\cos t)$；
   $\mathbf k$：$(\cos t-\sin t)(2\cos t)-(\sin t+\cos t)(-2\sin t)=2\cos^2t-2\sin t\cos t+2\sin^2t+2\sin t\cos t=2$；
   $$\mathbf r'\times\mathbf r''=e^{2t}(\sin t-\cos t,\;-\sin t-\cos t,\;2).$$
6. 模：$\lvert\mathbf r'\times\mathbf r''\rvert=e^{2t}\sqrt{(\sin t-\cos t)^2+(\sin t+\cos t)^2+4}=e^{2t}\sqrt{2+4}=\sqrt6\,e^{2t}$。
7. 曲率：$\displaystyle \kappa=\frac{\sqrt6\,e^{2t}}{(\sqrt3\,e^t)^3}=\frac{\sqrt6\,e^{2t}}{3\sqrt3\,e^{3t}}=\frac{\sqrt6}{3\sqrt3}\,e^{-t}=\frac{\sqrt2}{3}\,e^{-t}$。
8. 三阶导：
   $\dfrac{d}{dt}[-2e^t\sin t]=-2e^t\sin t-2e^t\cos t=-2e^t(\sin t+\cos t)$，
   $\dfrac{d}{dt}[2e^t\cos t]=2e^t\cos t-2e^t\sin t=2e^t(\cos t-\sin t)$，
   故 $\mathbf r'''=e^t(-2\sin t-2\cos t,\;2\cos t-2\sin t,\;1)$。
9. 点积逐项算：
   $(\sin t-\cos t)(-2\sin t-2\cos t)=-2(\sin^2t-\cos^2t)$；
   $(-\sin t-\cos t)(2\cos t-2\sin t)=2(\sin^2t-\cos^2t)$；
   $2\cdot1=2$。三项相加 $=2$，故 $(\mathbf r'\times\mathbf r'')\cdot\mathbf r'''=2e^{3t}$。
10. 挠率：$\displaystyle \tau=\frac{2e^{3t}}{(\sqrt6\,e^{2t})^2}=\frac{2e^{3t}}{6e^{4t}}=\frac{1}{3}e^{-t}$。
11. 副法向量：$\mathbf B=\dfrac{\mathbf r'\times\mathbf r''}{\lvert\mathbf r'\times\mathbf r''\rvert}=\dfrac{1}{\sqrt6}(\sin t-\cos t,\;-\sin t-\cos t,\;2)$。
12. 比值：$\kappa/\tau=\dfrac{\sqrt2/3}{1/3}=\sqrt2$，与 $t$ 无关。

**答案**：$\kappa=\dfrac{\sqrt2}{3}e^{-t}$，$\tau=\dfrac13 e^{-t}$，$\mathbf B=\dfrac{1}{\sqrt6}(\sin t-\cos t,\;-\sin t-\cos t,\;2)$，$\kappa/\tau=\sqrt2$（常数）。

**检查**：① 单位性：$\mathbf T\cdot\mathbf k=\dfrac{1}{\sqrt3}$ 为定值，说明切线与 $z$ 轴夹角恒定，曲线确是一般螺旋线 ✓；② 代 $t=0$ 回代第 5、6 步：$\mathbf r'(0)=(1,1,1)$、$\mathbf r''(0)=(0,2,1)$、$\mathbf r'\times\mathbf r''=(-1,-1,2)$，模 $\sqrt6$，与公式一致 ✓；③ $\lvert\mathbf B(0)\rvert=\sqrt{1+1+4}/\sqrt6=1$ ✓；④ 一般螺旋线的判别条件正是 $\kappa/\tau$ 为常数，与第 12 步吻合 ✓。

### 三维版（立体情形）

**模板**（三维三件套，三种情形各抄一块）：

（一）空间曲线（题型 1 的立体版）——所有量都是三维向量，套路与平面完全相同：

$$
\mathbf v=\mathbf r'=(x',y',z'),\qquad \lvert\mathbf r'\rvert=\sqrt{x'^2+y'^2+z'^2},\qquad \mathbf T=\frac{\mathbf r'}{\lvert\mathbf r'\rvert}
$$

$$
\kappa=\frac{\lvert\mathbf r'\times\mathbf r''\rvert}{\lvert\mathbf r'\rvert^3},\qquad
\mathbf B=\frac{\mathbf r'\times\mathbf r''}{\lvert\mathbf r'\times\mathbf r''\rvert},\qquad
\mathbf N=\mathbf B\times\mathbf T
$$

$$
\tau=\frac{(\mathbf r'\times\mathbf r'')\cdot\mathbf r'''}{\lvert\mathbf r'\times\mathbf r''\rvert^2},\qquad
s(t)=\int_0^t\lvert\mathbf r'(u)\rvert\,\mathrm{d}u
$$

技巧：$\mathbf B$ 直接用叉积归一化，比「先求 $\mathbf T'$ 再叉乘」少一步；$\mathbf N=\mathbf B\times\mathbf T$ 由右手系直接得到（$\mathbf T,\mathbf N,\mathbf B$ 是右手单位正交组）。三个平面：法平面 $(\mathbf R-\mathbf r)\cdot\mathbf T=0$、从切面 $(\mathbf R-\mathbf r)\cdot\mathbf N=0$、密切面 $(\mathbf R-\mathbf r)\cdot\mathbf B=0$。

（二）Stokes 定理（空间曲线积分 → 曲面积分）——题型 2 的立体版：

$$
\oint_C\mathbf F\cdot\mathrm{d}\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot\mathbf n\,\mathrm{d}S
$$

认题：给了**空间闭曲线** $C$，并且能找到一个「以 $C$ 为边界」的曲面 $S$（平盘、半球面、锥面）。取向：$\mathbf n$ 与 $C$ 必须**右手相容**（右手四指顺 $C$ 绕行，拇指指向 $\mathbf n$）。选面口诀：$C$ 落在平面上就取**平盘**（$\mathrm dS$ 只算投影，最省）；$\nabla\times\mathbf F$ 是常向量时，直接乘面积。

（三）Divergence 定理（闭曲面通量 → 三重积分）——题型 2 的立体版：

$$
\oiint_S\mathbf F\cdot\mathbf n\,\mathrm{d}S=\iiint_V\nabla\cdot\mathbf F\,\mathrm{d}V
$$

认题：$S$ 是**闭合曲面**（球面、立方体六个面、柱面加两个底），问的是 outward flux（外法向）。$\mathbf n$ 一律取**外法向**。曲面不闭合就先**补一块盖子**成闭合面，用 Divergence 算完再减掉补面的通量。体积元：球坐标 $\mathrm dV=r^2\sin\varphi\,\mathrm dr\,\mathrm d\varphi\,\mathrm d\theta$，柱坐标 $\mathrm dV=r\,\mathrm dr\,\mathrm d\theta\,\mathrm dz$。

#### 三维例题 1-4（约 8 分钟）

**题目**：设 $\mathbf F(x,y,z)=(y,\;z,\;x)$，$C$ 是圆周 $x^2+y^2=1$、$z=0$，从 $z$ 轴正方向看为逆时针。用 Stokes 定理求 $\displaystyle\oint_C\mathbf F\cdot\mathrm d\mathbf r$：先取平面圆盘 $S_1$，再取上半球面 $S_2:\;z=\sqrt{1-x^2-y^2}$，验证两次结果一致，最后用直接线积分核对。

**解**：

1. 算旋度（按分量公式）：
   $$\nabla\times\mathbf F=\left(\frac{\partial F_z}{\partial y}-\frac{\partial F_y}{\partial z},\;\frac{\partial F_x}{\partial z}-\frac{\partial F_z}{\partial x},\;\frac{\partial F_y}{\partial x}-\frac{\partial F_x}{\partial y}\right),$$
   代入 $F_x=y,\;F_y=z,\;F_z=x$，得 $(0-1,\;0-1,\;0-1)=(-1,-1,-1)$。
2. 取 $S_1$：圆盘 $z=0,\;x^2+y^2\le1$，法向 $\mathbf n=(0,0,1)$（从上看逆时针 $\Rightarrow$ 右手法向朝上，即 $+\mathbf k$）。
   $(\nabla\times\mathbf F)\cdot\mathbf n=(-1,-1,-1)\cdot(0,0,1)=-1$，被积函数是常数，按操作卡步骤直接用「常数 × 面积」：
   $$\iint_{S_1}(\nabla\times\mathbf F)\cdot\mathbf n\,\mathrm dS=-1\cdot\pi=-\pi.$$
3. 取 $S_2$：上半球面，单位外法向 $\mathbf n=(x,y,z)$（与 $C$ 的逆时针相容，指向外上方）。被积函数 $-(x+y+z)$，所以
   $$\iint_{S_2}(x+y+z)\,\mathrm dS=\underbrace{\iint x\,\mathrm dS}_{0}+\underbrace{\iint y\,\mathrm dS}_{0}+\iint z\,\mathrm dS.$$
   $x$、$y$ 关于坐标面反对称，积分为零；$z$ 项用投影法，$z>0$ 时 $\mathrm dS=\dfrac{\mathrm dx\,\mathrm dy}{z}$，于是 $\displaystyle\iint_{S_2}z\,\mathrm dS=\iint_{x^2+y^2\le1}\mathrm dx\,\mathrm dy=\pi$。故
   $$\iint_{S_2}(\nabla\times\mathbf F)\cdot\mathbf n\,\mathrm dS=-\pi,$$
   与 $S_1$ 的结果相同——Stokes 定理与选哪张曲面无关。
4. 直接线积分核对：取 $\mathbf r(t)=(\cos t,\;\sin t,\;0)$，$0\le t\le2\pi$，$\mathrm d\mathbf r=(-\sin t,\;\cos t,\;0)\,\mathrm dt$；
   $\mathbf F(\mathbf r(t))=(\sin t,\;0,\;\cos t)$，所以 $\mathbf F\cdot\mathrm d\mathbf r=-\sin^2t\,\mathrm dt$，于是
   $$\oint_C\mathbf F\cdot\mathrm d\mathbf r=-\int_0^{2\pi}\sin^2t\,\mathrm dt=-\pi\quad\left(\text{因 }\int_0^{2\pi}\sin^2t\,\mathrm dt=\pi\right).$$

**答案**：$\displaystyle\oint_C\mathbf F\cdot\mathrm d\mathbf r=-\pi$。

**检查**：① 三种算法（平盘 $S_1$、半球面 $S_2$、直接线积分）都得到 $-\pi$ ✓，说明取面自由但要**取向一致**；② 若把 $C$ 改成顺时针，$\mathbf n$ 随之反号，答案变成 $+\pi$——取向错只错一个符号，务必先看题目是逆时针还是顺时针；③ 旋度为常向量 $(-1,-1,-1)$，只有第三分量落在 $+\mathbf k$ 上，因此平盘那一步「$-1\times$ 面积 $=-\pi$」可当心算速查 □

### ⑤ 扣分点

- $\kappa$ 的分母是 **$\lvert\mathbf{r}'\rvert^3$**（三次方，最容易写成平方）；
- $\tau$ 的分母是 **$\lvert\mathbf{r}'\times\mathbf{r}''\rvert^2$**；
- 叉积的 $\mathbf{j}$ 分量要**取负**：$\mathbf{i}(y_1z_2-z_1y_2)-\mathbf{j}(x_1z_2-z_1x_2)+\mathbf{k}(x_1y_2-y_1x_2)$。

---

## 2. 题型 2：格林定理求 Flux 与 Circulation

### ① 看到什么就是它

给一条闭曲线 $C$（圈出区域 $R$），问「沿 $C$ 的环量」或「穿过 $C$ 的流量」，或 $\oint_C$ 形式的积分。

### ② 模板（两个公式，选一个）

**问 circulation（环量）——积分形如 $\oint_C P\,\mathrm{d}x+Q\,\mathrm{d}y$：**

$$
\oint_C P\,\mathrm{d}x+Q\,\mathrm{d}y=\iint_R\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\mathrm{d}A
$$

**问 flux（流量）——积分形如 $\oint_C \mathbf{F}\cdot\mathbf{n}\,\mathrm{d}s$：**

$$
\oint_C \mathbf{F}\cdot\mathbf{n}\,\mathrm{d}s=\iint_R\left(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}\right)\mathrm{d}A
$$

（$\mathbf{F}=(P,Q)$；求面积用 $A=\frac12\oint_C(x\,\mathrm{d}y-y\,\mathrm{d}x)$。）

### ③ 填空步骤

1. **先判断问的是 circulation 还是 flux**（题目关键字：circulation/ring 圈量 → 第一个；flux/流量 → 第二个）；
2. 写出 $P$、$Q$（看积分里 $\mathrm{d}x$ 前是 $P$、$\mathrm{d}y$ 前是 $Q$）；
3. 算偏导，组成被积函数（circulation 是 $Q_x-P_y$，**别反**）；
4. 化成二重积分 $\iint_R(\cdots)\mathrm{d}A$；
5. 如果被积函数算出来是**常数 $c$**，直接用 $c\times$ 面积，不用积分。

### ④ 例题（3 道，完整演算）

> 依据「## 2. 题型 2」的「② 模板」与「③ 填空步骤」编写：先判 circulation / flux，再写 $P,Q$，算偏导、化二重积分，最后按曲线方向定符号。

#### 例题 2-1（易，约 3 分钟）

**题目**：设 $\mathbf{F}(x,y)=\big(x^{2},\;xy\big)$，$C$ 是正方形区域 $R=\{(x,y):0\le x\le 1,\ 0\le y\le 1\}$ 的边界，取逆时针方向。求穿过 $C$ 的流量
$$\text{flux}=\oint_C\mathbf{F}\cdot\mathbf{n}\,\mathrm{d}s.$$

**解**：

1. **认题**：题目问的是穿过边界的流量（flux），用 flux 版格林公式
   $$\oint_C\mathbf{F}\cdot\mathbf{n}\,\mathrm{d}s=\iint_R\left(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}\right)\mathrm{d}A .$$

2. **写 $P,Q$**：$\mathbf{F}=(P,Q)=(x^{2},\,xy)$，故 $P=x^{2}$，$Q=xy$。

3. **算偏导**：$P_x=\dfrac{\partial}{\partial x}x^{2}=2x$；$Q_y=\dfrac{\partial}{\partial y}(xy)=x$。被积函数
   $$P_x+Q_y=2x+x=3x .$$

4. **化二重积分**：$R$ 是矩形，先对 $y$ 积分（内层对 $y$ 为常数 $3x$，区间长 $1-0=1$）：
   $$\iint_R 3x\,\mathrm{d}A=\int_0^1\!\!\int_0^1 3x\,\mathrm{d}y\,\mathrm{d}x=\int_0^1 3x\cdot 1\,\mathrm{d}x=3\cdot\frac12= \frac32.$$
   注意被积函数 $3x$ **不是常数**，不能直接乘面积 $1$。

5. **定符号**：$C$ 为逆时针，是格林定理的正向，结果取正。

**答案**：$\text{flux}=\dfrac32$。

**检查**：不用格林定理，沿四条边直接算 $\oint_C(P\,\mathrm{d}y-Q\,\mathrm{d}x)$。

- 底边 $y=0,\ \mathrm{d}y=0$：$\displaystyle\int_0^1-Q\,\mathrm{d}x=\int_0^1(-0)\,\mathrm{d}x=0$；
- 右边 $x=1,\ \mathrm{d}x=0$：$\displaystyle\int_0^1 P\,\mathrm{d}y=\int_0^1 1\,\mathrm{d}y=1$；
- 顶边 $y=1,\ \mathrm{d}y=0$，方向 $x$ 从 $1$ 到 $0$：$\displaystyle\int_1^0(-Q)\,\mathrm{d}x=\int_1^0(-x)\,\mathrm{d}x=\frac12$；
- 左边 $x=0,\ \mathrm{d}x=0$：$\displaystyle\int_1^0 P\,\mathrm{d}y=\int_1^0 0\,\mathrm{d}y=0$。

合计 $0+1+\frac12+0=\frac32$，与格林定理结果一致。$\checkmark$

#### 例题 2-2（中，约 5 分钟）

**题目**：设 $\mathbf{F}(x,y)=\big(xy,\;x^{2}\big)$，$C$ 是三角形区域 $R$ 的边界，$R$ 的顶点为 $(0,0)$、$(2,0)$、$(0,1)$，$C$ 取逆时针方向。求沿 $C$ 的环量
$$\text{circulation}=\oint_C P\,\mathrm{d}x+Q\,\mathrm{d}y.$$

**解**：

1. **认题**：问的是环量（circulation），用 circulation 版格林公式
   $$\oint_C P\,\mathrm{d}x+Q\,\mathrm{d}y=\iint_R\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\mathrm{d}A .$$

2. **写 $P,Q$**：$P=xy$，$Q=x^{2}$。

3. **算偏导**：$Q_x=\dfrac{\partial}{\partial x}x^{2}=2x$；$P_y=\dfrac{\partial}{\partial y}(xy)=x$。被积函数
   $$Q_x-P_y=2x-x=x .$$
   顺序不能反：是 $Q$ 对 $x$ 求导减 $P$ 对 $y$ 求导。

4. **区域描述**：斜边过 $(2,0)$ 与 $(0,1)$，方程为 $\dfrac{x}{2}+y=1$，即 $y=1-\dfrac{x}{2}$，于是
   $$R=\Big\{(x,y):0\le x\le 2,\ 0\le y\le 1-\frac{x}{2}\Big\}.$$

5. **化二重积分**：
   $$\iint_R x\,\mathrm{d}A=\int_0^2\!\!\int_0^{1-x/2}x\,\mathrm{d}y\,\mathrm{d}x=\int_0^2 x\Big(1-\frac{x}{2}\Big)\mathrm{d}x=\int_0^2\Big(x-\frac{x^{2}}{2}\Big)\mathrm{d}x$$
   $$=\left[\frac{x^{2}}{2}-\frac{x^{3}}{6}\right]_0^2=\Big(2-\frac86\Big)-0=2-\frac43=\frac23 .$$

6. **定符号**：$C$ 逆时针，正向，取正。

**答案**：$\text{circulation}=\dfrac23$。

**检查**：用形心公式独立验算。三角形面积
$$A=\frac12\cdot 2\cdot 1=1,$$
顶点横坐标平均
$$\bar x=\frac{0+2+0}{3}=\frac23,$$
而 $\displaystyle\iint_R x\,\mathrm{d}A=A\cdot\bar x=1\cdot\frac23=\frac23$，与第 5 步一致。$\checkmark$

#### 例题 2-3（难，约 8 分钟）

**题目**：设 $\mathbf{F}(x,y)=\big(x^{3}+y,\;xy^{2}-x\big)$，$R$ 是圆盘 $x^{2}+y^{2}\le 4$ 位于第一象限的部分（含两条半径边界），$C=\partial R$ 取逆时针方向。求穿过 $C$ 的流量
$$\text{flux}=\oint_C\mathbf{F}\cdot\mathbf{n}\,\mathrm{d}s.$$

**解**：

1. **认题**：问流量 → flux 版格林公式
   $$\oint_C\mathbf{F}\cdot\mathbf{n}\,\mathrm{d}s=\iint_R(P_x+Q_y)\,\mathrm{d}A .$$

2. **写 $P,Q$**：$P=x^{3}+y$，$Q=xy^{2}-x$。

3. **算偏导**：$P_x=\dfrac{\partial}{\partial x}(x^{3}+y)=3x^{2}$；$Q_y=\dfrac{\partial}{\partial y}(xy^{2}-x)=2xy$。被积函数
   $$P_x+Q_y=3x^{2}+2xy .$$

4. **极坐标**：令 $x=r\cos\theta,\ y=r\sin\theta$，则 $x^{2}+y^{2}\le 4$ 化成 $0\le r\le 2$，第一象限 $0\le\theta\le\frac{\pi}{2}$，面积元 $\mathrm{d}A=r\,\mathrm{d}r\,\mathrm{d}\theta$。被积函数
   $$3x^{2}+2xy=3r^{2}\cos^{2}\theta+2r^{2}\sin\theta\cos\theta=r^{2}\big(3\cos^{2}\theta+2\sin\theta\cos\theta\big).$$

5. **化二重积分**：
   $$\iint_R(P_x+Q_y)\mathrm{d}A=\int_0^{\pi/2}\!\!\int_0^2 r^{2}\big(3\cos^{2}\theta+2\sin\theta\cos\theta\big)\,r\,\mathrm{d}r\,\mathrm{d}\theta .$$
   对 $r$ 积出常数因子：$\displaystyle\int_0^2 3r^{3}\mathrm{d}r=3\cdot\frac{16}{4}=12$，$\displaystyle\int_0^2 2r^{3}\mathrm{d}r=2\cdot\frac{16}{4}=8$。于是
   $$=12\int_0^{\pi/2}\cos^{2}\theta\,\mathrm{d}\theta+\;8\int_0^{\pi/2}\sin\theta\cos\theta\,\mathrm{d}\theta .$$

6. **算三角积分**：
   $$\int_0^{\pi/2}\cos^{2}\theta\,\mathrm{d}\theta=\frac12\cdot\frac{\pi}{2}+\frac14\sin\pi-\frac14\sin0=\frac{\pi}{4},$$
   $$\int_0^{\pi/2}\sin\theta\cos\theta\,\mathrm{d}\theta=\Big[\frac{\sin^{2}\theta}{2}\Big]_0^{\pi/2}=\frac12-0=\frac12 .$$

7. **合并**：$12\cdot\dfrac{\pi}{4}+8\cdot\dfrac12=3\pi+4$。$C$ 逆时针，取正。

**答案**：$\text{flux}=3\pi+4$。

**检查**：沿边界三段直接算 $\oint_C(P\,\mathrm{d}y-Q\,\mathrm{d}x)$。

- 段 1，$x$ 轴 $(0,0)\to(2,0)$，$y=0,\ \mathrm{d}y=0$：$\displaystyle\int_0^2(-Q)\mathrm{d}x=\int_0^2 x\,\mathrm{d}x=2$；
- 段 2，圆弧 $r=2$，$\theta:0\to\frac{\pi}{2}$，$\mathrm{d}x=-2\sin\theta\,\mathrm{d}\theta$，$\mathrm{d}y=2\cos\theta\,\mathrm{d}\theta$：
  $$P\mathrm{d}y-Q\mathrm{d}x=\big(16\cos^{4}\theta+4\sin\theta\cos\theta\big)\mathrm{d}\theta+\big(16\sin^{3}\theta\cos\theta-4\sin\theta\cos\theta\big)\mathrm{d}\theta$$
  $$=\big(16\cos^{4}\theta+16\sin^{3}\theta\cos\theta\big)\mathrm{d}\theta,$$
  而 $\displaystyle\int_0^{\pi/2}16\cos^{4}\theta\,\mathrm{d}\theta=16\cdot\frac{3\pi}{16}=3\pi$，$\displaystyle\int_0^{\pi/2}16\sin^{3}\theta\cos\theta\,\mathrm{d}\theta=16\cdot\frac14=4$，弧段贡献 $3\pi+4$；
- 段 3，$y$ 轴 $(0,2)\to(0,0)$，$x=0,\ \mathrm{d}x=0$：$\displaystyle\int_2^0 P\,\mathrm{d}y=\int_2^0 y\,\mathrm{d}y=-2$。

合计 $2+(3\pi+4)-2=3\pi+4$，与格林结果一致。$\checkmark$

---

### 三维版（立体情形）

**模板**：三维题仍是两步——先认「给的是曲线还是曲面」，再抄对应定理。

（1）**给空间曲线**，问 $\mathbf{T},\mathbf{N},\mathbf{B},\kappa,\tau$（题型 1 的三维版）：
$$\mathbf{T}=\frac{\mathbf{r}'}{\lvert\mathbf{r}'\rvert},\qquad
\kappa=\frac{\lvert\mathbf{r}'\times\mathbf{r}''\rvert}{\lvert\mathbf{r}'\rvert^{3}},\qquad
\mathbf{N}=\frac{\mathbf{T}'}{\lvert\mathbf{T}'\rvert},$$
$$\mathbf{B}=\mathbf{T}\times\mathbf{N},\qquad
\tau=\frac{(\mathbf{r}'\times\mathbf{r}'')\cdot\mathbf{r}'''}{\lvert\mathbf{r}'\times\mathbf{r}''\rvert^{2}}.$$
算 $\kappa$ 分母是 $\lvert\mathbf{r}'\rvert^{3}$，算 $\tau$ 分母是 $\lvert\mathbf{r}'\times\mathbf{r}''\rvert^{2}$；叉积的 $\mathbf{j}$ 分量取负。

（2）**给闭曲线 $C$ 与它所张的曲面 $S$**，问环量 $\oint_C\mathbf{F}\cdot\mathrm{d}\mathbf{r}$（题型 2 的 Stokes 版）：
$$\oint_C\mathbf{F}\cdot\mathrm{d}\mathbf{r}=\iint_S(\nabla\times\mathbf{F})\cdot\mathbf{n}\,\mathrm{d}S,$$
$\mathbf{F}=(P,Q,R)$ 时
$$\nabla\times\mathbf{F}=\Big(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z},\ \frac{\partial P}{\partial z}-\frac{\partial R}{\partial x},\ \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\Big).$$

（3）**给闭曲面 $S$**，问通量 $\oiint_S\mathbf{F}\cdot\mathbf{n}\,\mathrm{d}S$（Divergence 版）：
$$\oiint_S\mathbf{F}\cdot\mathbf{n}\,\mathrm{d}S=\iiint_V\nabla\cdot\mathbf{F}\,\mathrm{d}V,\qquad
\nabla\cdot\mathbf{F}=\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}.$$

**认题口诀**：一条闭曲线 → Stokes（环量）；一块闭曲面 → Divergence（通量）；曲线是曲面边界、曲面是体边界，别用反。**方向**：曲线方向与曲面法向成右手系；闭曲面取外法向。**填空步骤**与平面版一样：判型 → 写 $\mathbf{F}$ → 算 curl 或 div → 化成面积分或体积分 → 常数情形直接乘面积/体积。

#### 三维例题 2-4（约 8 分钟）

**题目**：设 $\mathbf{F}(x,y,z)=(z,\;x,\;y)$，$C$ 是平面 $x+y+z=1$ 与三个坐标平面围成的三角形区域的边界，方向为从第一卦限外侧看逆时针，即依次经过
$$(1,0,0)\to(0,1,0)\to(0,0,1)\to(1,0,0).$$
求环量 $\displaystyle\oint_C\mathbf{F}\cdot\mathrm{d}\mathbf{r}$。

**解**：

1. **认题**：$C$ 是一条闭曲线，问环量 → 用 Stokes 定理
   $$\oint_C\mathbf{F}\cdot\mathrm{d}\mathbf{r}=\iint_S(\nabla\times\mathbf{F})\cdot\mathbf{n}\,\mathrm{d}S,$$
   其中 $S$ 是 $C$ 所张的三角形平面片。

2. **写分量**：$\mathbf{F}=(P,Q,R)=(z,\ x,\ y)$，即 $P=z,\ Q=x,\ R=y$。

3. **算旋度**：
   $$\nabla\times\mathbf{F}=\Big(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z},\ \frac{\partial P}{\partial z}-\frac{\partial R}{\partial x},\ \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\Big).$$
   逐项：$\dfrac{\partial R}{\partial y}=\dfrac{\partial y}{\partial y}=1$，$\dfrac{\partial Q}{\partial z}=\dfrac{\partial x}{\partial z}=0$，第一分量 $1-0=1$；
   $\dfrac{\partial P}{\partial z}=\dfrac{\partial z}{\partial z}=1$，$\dfrac{\partial R}{\partial x}=\dfrac{\partial y}{\partial x}=0$，第二分量 $1-0=1$；
   $\dfrac{\partial Q}{\partial x}=\dfrac{\partial x}{\partial x}=1$，$\dfrac{\partial P}{\partial y}=\dfrac{\partial z}{\partial y}=0$，第三分量 $1-0=1$。
   所以 $\nabla\times\mathbf{F}=(1,1,1)$。

4. **定法向**：三角形顶点 $A(1,0,0)$、$B(0,1,0)$、$C_0(0,0,1)$，按题给方向取
   $$\overrightarrow{AB}=(-1,1,0),\qquad \overrightarrow{AC_0}=(-1,0,1),$$
   $$\overrightarrow{AB}\times\overrightarrow{AC_0}=\big(1\cdot1-0\cdot0,\ 0\cdot(-1)-(-1)\cdot1,\ (-1)\cdot0-1\cdot(-1)\big)=(1,1,1).$$
   单位外法向 $\mathbf{n}=\dfrac{1}{\sqrt3}(1,1,1)$。

5. **算被积函数**：
   $$(\nabla\times\mathbf{F})\cdot\mathbf{n}=(1,1,1)\cdot\frac{1}{\sqrt3}(1,1,1)=\frac{3}{\sqrt3}=\sqrt3 .$$
   它是**常数**，所以整个面积分 $=\sqrt3\times$ 三角形面积。

6. **算面积**：$S$ 是等边三角形，边长 $\lvert AB\rvert=\sqrt{(-1)^{2}+1^{2}+0^{2}}=\sqrt2$，
   $$[S]=\frac{\sqrt3}{4}(\sqrt2)^{2}=\frac{\sqrt3}{4}\cdot2=\frac{\sqrt3}{2}.$$

7. **相乘**：$\displaystyle\oint_C\mathbf{F}\cdot\mathrm{d}\mathbf{r}=\sqrt3\cdot\frac{\sqrt3}{2}=\frac32 .$

**答案**：$\displaystyle\oint_C\mathbf{F}\cdot\mathrm{d}\mathbf{r}=\frac32$（即 $\dfrac{\sqrt3}{2}\cdot\sqrt3$）。

**检查**：把三段边界直接参数化算线积分，与 Stokes 的结果对照。

- 段 1，$A(1,0,0)\to B(0,1,0)$：$\mathbf{r}=(1-t,\ t,\ 0)$，$\mathrm{d}\mathbf{r}=(-1,1,0)\mathrm{d}t$，$\mathbf{F}=(0,\ 1-t,\ t)$，
  $$\mathbf{F}\cdot\mathrm{d}\mathbf{r}=0\cdot(-1)+(1-t)\cdot1+t\cdot0=1-t,\quad\int_0^1(1-t)\mathrm{d}t=\frac12 .$$
- 段 2，$B(0,1,0)\to C_0(0,0,1)$：$\mathbf{r}=(0,\ 1-t,\ t)$，$\mathrm{d}\mathbf{r}=(0,-1,1)\mathrm{d}t$，$\mathbf{F}=(t,\ 0,\ 1-t)$，
  $$\mathbf{F}\cdot\mathrm{d}\mathbf{r}=0+(1-t)\cdot1=1-t,\quad\int_0^1(1-t)\mathrm{d}t=\frac12 .$$
- 段 3，$C_0(0,0,1)\to A(1,0,0)$：$\mathbf{r}=(t,\ 0,\ 1-t)$，$\mathrm{d}\mathbf{r}=(1,0,-1)\mathrm{d}t$，$\mathbf{F}=(1-t,\ t,\ 0)$，
  $$\mathbf{F}\cdot\mathrm{d}\mathbf{r}=(1-t)\cdot1=1-t,\quad\int_0^1(1-t)\mathrm{d}t=\frac12 .$$

三段相加 $\frac12+\frac12+\frac12=\frac32$，与 Stokes 一致。$\checkmark$

（方向核对：按题给顺序算 $\overrightarrow{AB}\times\overrightarrow{AC_0}=(1,1,1)$，与法向同向，故曲线方向与法向成右手系，无需加负号。）

### ⑤ 扣分点

- circulation 是 **$Q_x-P_y$**（先对 $Q$ 求导），写成 $P_y-Q_x$ 全错；
- 曲线方向：**逆时针为正**，题目若说 clockwise 要加负号；
- 挖洞区域（区域里有个小圆）要**减去**小圆的贡献。

---

## 3. 题型 3：用格林函数解二阶 ODE

### ① 看到什么就是它

给一个**非齐次、变系数**二阶方程 $y''+P(x)y'+Q(x)y=f(x)$，要求「用格林函数求特解」或「求通解」。

### ② 模板

$$
W(t)=y_1(t)y_2'(t)-y_1'(t)y_2(t)
$$

$$
G(x,t)=\frac{y_1(t)y_2(x)-y_1(x)y_2(t)}{W(t)}\qquad(x>t)
$$

$$
y_p(x)=\int_{x_0}^{x}G(x,t)\,f(t)\,\mathrm{d}t,\qquad y=y_c+y_p
$$

（$y_1,y_2$ 是齐次方程的两个线性无关解；$x_0$ 是初值点。）

### ③ 填空步骤

1. 解齐次方程 $y''+Py'+Qy=0$，得 $y_1,y_2$（特征方程或观察法）；
2. 算 $W=y_1y_2'-y_1'y_2$（**别忘了乘积求导**）；
3. 按公式写 $G(x,t)$，分子顺序：$y_1(t)y_2(x)-y_1(x)y_2(t)$；
4. 代进 $y_p=\int_{x_0}^xG(x,t)f(t)\mathrm{d}t$，算积分；
5. 写 $y=y_c+y_p$，有初值就把初值代进 $y_c$ 定常数。

### ④ 例题（3 道，完整演算）

> 三道题都严格按模板五步走：**① 解齐次方程得 $y_1,y_2$ → ② 算 $W(t)$ → ③ 写 $G(x,t)$ → ④ 积分求 $y_p$ → ⑤ 写 $y=y_c+y_p$，代初值定常数**。

---

#### 例题 3-1（易，约 3 分钟）

**题目**：用格林函数求初值问题
$$
y''+y=1\quad (x>0),\qquad y(0)=0,\quad y'(0)=0.
$$

**解**：

1. **解齐次方程** $y''+y=0$。特征方程 $r^2+1=0$，得 $r=\pm i$，故两个线性无关解为
$$
y_1(x)=\cos x,\qquad y_2(x)=\sin x.
$$

2. **算朗斯基行列式**：
$$
W(t)=y_1(t)y_2'(t)-y_1'(t)y_2(t)=\cos t\cdot\cos t-(-\sin t)\cdot\sin t=\cos^2t+\sin^2t=1.
$$

3. **写格林函数**（分子顺序：$t$ 在前、$x$ 在后）：
$$
G(x,t)=\frac{y_1(t)y_2(x)-y_1(x)y_2(t)}{W(t)}=\frac{\cos t\sin x-\cos x\sin t}{1}=\sin(x-t).
$$

4. **求特解**：右端 $f(t)=1$，积分下限 $x_0=0$，
$$
y_p(x)=\int_0^x G(x,t)\,f(t)\,\mathrm{d}t=\int_0^x\sin(x-t)\,\mathrm{d}t.
$$
令 $u=x-t$，则 $\mathrm{d}u=-\mathrm{d}t$，$t=0$ 时 $u=x$，$t=x$ 时 $u=0$，所以
$$
y_p=\int_x^0\sin u\,(-\mathrm{d}u)=\int_0^x\sin u\,\mathrm{d}u=\big[-\cos u\big]_0^x=1-\cos x.
$$

5. **写通解并定常数**：
$$
y=y_c+y_p=C_1\cos x+C_2\sin x+1-\cos x.
$$
代初值：$y(0)=C_1+1-1=C_1=0$；
对 $y$ 求导得 $y'(x)=-C_1\sin x+C_2\cos x+\sin x$，故 $y'(0)=C_2=0$。
于是 $C_1=C_2=0$。

**答案**：
$$
\boxed{\,y=1-\cos x\,}
$$

**检查**：$y'=\sin x$，$y''=\cos x$，则 $y''+y=\cos x+1-\cos x=1$ ✓；又 $y(0)=1-1=0$ ✓，$y'(0)=\sin 0=0$ ✓。

---

#### 例题 3-2（中，约 5 分钟）

**题目**：用格林函数求初值问题
$$
x^2y''-2xy'+2y=x^3\quad (x>0),\qquad y(1)=0,\quad y'(1)=0.
$$

**解**：

1. **化成标准形并解齐次方程**。两边除以 $x^2$：
$$
y''-\frac{2}{x}y'+\frac{2}{x^2}y=x.
$$
齐次方程是欧拉方程，设 $y=x^r$，代入得
$$
r(r-1)-2r+2=r^2-3r+2=(r-1)(r-2)=0,
$$
故 $r=1,2$，两个解为 $y_1(x)=x$，$y_2(x)=x^2$。

2. **算朗斯基行列式**：
$$
W(t)=y_1(t)y_2'(t)-y_1'(t)y_2(t)=t\cdot(2t)-1\cdot t^2=2t^2-t^2=t^2.
$$
（变系数时 $W$ 不是常数，必须保留 $t$。）

3. **写格林函数**：
$$
G(x,t)=\frac{y_1(t)y_2(x)-y_1(x)y_2(t)}{W(t)}=\frac{t\cdot x^2-x\cdot t^2}{t^2}=\frac{xt(x-t)}{t^2}=\frac{x(x-t)}{t}.
$$

4. **求特解**：此处 $f(t)=t$，且 $x=0$ 是奇点，故取 $x_0=1$：
$$
y_p(x)=\int_1^x\frac{x(x-t)}{t}\cdot t\,\mathrm{d}t=\int_1^x x(x-t)\,\mathrm{d}t
=x\Big[xt-\frac{t^2}{2}\Big]_1^x.
$$
代上下限：
$$
y_p=x\Big[\Big(x^2-\frac{x^2}{2}\Big)-\Big(x-\frac12\Big)\Big]=x\Big[\frac{x^2}{2}-x+\frac12\Big]=\frac{x}{2}(x-1)^2.
$$

5. **写通解并定常数**：
$$
y=C_1x+C_2x^2+\frac{x}{2}(x-1)^2.
$$
$y(1)=C_1+C_2+0=0$。又
$$
y'(x)=C_1+2C_2x+\frac12(3x^2-4x+1),\qquad y'(1)=C_1+2C_2+0=0.
$$
联立得 $C_2=0$，$C_1=0$。

**答案**：
$$
\boxed{\,y=\frac{x}{2}(x-1)^2=\frac12\big(x^3-2x^2+x\big)\,}
$$

**检查**：$y'=\frac12(3x^2-4x+1)$，$y''=3x-2$。代回原方程：
$$
y''-\frac{2}{x}y'+\frac{2}{x^2}y=(3x-2)-\frac{3x^2-4x+1}{x}+\frac{x^3-2x^2+x}{x^2}
=(3x-2)-(3x-4+\tfrac1x)+(x-2+\tfrac1x)=x.
$$
右端是 $x$ ✓（即原方程右端 $x^3$ 除以 $x^2$）。初值：$y(1)=0$ ✓，$y'(1)=\frac12(3-4+1)=0$ ✓。

---

#### 例题 3-3（难，约 8 分钟）

**题目**：用格林函数求初值问题
$$
y''+y=\cos x\quad (x>0),\qquad y(0)=1,\quad y'(0)=0.
$$

**解**：

1. **解齐次方程** $y''+y=0$：特征方程 $r^2+1=0$，$r=\pm i$，故
$$
y_1(x)=\cos x,\qquad y_2(x)=\sin x.
$$
（注意右端 $\cos x$ 本身就是齐次解——共振情形，下面特解里会出现 $x\sin x$ 项。）

2. **算朗斯基行列式**：
$$
W(t)=\cos t\cdot\cos t-(-\sin t)\cdot\sin t=\cos^2t+\sin^2t=1.
$$

3. **写格林函数**：
$$
G(x,t)=\frac{y_1(t)y_2(x)-y_1(x)y_2(t)}{W(t)}=\frac{\cos t\sin x-\cos x\sin t}{1}=\sin(x-t).
$$

4. **求特解**：$f(t)=\cos t$，$x_0=0$，
$$
y_p(x)=\int_0^x\sin(x-t)\cos t\,\mathrm{d}t.
$$
先用积化和差
$$
\sin(x-t)\cos t=\frac12\big[\sin\big((x-t)+t\big)+\sin\big((x-t)-t\big)\big]=\frac12\big[\sin x+\sin(x-2t)\big].
$$
于是
$$
y_p=\frac12\int_0^x\sin x\,\mathrm{d}t+\frac12\int_0^x\sin(x-2t)\,\mathrm{d}t
=\frac{x}{2}\sin x+\frac12\Big[\frac{\cos(x-2t)}{2}\Big]_0^x.
$$
第二项代限：$t=x$ 时 $\cos(-x)=\cos x$，$t=0$ 时 $\cos x$，差为 $0$，所以
$$
y_p=\frac{x}{2}\sin x.
$$

5. **写通解并定常数**：
$$
y=C_1\cos x+C_2\sin x+\frac{x}{2}\sin x.
$$
$y(0)=C_1=1$。求导：
$$
y'(x)=-C_1\sin x+C_2\cos x+\frac12\sin x+\frac{x}{2}\cos x,\qquad y'(0)=C_2=0.
$$
故 $C_1=1$，$C_2=0$。

**答案**：
$$
\boxed{\,y=\cos x+\frac{x}{2}\sin x\,}
$$

**检查**：$y(0)=1$ ✓。求导得
$$
y'=-\sin x+\frac12\sin x+\frac{x}{2}\cos x=-\frac12\sin x+\frac{x}{2}\cos x,\qquad y'(0)=0\ ✓.
$$
再求导：
$$
y''=-\frac12\cos x+\frac12\cos x-\frac{x}{2}\sin x=-\frac{x}{2}\sin x,
$$
于是
$$
y''+y=-\frac{x}{2}\sin x+\cos x+\frac{x}{2}\sin x=\cos x\ ✓.
$$

### ⑤ 扣分点

- 分子顺序反了会差一个负号——**$t$ 在前、$x$ 在后**；
- $W$ 不是常数（变系数时），要写成 $W(t)$；
- 积分限是 $x_0$ 到 $x$，**不是 $0$ 到 $x$**（除非题目说 $x_0=0$）。

---

## 4. 题型 4：傅里叶级数

### ① 看到什么就是它

给一个周期函数（或只在 $[-L,L]$、$[0,L]$ 上给），要求「展开成 Fourier 级数」「求 $a_0,a_n,b_n$」或「求半幅展开」。

### ② 模板（周期 $2L$，本课写法）

$$
f(x)=a_0+\sum_{n=1}^{\infty}\left(a_n\cos\frac{n\pi x}{L}+b_n\sin\frac{n\pi x}{L}\right)
$$

$$
a_0=\frac{1}{2L}\int_{-L}^{L}f(x)\,\mathrm{d}x,\qquad
a_n=\frac{1}{L}\int_{-L}^{L}f(x)\cos\frac{n\pi x}{L}\,\mathrm{d}x,\qquad
b_n=\frac{1}{L}\int_{-L}^{L}f(x)\sin\frac{n\pi x}{L}\,\mathrm{d}x
$$

**周期 $2\pi$ 时** $L=\pi$，把 $\frac{n\pi x}{L}$ 换成 $nx$，分母的 $2L$、$L$ 换成 $2\pi$、$\pi$。

### ③ 填空步骤

1. **先判奇偶**（这一步能省一半计算）：
   - 奇函数：$a_0=0$，$a_n=0$，只算 $b_n$；
   - 偶函数：$b_n=0$，只算 $a_0,a_n$；
2. 把 $f(x)$ 分段写出来，分别代进积分（分段积分）；
3. 用 $\cos n\pi=(-1)^n$、$\sin n\pi=0$ 化简；
4. 把系数代回级数，写出通项。

### ④ 例题（3 道，完整演算）

#### 例题 4-1（易，约 3 分钟）

**题目**：设 $f(x)=x^2$，$x\in(-\pi,\pi)$，以 $2\pi$ 为周期延拓（$f(x+2\pi)=f(x)$），求它的傅里叶级数。

**解**：

1. 先判奇偶：$f(-x)=(-x)^2=x^2=f(x)$，是偶函数。所以 $b_n=0$，只需算 $a_0$ 和 $a_n$。
2. 算常数项：$a_0=\dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi}x^2\,\mathrm{d}x=\dfrac{1}{2\pi}\left[\dfrac{x^3}{3}\right]_{-\pi}^{\pi}=\dfrac{1}{2\pi}\cdot\dfrac{2\pi^3}{3}=\dfrac{\pi^2}{3}$。
3. 算 $a_n$：$a_n=\dfrac{1}{\pi}\displaystyle\int_{-\pi}^{\pi}x^2\cos nx\,\mathrm{d}x=\dfrac{2}{\pi}\displaystyle\int_{0}^{\pi}x^2\cos nx\,\mathrm{d}x$（偶函数，区间对折）。
4. 第一次分部积分：$\displaystyle\int_{0}^{\pi}x^2\cos nx\,\mathrm{d}x=\left[\dfrac{x^2\sin nx}{n}\right]_{0}^{\pi}-\dfrac{2}{n}\displaystyle\int_{0}^{\pi}x\sin nx\,\mathrm{d}x$。因为 $\sin n\pi=0$、$\sin 0=0$，第一项为 $0$。
5. 第二次分部积分：$\displaystyle\int_{0}^{\pi}x\sin nx\,\mathrm{d}x=\left[-\dfrac{x\cos nx}{n}\right]_{0}^{\pi}+\dfrac{1}{n}\displaystyle\int_{0}^{\pi}\cos nx\,\mathrm{d}x=-\dfrac{\pi\cos n\pi}{n}+0=-\dfrac{\pi(-1)^n}{n}$。
6. 代回第 4 步：$\displaystyle\int_{0}^{\pi}x^2\cos nx\,\mathrm{d}x=-\dfrac{2}{n}\cdot\left(-\dfrac{\pi(-1)^n}{n}\right)=\dfrac{2\pi(-1)^n}{n^2}$。
7. 于是 $a_n=\dfrac{2}{\pi}\cdot\dfrac{2\pi(-1)^n}{n^2}=\dfrac{4(-1)^n}{n^2}$。
8. 代回级数：$f(x)=\dfrac{\pi^2}{3}+\displaystyle\sum_{n=1}^{\infty}\dfrac{4(-1)^n}{n^2}\cos nx$。

**答案**：

$$
x^2=\frac{\pi^2}{3}+4\sum_{n=1}^{\infty}\frac{(-1)^n}{n^2}\cos nx,\qquad -\pi<x<\pi
$$

（按 $2\pi$ 周期延拓到全轴。）

**检查**：取 $x=0$，左边 $f(0)=0$；右边 $\dfrac{\pi^2}{3}+4\displaystyle\sum_{n=1}^{\infty}\dfrac{(-1)^n}{n^2}=\dfrac{\pi^2}{3}+4\left(-\dfrac{\pi^2}{12}\right)=\dfrac{\pi^2}{3}-\dfrac{\pi^2}{3}=0$ ✓。再取 $x=\pi$，左边 $f(\pi)=\pi^2$；右边 $\dfrac{\pi^2}{3}+4\displaystyle\sum_{n=1}^{\infty}\dfrac{1}{n^2}=\dfrac{\pi^2}{3}+4\cdot\dfrac{\pi^2}{6}=\pi^2$ ✓。

---

#### 例题 4-2（中，约 5 分钟）

**题目**：设

$$
f(x)=\begin{cases}-1, & -\pi<x<0,\\[2pt] 1, & 0<x<\pi,\end{cases}
$$

以 $2\pi$ 为周期延拓，求它的傅里叶级数。

**解**：

1. 先判奇偶：当 $0<x<\pi$ 时 $f(-x)=-1=-f(x)$；当 $-\pi<x<0$ 时 $f(-x)=1=-f(x)$，所以 $f$ 是奇函数。得 $a_0=0$、$a_n=0$，只算 $b_n$。
2. 写 $b_n$：$b_n=\dfrac{1}{\pi}\displaystyle\int_{-\pi}^{\pi}f(x)\sin nx\,\mathrm{d}x=\dfrac{1}{\pi}\left[\displaystyle\int_{-\pi}^{0}(-1)\sin nx\,\mathrm{d}x+\displaystyle\int_{0}^{\pi}(1)\sin nx\,\mathrm{d}x\right]$。
3. 算第一段：$\displaystyle\int_{-\pi}^{0}\sin nx\,\mathrm{d}x=\left[-\dfrac{\cos nx}{n}\right]_{-\pi}^{0}=-\dfrac{1}{n}+\dfrac{\cos(-\pi n)}{n}=\dfrac{(-1)^n-1}{n}$，所以 $\displaystyle\int_{-\pi}^{0}(-1)\sin nx\,\mathrm{d}x=\dfrac{1-(-1)^n}{n}$。
4. 算第二段：$\displaystyle\int_{0}^{\pi}\sin nx\,\mathrm{d}x=\left[-\dfrac{\cos nx}{n}\right]_{0}^{\pi}=\dfrac{1-(-1)^n}{n}$。
5. 两段相加：$b_n=\dfrac{1}{\pi}\left[\dfrac{1-(-1)^n}{n}+\dfrac{1-(-1)^n}{n}\right]=\dfrac{2\left[1-(-1)^n\right]}{\pi n}$。
6. 化简：$n$ 为偶数时 $(-1)^n=1$，$b_n=0$；$n$ 为奇数时写 $n=2k+1$，$b_n=\dfrac{4}{\pi(2k+1)}$。
7. 代回级数：$f(x)=\displaystyle\sum_{k=0}^{\infty}\dfrac{4}{\pi(2k+1)}\sin(2k+1)x$。

**答案**：

$$
f(x)=\frac{4}{\pi}\left(\sin x+\frac{\sin 3x}{3}+\frac{\sin 5x}{5}+\cdots\right),\qquad x\ne 0,\ \pm\pi,\ \pm2\pi,\dots
$$

（在间断点 $x=k\pi$ 处级数收敛到左右极限的平均值 $0$。）

**检查**：取 $x=\dfrac{\pi}{2}$，左边 $f\left(\dfrac{\pi}{2}\right)=1$；右边 $\dfrac{4}{\pi}\left(1-\dfrac{1}{3}+\dfrac{1}{5}-\dfrac{1}{7}+\cdots\right)=\dfrac{4}{\pi}\cdot\dfrac{\pi}{4}=1$ ✓。

---

#### 例题 4-3（难，约 8 分钟）

**题目**：设 $f(x)=x(\pi-x)$，$0<x<\pi$。把它展开成正弦级数（即作奇延拓后展开），并说明等式成立的范围。

**解**：

1. 正弦级数对应的延拓：把 $f$ 奇延拓到 $(-\pi,0)$，再按 $2\pi$ 周期延拓。所得函数是奇函数，故 $a_0=0$、$a_n=0$，只算 $b_n$。
2. 写 $b_n$：$b_n=\dfrac{2}{\pi}\displaystyle\int_{0}^{\pi}x(\pi-x)\sin nx\,\mathrm{d}x=\dfrac{2}{\pi}\displaystyle\int_{0}^{\pi}(\pi x-x^2)\sin nx\,\mathrm{d}x$。
3. 拆成两个积分：记 $I_1=\displaystyle\int_{0}^{\pi}x\sin nx\,\mathrm{d}x$，$I_2=\displaystyle\int_{0}^{\pi}x^2\sin nx\,\mathrm{d}x$，则 $\displaystyle\int_{0}^{\pi}(\pi x-x^2)\sin nx\,\mathrm{d}x=\pi I_1-I_2$。
4. 算 $I_1$：$I_1=\left[-\dfrac{x\cos nx}{n}\right]_{0}^{\pi}+\dfrac{1}{n}\displaystyle\int_{0}^{\pi}\cos nx\,\mathrm{d}x=-\dfrac{\pi(-1)^n}{n}+0=-\dfrac{\pi(-1)^n}{n}$。
5. 算 $I_2$：$I_2=\left[-\dfrac{x^2\cos nx}{n}\right]_{0}^{\pi}+\dfrac{2}{n}\displaystyle\int_{0}^{\pi}x\cos nx\,\mathrm{d}x=-\dfrac{\pi^2(-1)^n}{n}+\dfrac{2}{n}J$。
6. 算 $J$：$J=\displaystyle\int_{0}^{\pi}x\cos nx\,\mathrm{d}x=\left[\dfrac{x\sin nx}{n}\right]_{0}^{\pi}-\dfrac{1}{n}\displaystyle\int_{0}^{\pi}\sin nx\,\mathrm{d}x=0-\dfrac{1-(-1)^n}{n^2}=-\dfrac{1-(-1)^n}{n^2}$。
7. 代回第 5 步：$I_2=-\dfrac{\pi^2(-1)^n}{n}-\dfrac{2}{n}\cdot\dfrac{1-(-1)^n}{n^2}=-\dfrac{\pi^2(-1)^n}{n}-\dfrac{2\left[1-(-1)^n\right]}{n^3}$。
8. 合并：$\pi I_1-I_2=-\dfrac{\pi^2(-1)^n}{n}+\dfrac{\pi^2(-1)^n}{n}+\dfrac{2\left[1-(-1)^n\right]}{n^3}=\dfrac{2\left[1-(-1)^n\right]}{n^3}$。
9. 于是 $b_n=\dfrac{2}{\pi}\cdot\dfrac{2\left[1-(-1)^n\right]}{n^3}=\dfrac{4\left[1-(-1)^n\right]}{\pi n^3}$。$n$ 为偶数时 $b_n=0$；$n=2k+1$ 时 $b_n=\dfrac{8}{\pi(2k+1)^3}$。
10. 代回级数：$f(x)=\displaystyle\sum_{k=0}^{\infty}\dfrac{8}{\pi(2k+1)^3}\sin(2k+1)x$。

**答案**：

$$
x(\pi-x)=\frac{8}{\pi}\left(\sin x+\frac{\sin 3x}{27}+\frac{\sin 5x}{125}+\cdots\right),\qquad 0\le x\le\pi .
$$

（半幅展开，等式只对 $[0,\pi]$ 成立；在 $(-\pi,0)$ 上该级数表示的是 $-\pi x-x^2$，不是原函数。）

**检查**：取 $x=\dfrac{\pi}{2}$，左边 $f\left(\dfrac{\pi}{2}\right)=\dfrac{\pi}{2}\cdot\dfrac{\pi}{2}=\dfrac{\pi^2}{4}$；右边 $\dfrac{8}{\pi}\left(1-\dfrac{1}{27}+\dfrac{1}{125}-\cdots\right)=\dfrac{8}{\pi}\cdot\dfrac{\pi^3}{32}=\dfrac{\pi^2}{4}$ ✓。再取 $x=0$、$x=\pi$：两边都是 $0$ ✓，故端点也可并入 $[0,\pi]$。

### ⑤ 扣分点

- **$a_0$ 的分母是 $2L$**（或 $2\pi$），不是 $L$——本课把常数项写成 $a_0$ 而不是 $\frac{a_0}{2}$；
- 奇函数别忘了 $a_0$ 也是 0；
- 半幅展开：偶延拓得余弦级数，奇延拓得正弦级数，**最后要注明只对 $[0,L]$ 成立**。

---

## 5. 题型 5：分离变量法

### ① 看到什么就是它

给 $u_t=\kappa u_{xx}$ 或 $u_{tt}=c^2u_{xx}$，**同时给了边界条件**（$u(0,t)=0$、$u(L,t)=0$ 之类）**和初值**。

### ② 模板（六行，直接抄）

$$
\text{设 }u=X(x)T(t)\ \Rightarrow\ X''+\lambda X=0,\quad T'+\kappa\lambda T=0\ (\text{热})\ \text{或}\ T''+c^2\lambda T=0\ (\text{波})
$$

$$
\text{边界 }X(0)=X(L)=0\ \Rightarrow\ \lambda_n=\left(\frac{n\pi}{L}\right)^2,\quad X_n=\sin\frac{n\pi x}{L}
$$

$$
u=\sum_{n=1}^{\infty}C_n e^{-\kappa\lambda_n t}\sin\frac{n\pi x}{L}\quad(\text{热})
\qquad
u=\sum_{n=1}^{\infty}\left(C_n\cos\omega_nt+D_n\sin\omega_nt\right)\sin\frac{n\pi x}{L}\quad(\text{波})
$$

$$
C_n=\frac{2}{L}\int_0^L\varphi(x)\sin\frac{n\pi x}{L}\,\mathrm{d}x,\qquad
D_n=\frac{2}{L\omega_n}\int_0^L\psi(x)\sin\frac{n\pi x}{L}\,\mathrm{d}x,\ \ \omega_n=\frac{cn\pi}{L}
$$

### ③ 填空步骤

1. 设 $u=X(x)T(t)$，代回，两边除以 $XT$，写「两边等于 $-\lambda$」；
2. 写三行：$\lambda=0$ 得零解舍、$\lambda<0$ 得指数解舍、$\lambda>0$ 得 $\sin$ 解（**这三行是分**）；
3. 由边界得 $\lambda_n$、$X_n$；
4. 解时间方程（热：$e^{-\kappa\lambda_nt}$；波：$\cos+\sin$）；
5. 叠加写成无穷和；
6. 用初值算 $C_n$（波还要算 $D_n$）；
7. 写最终答案 + 检查 $t=0$。

### ④ 例题（3 道，完整演算）

#### 例题 5-1（易，约 3 分钟）

**题目**：用分离变量法解热方程
$$u_t=u_{xx},\quad 0<x<\pi,\ t>0,$$
边界条件 $u(0,t)=u(\pi,t)=0$，初值 $u(x,0)=2\sin 3x$。

**解**：

1. 设 $u=X(x)T(t)$，代入 $u_t=u_{xx}$ 得 $XT'=X''T$。两边除以 $XT$：
$$\frac{T'}{T}=\frac{X''}{X}=-\lambda .$$

2. 讨论三种情况（这一步必须写全）：
   - $\lambda=0$：$X''=0\Rightarrow X=Ax+B$。$X(0)=0\Rightarrow B=0$；$X(\pi)=0\Rightarrow A\pi=0\Rightarrow A=0$，只有零解，舍去。
   - $\lambda<0$：写 $\lambda=-\mu^2\ (\mu>0)$，则 $X''-\mu^2X=0\Rightarrow X=Ae^{\mu x}+Be^{-\mu x}$。$X(0)=A+B=0\Rightarrow B=-A$；$X(\pi)=A(e^{\mu\pi}-e^{-\mu\pi})=2A\sinh\mu\pi=0\Rightarrow A=0$，零解舍去。
   - $\lambda>0$：写 $\lambda=\mu^2$，则 $X''+\mu^2X=0\Rightarrow X=A\cos\mu x+B\sin\mu x$。$X(0)=A=0$；$X(\pi)=B\sin\mu\pi=0$，要非零解须 $B\ne0$，故 $\sin\mu\pi=0\Rightarrow\mu=n$（$n=1,2,\dots$）。

3. 于是特征值与特征函数为
$$\lambda_n=n^2,\qquad X_n(x)=\sin nx .$$

4. 解时间方程 $T'+n^2T=0\Rightarrow T_n(t)=e^{-n^2t}$（本题 $\kappa=1$）。

5. 叠加：
$$u(x,t)=\sum_{n=1}^{\infty}C_n e^{-n^2t}\sin nx .$$

6. 用初值定系数：$u(x,0)=\sum_{n=1}^{\infty}C_n\sin nx=2\sin 3x$。两边乘 $\sin 3x$ 并在 $[0,\pi]$ 积分，利用 $\int_0^{\pi}\sin nx\sin mx\,\mathrm{d}x=\dfrac{\pi}{2}\delta_{nm}$：
$$C_3=\frac{2}{\pi}\int_0^{\pi}2\sin^2 3x\,\mathrm{d}x=\frac{2}{\pi}\cdot 2\cdot\frac{\pi}{2}=2,\qquad C_n=0\ (n\ne3).$$

**答案**：
$$\boxed{\,u(x,t)=2e^{-9t}\sin 3x\,}$$

**检查**：$t=0$ 时 $u=2\sin 3x$，与初值一致；$u_t=-18e^{-9t}\sin 3x$，$u_{xx}=2e^{-9t}\cdot(-9)\sin 3x=-18e^{-9t}\sin 3x$，两者相等，满足方程；$x=0,\pi$ 时 $\sin 3x=0$，满足边界。

---

#### 例题 5-2（中，约 5 分钟）

**题目**：用分离变量法解热方程
$$u_t=u_{xx},\quad 0<x<1,\ t>0,$$
边界条件 $u(0,t)=u(1,t)=0$，初值 $u(x,0)=1$。

**解**：

1. 设 $u=X(x)T(t)$，代入得 $XT'=X''T$，除以 $XT$：
$$\frac{T'}{T}=\frac{X''}{X}=-\lambda .$$

2. 讨论三种情况：
   - $\lambda=0$：$X=Ax+B$，$X(0)=X(1)=0\Rightarrow A=B=0$，零解舍去。
   - $\lambda<0$：$X=Ae^{\mu x}+Be^{-\mu x}\ (\lambda=-\mu^2)$，两端为零推出 $A=B=0$，零解舍去。
   - $\lambda>0$：$X=A\cos\mu x+B\sin\mu x$，$X(0)=A=0$，$X(1)=B\sin\mu=0\Rightarrow\mu=n\pi$。

3. 特征值与特征函数：
$$\lambda_n=n^2\pi^2,\qquad X_n(x)=\sin n\pi x .$$

4. 时间方程 $T'+n^2\pi^2T=0\Rightarrow T_n=e^{-n^2\pi^2t}$；叠加得
$$u(x,t)=\sum_{n=1}^{\infty}C_n e^{-n^2\pi^2t}\sin n\pi x .$$

5. 用初值定系数，取 $\kappa=1,\ L=1$，公式 $C_n=\dfrac{2}{L}\int_0^L\varphi(x)\sin\dfrac{n\pi x}{L}\mathrm{d}x$：
$$C_n=2\int_0^{1}1\cdot\sin n\pi x\,\mathrm{d}x=2\left[-\frac{\cos n\pi x}{n\pi}\right]_0^1=\frac{2}{n\pi}\left(1-\cos n\pi\right).$$
代入 $\cos n\pi=(-1)^n$：$C_n=\dfrac{2}{n\pi}\bigl(1-(-1)^n\bigr)$。$n$ 为偶数时 $C_n=0$；$n$ 为奇数时 $C_n=\dfrac{4}{n\pi}$。

6. 令 $n=2k+1\ (k=0,1,2,\dots)$，把所有奇数项写出。

**答案**：
$$\boxed{\,u(x,t)=\sum_{k=0}^{\infty}\frac{4}{(2k+1)\pi}\exp\!\left[-(2k+1)^2\pi^2t\right]\sin\left((2k+1)\pi x\right)\,}$$

**检查**：$t=0$ 时右边是常数 $1$ 在 $(0,1)$ 上的 Fourier 正弦级数，收敛到 $1$，与初值一致（$x=0,1$ 两端为 $0$，正是边界不连续点）；$x=0$、$x=1$ 时每项 $\sin n\pi x=0$，边界满足；逐项求导有 $u_t=u_{xx}$（两边系数都是 $-n^2\pi^2$），$t\to\infty$ 时 $u\to0$，符合物理预期。

---

#### 例题 5-3（难，约 8 分钟）

**题目**：用分离变量法解波动方程
$$u_{tt}=4u_{xx},\quad 0<x<\pi,\ t>0,$$
边界条件 $u(0,t)=u(\pi,t)=0$，初位移 $u(x,0)=\sin^3x$，初速度 $u_t(x,0)=\sin 2x$。

**解**：

1. 设 $u=X(x)T(t)$，代入 $u_{tt}=4u_{xx}$ 得 $XT''=4X''T$，除以 $4XT$：
$$\frac{T''}{4T}=\frac{X''}{X}=-\lambda .$$

2. 讨论三种情况：
   - $\lambda=0$：$X=Ax+B$，两端为零得 $A=B=0$，舍去。
   - $\lambda<0$：$\lambda=-\mu^2$，$X''-\mu^2X=0$ 为指数解，两端为零只能零解，舍去。
   - $\lambda>0$：$X=A\cos\mu x+B\sin\mu x$，$X(0)=A=0$，$X(\pi)=B\sin\mu\pi=0\Rightarrow\mu=n$。

3. 特征值与特征函数：$\lambda_n=n^2$，$X_n(x)=\sin nx$。

4. 时间方程 $T''+4n^2T=0\Rightarrow\omega_n=2n$，$T_n(t)=C_n\cos 2nt+D_n\sin 2nt$。叠加：
$$u(x,t)=\sum_{n=1}^{\infty}\left(C_n\cos 2nt+D_n\sin 2nt\right)\sin nx .$$

5. 化初位移：由三倍角公式 $\sin 3x=3\sin x-4\sin^3x$ 得
$$\sin^3x=\frac{3\sin x-\sin 3x}{4}=\frac34\sin x-\frac14\sin 3x .$$

6. 定 $C_n$：$C_n=\dfrac{2}{\pi}\int_0^{\pi}\sin^3x\sin nx\,\mathrm{d}x$。
   - $n=1$：$\int_0^\pi\sin^3x\sin x\,\mathrm{d}x=\dfrac34\int_0^\pi\sin^2x\,\mathrm{d}x-\dfrac14\int_0^\pi\sin 3x\sin x\,\mathrm{d}x=\dfrac34\cdot\dfrac{\pi}{2}-0=\dfrac{3\pi}{8}$，故 $C_1=\dfrac{2}{\pi}\cdot\dfrac{3\pi}{8}=\dfrac34$。
   - $n=3$：同理 $\dfrac34\int_0^\pi\sin x\sin3x\,\mathrm{d}x-\dfrac14\int_0^\pi\sin^2 3x\,\mathrm{d}x=0-\dfrac14\cdot\dfrac{\pi}{2}=-\dfrac{\pi}{8}$，故 $C_3=-\dfrac14$。
   - 其余 $n$：由正交性 $\int_0^\pi\sin nx\sin mx\,\mathrm{d}x=0\ (n\ne m)$，$C_n=0$。

7. 定 $D_n$：$D_n=\dfrac{2}{\pi\omega_n}\int_0^\pi \sin 2x\sin nx\,\mathrm{d}x=\dfrac{1}{\pi n}\int_0^\pi\sin 2x\sin nx\,\mathrm{d}x$（用了 $\omega_n=2n$）。正交性给 $\int_0^\pi\sin 2x\sin nx\,\mathrm{d}x=\dfrac{\pi}{2}\delta_{n,2}$，故 $D_2=\dfrac{1}{2\pi}\cdot\dfrac{\pi}{2}=\dfrac14$，其余 $D_n=0$。

**答案**：
$$\boxed{\,u(x,t)=\frac34\cos 2t\,\sin x-\frac14\cos 6t\,\sin 3x+\frac14\sin 4t\,\sin 2x\,}$$

**检查**：
- $t=0$：$u=\dfrac34\sin x-\dfrac14\sin 3x=\sin^3x$，与初位移一致。
- 对 $t$ 求导：$u_t=-\dfrac32\sin 2t\sin x+\dfrac32\sin 6t\sin 3x+\cos 4t\sin 2x$（第一项由 $\frac34\cdot(-2)$，第二项由 $-\frac14\cdot(-6)$，第三项由 $\frac14\cdot4$），$t=0$ 得 $\sin 2x$，与初速度一致。
- 代回方程：每项空间因子 $X_n''=-n^2X_n$，时间因子满足 $T_n''=-4n^2T_n$，故 $u_{tt}=4u_{xx}$ 成立；$x=0,\pi$ 时每个 $\sin nx=0$，边界满足。

### ⑤ 扣分点

- 三种 $\lambda$ 的讨论**必须写**，不写扣分；
- $n$ 从 $1$ 开始（两端固定）；两端绝热才从 $0$ 开始；
- 混合边界（一端固定一端绝热）的 $\lambda_n=\left(\frac{(2n-1)\pi}{2L}\right)^2$，**不是 $n\pi/L$**。

---

## 6. 题型 6：D'Alembert 解

### ① 看到什么就是它

$u_{tt}=c^2u_{xx}$，给初位移 $u(x,0)=\varphi(x)$、初速度 $u_t(x,0)=\psi(x)$，**没有边界条件**（无限长弦）。

### ② 模板（背这一行）

$$
\boxed{\;u(x,t)=\frac12\left[\varphi(x-ct)+\varphi(x+ct)\right]+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(s)\,\mathrm{d}s\;}
$$

### ③ 填空步骤

1. 抄公式，把 $c$、$\varphi$、$\psi$ 代进去；
2. 初位移项：分别算 $\varphi(x-ct)$、$\varphi(x+ct)$，相加乘 $\frac12$；
3. 初速度项：先算原函数 $\int\psi(s)\mathrm{d}s$，再代上下限 $x+ct$、$x-ct$，乘 $\frac{1}{2c}$；
4. 化简（和差化积）；
5. 检查：$t=0$ 是否回到 $\varphi(x)$。

### ④ 例题（3 道，完整演算）

#### 例题 6-1（易，约 3 分钟）

**题目**：一根无限长弦，张力与线密度使波速 $c=2$。初始时刻把弦形捏成 $u=\cos x$，然后无初速度释放，求此后弦的位移。这道题没有边界条件、初速度也为零，只考"初位移劈成两半再和差化积"：
$$u_{tt}=4u_{xx},\quad -\infty<x<\infty,\ t>0;\qquad u(x,0)=\cos x,\quad u_t(x,0)=0.$$

**解**：

1. **认型、抄模板、代参数**。方程是 $u_{tt}=c^2u_{xx}$，只有初值、**没有边界条件**（整条直线），属 D'Alembert 型——没有端点就没有驻波，只能用行波解。写出模板
$$u(x,t)=\frac12\big[\varphi(x-ct)+\varphi(x+ct)\big]+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(s)\,\mathrm{d}s .$$
对比系数得 $c^2=4$，取 $c=2>0$；$c$ 取负根只把行进方向反过来，而方向已由模板里两项的 $x-ct$、$x+ct$ 各自负责，故取正根。初始条件读出 $\varphi(x)=\cos x$，$\psi(x)=0$。

2. **算初位移项**。模板要求把 $\varphi$ 的自变量分别换成 $x-ct=x-2t$ 和 $x+ct=x+2t$，几何上就是把初位移图形向左、向右各平移 $2t$：
$$\varphi(x-2t)=\cos(x-2t),\qquad \varphi(x+2t)=\cos(x+2t),$$
故初位移项 $=\dfrac12[\cos(x-2t)+\cos(x+2t)]$。

3. **算初速度项**。$\psi(s)\equiv0$，于是 $\displaystyle\int_{x-2t}^{x+2t}0\,\mathrm{d}s=0$，再乘 $\dfrac{1}{2c}$ 仍为 $0$。物理上这是"初始静止释放"：没有冲量，解完全来自初位移被劈成两半、各向一侧传播，所以本题只需处理一项。

4. **和差化积化简**。取 $A=x-2t$、$B=x+2t$，用 $\cos A+\cos B=2\cos\dfrac{A+B}{2}\cos\dfrac{A-B}{2}$。和差化积前先把 $A$、$B$ 代入公式、别凭记忆写结果；先算中间量：$\dfrac{A+B}{2}=\dfrac{2x}{2}=x$，$\dfrac{A-B}{2}=\dfrac{-4t}{2}=-2t$，再用 $\cos(-2t)=\cos 2t$，得
$$\cos(x-2t)+\cos(x+2t)=2\cos x\cos 2t.$$
乘以外面的 $\dfrac12$，得 $u(x,t)=\cos x\cos 2t$。这里 $\cos x$ 是驻波的空间形状，$\cos 2t$ 是随时间振荡的因子。

**答案**：
$$\boxed{\,u(x,t)=\cos x\cos 2t\,}$$

**检查**：① 初位移：$t=0$ 时 $\cos x\cdot\cos0=\cos x=\varphi(x)$ ✓。② 初速度：$u_t=-2\cos x\sin 2t$，$t=0$ 时 $u_t=0=\psi(x)$ ✓。③ 满足方程：$u_{tt}=-4\cos x\cos 2t$，$u_{xx}=-\cos x\cos 2t$，故 $4u_{xx}=-4\cos x\cos 2t=u_{tt}$ ✓。④ 解对任意 $x,t$ 成立，说明波传到无限远后也不会反射回来。

#### 例题 6-2（中，约 5 分钟）

**题目**：解初值问题
$$u_{tt}=u_{xx},\quad -\infty<x<\infty,\ t>0;\qquad u(x,0)=\sin x,\quad u_t(x,0)=\cos x.$$
初位移和初速度都不是零，模板里两项都要算，最后还要看两项能不能合成一个行波。

**解**：

1. **认型、代参数**。无边界条件的波动方程，直接用模板。本题两项都非零，必须两项都算，漏一项答案就错。对比 $u_{tt}=c^2u_{xx}$ 得 $c^2=1$，取 $c=1$；$\varphi(x)=\sin x$，$\psi(x)=\cos x$。模板化为
$$u(x,t)=\frac12[\sin(x-t)+\sin(x+t)]+\frac{1}{2}\int_{x-t}^{x+t}\cos s\,\mathrm{d}s .$$
第一项是初位移劈出的左、右行波，第二项是初速度累计的位移；先把两项分别算干净，最后再合并。

2. **算初位移项**。用 $\sin A+\sin B=2\sin\dfrac{A+B}{2}\cos\dfrac{A-B}{2}$，取 $A=x-t$、$B=x+t$：$\dfrac{A+B}{2}=x$，$\dfrac{A-B}{2}=-t$，而 $\cos(-t)=\cos t$，故
$$\frac12[\sin(x-t)+\sin(x+t)]=\sin x\cos t .$$
这是两项各占一半、乘系数后恰好消掉 $2$ 的结果。注意 $\varphi(x\pm t)$ 里 $t$ 的系数就是 $c=1$，别写成 $2t$。

3. **求初速度项的原函数**。$\cos s$ 的一个原函数是 $\sin s$（因为 $(\sin s)'=\cos s$），上下限顺序不能反：$x-t$ 在下、$x+t$ 在上，反了会差一个负号。按微积分基本定理代入上下限（原函数加任意常数不影响定积分，取最简的 $\sin s$）：
$$\int_{x-t}^{x+t}\cos s\,\mathrm{d}s=\sin s\,\Big|_{x-t}^{x+t}=\sin(x+t)-\sin(x-t).$$

4. **乘系数、再化简**。乘 $\dfrac{1}{2c}=\dfrac12$，得 $\dfrac12[\sin(x+t)-\sin(x-t)]$。用 $\sin A-\sin B=2\cos\dfrac{A+B}{2}\sin\dfrac{A-B}{2}$，取 $A=x+t$、$B=x-t$：$\dfrac{A+B}{2}=x$，$\dfrac{A-B}{2}=t$，故
$$\frac12[\sin(x+t)-\sin(x-t)]=\cos x\sin t .$$

5. **两项相加**。$\sin x\cos t+\cos x\sin t=\sin(x+t)$，用正弦两角和公式合并。

**答案**：
$$\boxed{\,u(x,t)=\sin(x+t)\,}$$

**检查**：① $t=0$：$\sin(x+0)=\sin x$ ✓。② $u_t=\cos(x+t)$，$t=0$ 得 $\cos x=\psi(x)$ ✓。③ $u_{tt}=-\sin(x+t)$，$u_{xx}=-\sin(x+t)$，故 $c^2u_{xx}=u_{tt}$ ✓。④ 物理意义：两半初值恰好配成一个**纯左行波**——波峰满足 $x+t=\text{常数}$，即 $x=\text{常数}-t$，以速度 $1$ 向左移动，不再有右行成分。这也是 D'Alembert 解的典型现象：初值取得规整时，两个半波会合成为一个行波。

#### 例题 6-3（难，约 8 分钟）

**题目**：设 $a>0$，解
$$u_{tt}=u_{xx},\quad -\infty<x<\infty,\ t>0;\qquad u(x,0)=0,\quad u_t(x,0)=\psi(x)=\begin{cases}1,& |x|<a,\\[2pt]0,& |x|>a.\end{cases}$$
即初始位移为零，只给 $(-a,a)$ 这一小段弦一个恒定的初始速度。

**解**：

1. **认型、代参数**。无边界条件，$c=1$，$\varphi(x)=0$ 使初位移项整项为零，只剩下初速度项：
$$u(x,t)=\frac{1}{2}\int_{x-t}^{x+t}\psi(s)\,\mathrm{d}s .$$
积分区间是 $[x-t,\,x+t]$，中心在 $x$、半宽为 $t$，所以时间越大区间越宽——波向外扩展。

2. **先求 $\psi$ 的原函数**（分段积分）：$\psi$ 在 $(-a,a)$ 内取 $1$，外侧取 $0$，故
$$F(s)=\int\psi(s)\,\mathrm{d}s=\begin{cases}-a,& s\le -a,\\[2pt] s,& -a\le s\le a,\\[2pt] a,& s\ge a.\end{cases}$$
由微积分基本定理，$u(x,t)=\dfrac12\big[F(x+t)-F(x-t)\big]$。

3. **化成几何问题**。$F(x+t)-F(x-t)$ 就是 $\psi$ 在区间 $[x-t,\,x+t]$ 上的定积分，也就是该区间与 $(-a,a)$ 的**重叠长度** $L$，于是 $u=\dfrac{L}{2}$。重叠长度用端点相减：$L=\min(x+t,\,a)-\max(x-t,\,-a)$（结果为负时取 $0$）。又因 $\psi$ 偶、$\varphi=0$，解关于 $x$ 是偶函数，所以先讨论 $x\ge0$，最后把 $x$ 换成 $|x|$。

4. **分情况讨论（$x\ge0$）**：
   - **$t\le a-x$**（要 $x\le a$，波还没离开初始段）：区间整段落在 $(-a,a)$ 内，$\min=x+t$、$\max=x-t$，$L=(x+t)-(x-t)=2t$，故 $u=t$；
   - **$t\le x-a$**（要 $x\ge a$，波还没到达）：区间整段在 $a$ 右侧，与 $(-a,a)$ 不交，$L=0$，故 $u=0$；
   - **中间区 $\big|x-a\big|<t<a+x$**（左端仍在 $(-a,a)$ 内、右端已越出 $a$）：$\min=a$、$\max=x-t$，$L=a-(x-t)=a-x+t$，故 $u=\dfrac{a-x+t}{2}$；
   - **$t\ge a+x$**：区间已把整个 $(-a,a)$ 包住，$\min=a$、$\max=-a$，$L=a-(-a)=2a$，故 $u=a$（初始冲量 $2a$ 全部兑现成位移，达到平台高度 $a$）。

5. **换回 $|x|$ 写答案**。把式中的 $x$ 换成 $|x|$：平台段条件为 $|x|\le a$、$0\le t\le a-|x|$；中间段条件为 $\big||x|-a\big|<t<a+|x|$；$t\ge a+|x|$ 时位移封顶在 $a$。当 $|x|>a$ 时 $a-|x|<0$，平台段自动不出现，不会与中间段冲突。分不清边界时，把 $x-t$、$x+t$ 与 $\pm a$ 在数轴上标出来，谁在里谁在外一目了然。

**答案**：
$$\boxed{\;u(x,t)=\begin{cases}t,& |x|\le a,\ 0\le t\le a-|x|,\\[3pt]\dfrac{a-|x|+t}{2},& \big||x|-a\big|<t<a+|x|,\\[3pt]a,& t\ge a+|x|,\\[3pt]0,& t\le |x|-a.\end{cases}\;}$$

**检查**：① $t=0$：$|x|\le a$ 走平台段得 $u=0$；$|x|>a$ 时 $0\le |x|-a$，走末段得 $u=0$，故 $u(x,0)=0$ ✓。② 初速度：平台段内 $u=t$，$u_t=1=\psi$（$|x|<a$）；未扰动区 $u=0$，$u_t=0=\psi$（$|x|>a$）；波完全扫过的区域 $u=a$ 为常数，$u_t=0$ ✓。③ 每段都是 $(x,t)$ 的一次式或常数，故 $u_{tt}=u_{xx}=0$，满足 $u_{tt}=u_{xx}$ ✓。④ 连续性：$t=a-|x|$ 处两段都给 $a-|x|$；$t=a+|x|$ 处中间段给 $a$、封顶段也给 $a$，解连续 ✓。⑤ 长时间行为：$\int\psi=2a$，故 $t\to\infty$ 时 $u\to\frac12\cdot2a=a$，与平台高度一致 ✓。物理图像：初速度的"方波"劈成两列反向传播的方波，中间以速度 $1$ 向两侧扩展出一个高度升到 $a$ 的平台区。

### ⑤ 扣分点

- $\frac{1}{2c}$ 的 $2$ 和 $c$ 都别丢；
- 积分限顺序：$x-ct$ 在下、$x+ct$ 在上；
- 初速度项是**对空间**积分（$s$ 是哑变量），不是对 $t$。

---

## 7. 题型 7：Duhamel 原理

### ① 看到什么就是它

$u_t-\kappa u_{xx}=f(x,t)$，**右边不是零**（非齐次扩散方程），整条直线、给初值 $u(x,0)=\varphi(x)$。

### ② 模板（两段相加）

热核：

$$
S(x,t)=\frac{1}{\sqrt{4\pi\kappa t}}e^{-\frac{x^2}{4\kappa t}}
$$

答案：

$$
\boxed{\;u(x,t)=\underbrace{\int_{-\infty}^{\infty}S(x-y,t)\varphi(y)\,\mathrm{d}y}_{\text{初值项}}+\underbrace{\int_0^t\!\!\int_{-\infty}^{\infty}S(x-y,t-s)f(y,s)\,\mathrm{d}y\,\mathrm{d}s}_{\text{源项}}\;}
$$

### ③ 填空步骤

1. 认出是非齐次扩散方程，写出热核 $S$；
2. 初值项：把 $\varphi$ 代进第一个积分；
3. 源项：**注意核的时间自变量是 $t-s$**（不是 $t$），源是 $f(y,s)$；
4. 两项相加；
5. 检查：$t=0$ 时源项为零，$u=\varphi$。

### ④ 例题（3 道，完整演算）

#### 例题 7-1（易，约 3 分钟）

**题目**：求非齐次扩散方程初值问题
$$u_t-u_{xx}=e^{-t},\qquad -\infty<x<\infty,\ t>0,\qquad u(x,0)=0.$$

**解**：
1. 认清类型：右端 $e^{-t}\neq0$，是非齐次扩散方程，$\kappa=1$。热核
$$S(x,t)=\frac{1}{\sqrt{4\pi t}}\,e^{-\frac{x^2}{4t}}\qquad(t>0).$$
2. 初值项：$\varphi(y)\equiv0$，所以
$$\int_{-\infty}^{\infty}S(x-y,t)\cdot 0\,\mathrm{d}y=0.$$
3. 源项先对 $y$ 积分。源 $f(y,s)=e^{-s}$ 不含 $y$，可提出积分号：
$$\int_{-\infty}^{\infty}S(x-y,t-s)\,e^{-s}\,\mathrm{d}y=e^{-s}\int_{-\infty}^{\infty}S(x-y,t-s)\,\mathrm{d}y.$$
令 $z=x-y$，则 $\mathrm{d}y=-\mathrm{d}z$，$y$ 从 $-\infty$ 到 $\infty$ 对应 $z$ 从 $\infty$ 到 $-\infty$，交换上下限后得
$$\int_{-\infty}^{\infty}S(x-y,t-s)\,\mathrm{d}y=\int_{-\infty}^{\infty}S(z,t-s)\,\mathrm{d}z
=\frac{1}{\sqrt{4\pi(t-s)}}\int_{-\infty}^{\infty}e^{-\frac{z^2}{4(t-s)}}\,\mathrm{d}z.$$
令 $u=z/\sqrt{4(t-s)}$，则 $\mathrm{d}z=\sqrt{4(t-s)}\,\mathrm{d}u$，积分 $=\frac{1}{\sqrt{4\pi(t-s)}}\cdot\sqrt{4\pi(t-s)}=1$（用高斯积分 $\int_{-\infty}^{\infty}e^{-u^2}\mathrm{d}u=\sqrt\pi$）。
4. 再对 $s$ 积分：源项
$$=\int_0^t e^{-s}\cdot1\,\mathrm{d}s=\Big[-e^{-s}\Big]_0^t=1-e^{-t}.$$
5. 两项相加：$u(x,t)=0+(1-e^{-t})=1-e^{-t}$。

**答案**：$$u(x,t)=1-e^{-t}.$$

**检查**：$u_t=e^{-t}$，$u_{xx}=0$，故 $u_t-u_{xx}=e^{-t}$ ✓；令 $t=0$ 得 $u=1-e^0=0=\varphi(x)$ ✓。

---

#### 例题 7-2（中，约 5 分钟）

**题目**：求
$$u_t-u_{xx}=e^{-t}\sin x,\qquad -\infty<x<\infty,\ t>0,\qquad u(x,0)=0$$
的解。

**解**：
1. 认清类型：$\kappa=1$，热核 $S(x,t)=\dfrac{1}{\sqrt{4\pi t}}e^{-x^2/(4t)}$。
2. 初值项：$\varphi(y)\equiv0$，该项为 $0$。
3. 源项先对 $y$ 积分。记 $\tau=t-s$，需算 $\displaystyle\int_{-\infty}^{\infty}S(x-y,\tau)\sin y\,\mathrm{d}y$。令 $z=y-x$，即 $y=x+z$，$\mathrm{d}y=\mathrm{d}z$，并展开
$$\sin y=\sin(x+z)=\sin x\cos z+\cos x\sin z.$$
因 $S(z,\tau)$ 是 $z$ 的偶函数、$\sin z$ 是奇函数，乘积在 $(-\infty,\infty)$ 上积分为 $0$，故
$$\int_{-\infty}^{\infty}S(x-y,\tau)\sin y\,\mathrm{d}y=\sin x\int_{-\infty}^{\infty}S(z,\tau)\cos z\,\mathrm{d}z.$$
4. 算内层积分：$\cos z=\operatorname{Re}e^{iz}$，于是
$$\int_{-\infty}^{\infty}e^{-\frac{z^2}{4\tau}}\cos z\,\mathrm{d}z=\operatorname{Re}\int_{-\infty}^{\infty}\exp\Big(-\frac{z^2}{4\tau}+iz\Big)\mathrm{d}z.$$
配方：$-\dfrac{z^2}{4\tau}+iz=-\dfrac{(z-2i\tau)^2}{4\tau}-\tau$，把平移后的高斯积分代回得
$$\operatorname{Re}\Big[\sqrt{4\pi\tau}\,e^{-\tau}\Big]=\sqrt{4\pi\tau}\,e^{-\tau}.$$
两边除以 $\sqrt{4\pi\tau}$ 得 $\displaystyle\int_{-\infty}^{\infty}S(z,\tau)\cos z\,\mathrm{d}z=e^{-\tau}=e^{-(t-s)}$。
5. 所以源项内层积分 $=e^{-(t-s)}\sin x$。
6. 外层对 $s$ 积分，注意 $e^{-s}\cdot e^{-(t-s)}=e^{-t}$ 与 $s$ 无关：
$$\int_0^t e^{-s}\,e^{-(t-s)}\sin x\,\mathrm{d}s=e^{-t}\sin x\int_0^t\mathrm{d}s=t\,e^{-t}\sin x.$$
7. 初值项为 $0$，两项相加得 $u=t\,e^{-t}\sin x$。

**答案**：$$u(x,t)=t\,e^{-t}\sin x.$$

**检查**：$u_t=(1-t)e^{-t}\sin x$，$u_{xx}=-t\,e^{-t}\sin x$，故
$$u_t-u_{xx}=\big[(1-t)+t\big]e^{-t}\sin x=e^{-t}\sin x\ ✓$$
且 $t=0$ 时 $u=0\cdot\sin x=\varphi(x)$ ✓。

---

#### 例题 7-3（难，约 8 分钟）

**题目**：求
$$u_t-4u_{xx}=e^{-t}\cos 2x,\qquad -\infty<x<\infty,\ t>0,\qquad u(x,0)=\cos 2x$$
的解。

**解**：
1. 认清类型：$\kappa=4$，热核分母是 $\sqrt{4\pi\kappa t}=\sqrt{16\pi t}$：
$$S(x,t)=\frac{1}{\sqrt{16\pi t}}\,e^{-\frac{x^2}{16t}}.$$
2. 初值项：令 $z=y-x$，$\mathrm{d}y=\mathrm{d}z$，且
$$\cos 2y=\cos(2x+2z)=\cos2x\cos2z-\sin2x\sin2z.$$
$\cos2x$ 为常数，$S(z,t)\sin2z$ 为奇函数积分为 $0$，故
$$\int_{-\infty}^{\infty}S(x-y,t)\cos2y\,\mathrm{d}y=\cos2x\int_{-\infty}^{\infty}S(z,t)\cos2z\,\mathrm{d}z.$$
3. 算内层：$\cos2z=\operatorname{Re}e^{2iz}$，
$$\int_{-\infty}^{\infty}e^{-\frac{z^2}{16t}+2iz}\mathrm{d}z,\qquad
-\frac{z^2}{16t}+2iz=-\frac{(z-16it)^2}{16t}-16t.$$
配方后得 $\operatorname{Re}\Big[\sqrt{16\pi t}\,e^{-16t}\Big]=\sqrt{16\pi t}\,e^{-16t}$，除以 $\sqrt{16\pi t}$ 得
$$\int_{-\infty}^{\infty}S(z,t)\cos2z\,\mathrm{d}z=e^{-16t},$$
故初值项 $=e^{-16t}\cos2x$。
4. 源项先对 $y$ 积分。记 $\tau=t-s$，源 $f(y,s)=e^{-s}\cos2y$，把常数 $e^{-s}$ 提出：
$$\int_{-\infty}^{\infty}S(x-y,\tau)e^{-s}\cos2y\,\mathrm{d}y
=e^{-s}\cos2x\int_{-\infty}^{\infty}S(z,\tau)\cos2z\,\mathrm{d}z=e^{-s}e^{-16\tau}\cos2x$$
$$=e^{-s}e^{-16(t-s)}\cos2x.$$
5. 再对 $s$ 积分：
$$\int_0^t e^{-s}e^{-16(t-s)}\,\mathrm{d}s=\int_0^t e^{-16t+15s}\,\mathrm{d}s
=e^{-16t}\cdot\frac{e^{15s}}{15}\Big|_0^t=e^{-16t}\cdot\frac{e^{15t}-1}{15}=\frac{e^{-t}-e^{-16t}}{15}.$$
6. 两项相加：
$$u=\Big[e^{-16t}+\frac{e^{-t}-e^{-16t}}{15}\Big]\cos2x
=\frac{14}{15}e^{-16t}\cos2x+\frac{1}{15}e^{-t}\cos2x.$$

**答案**：$$u(x,t)=\frac{14}{15}e^{-16t}\cos2x+\frac{1}{15}e^{-t}\cos2x.$$

**检查**：因 $u_{xx}=-4u$，有 $u_t-4u_{xx}=u_t+16u$。算出
$$u_t=-\frac{224}{15}e^{-16t}\cos2x-\frac{1}{15}e^{-t}\cos2x,\qquad
16u=\frac{224}{15}e^{-16t}\cos2x+\frac{16}{15}e^{-t}\cos2x,$$
相加得 $u_t+16u=\dfrac{15}{15}e^{-t}\cos2x=e^{-t}\cos2x$ ✓；再令 $t=0$，得 $\frac{14}{15}+\frac{1}{15}=1$，即 $u(x,0)=\cos2x$ ✓。

### ⑤ 扣分点

- 源项里核是 **$t-s$**，写成 $t$ 全错；
- 双重积分的上下限：$s$ 从 $0$ 到 $t$，$y$ 从 $-\infty$ 到 $\infty$；
- 如果 $\kappa\ne1$，热核分母是 $\sqrt{4\pi\kappa t}$，别漏 $\kappa$。

---

## 8. 考场 5 分钟检查清单（每题写完扫一遍）

- [ ] **认对型了吗**：波动方程有边界 → 分离变量；没边界 → D'Alembert。
- [ ] **边界/初值都用上了吗**：用漏一个，系数就定不出来。
- [ ] **公式的分母**：$\kappa$ 用 $\lvert r'\rvert^3$；Fourier 的 $a_0$ 用 $2L$；D'Alembert 的 $\frac{1}{2c}$；Duhamel 的 $\sqrt{4\pi\kappa t}$。
- [ ] **符号顺序**：Green 的 $Q_x-P_y$；格林函数的 $y_1(t)y_2(x)$。
- [ ] **最后一行写结论**：用方框框出最终答案，方便阅卷找分。

---

## 9. 最后 24 小时怎么用这份卡

1. **先背 §0 的认题表**（30 秒），保证看到题能对号；
2. **再把七节的「模板」抄一遍**（手抄，20 分钟），抄的时候只抄公式块；
3. **然后用「最小示例」自测**：盖住答案，自己写一遍，对照；
4. 考前 10 分钟只看 §8 的检查清单。

> 原理不用现在懂——**考完再搞懂**。考场上的目标只有一个：认出题型、抄对模板、算对数字。

---

*操作卡整理于 2026-12-13*
