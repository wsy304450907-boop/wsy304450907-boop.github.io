---
title: "期末七题型·新题变体集（21 题详解）"
aliases: [七题型变体, 七题型新例题, 七题型练习题]
year: 2026
type: notes
tags: [期末复习, 变式训练, 例题详解]
created: 2026-12-19
status: 已完成
---

# 期末七题型·新题变体集（21 题详解）

> **这份材料是什么**：按《期末七题型答卷操作卡》的七个题型，**每个题型重新编 3 道之前没出现过的变体例题**（基础 / 进阶 / 综合），每题按模板步骤完整写出中间计算，最后有答案和检查。
>
> **怎么用**：先只看题目、自己按操作卡的模板写一遍，再对详解。每题都标了「和原例题的差别」，帮你认出变体改了哪里。

---

## 0. 七题型速认表

| 题型 | 识别信号 | 模板关键词 |
|---|---|---|
| 1 向量分析 | $\mathbf r(t)$、$T,N,B,\kappa,\tau$ | $\mathbf T=\mathbf r'/|\mathbf r'|$，$\kappa=|\mathbf r'\times\mathbf r''|/|\mathbf r'|^3$，$\tau=(\mathbf r'\times\mathbf r'')\cdot\mathbf r'''/|\mathbf r'\times\mathbf r''|^2$ |
| 2 格林定理 | $\oint_C$、flux、circulation、closed curve | circulation：$Q_x-P_y$；flux：$P_x+Q_y$；三维：Stokes / Divergence |
| 3 格林函数 | $y''+Py'+Qy=f(x)$ | $G=\dfrac{y_1(t)y_2(x)-y_1(x)y_2(t)}{W(t)}$，$y_p=\int_{x_0}^x Gf\,dt$ |
| 4 傅里叶级数 | periodic、Fourier、$[-\pi,\pi]$ 或 $[0,L]$ 上给 $f$ | $a_0=\frac1{2L}\int f$，$a_n=\frac1L\int f\cos$，$b_n=\frac1L\int f\sin$ |
| 5 分离变量 | 热/波方程 + 边界条件 + 初值（有限区间） | $u=X(x)T(t)$ → 特征值问题 → 叠加 → 初值定系数 |
| 6 D'Alembert | $u_{tt}=c^2u_{xx}$ + 初值、无限长、无边界 | $\frac12[\varphi(x-ct)+\varphi(x+ct)]+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi$ |
| 7 Duhamel | $u_t-\kappa u_{xx}=f(x,t)$（非齐次扩散） | 热核 $S$，初值项 + 源项 $\int_0^t\int S(x-y,t-s)f\,dy\,ds$ |

---

## 题型 1：向量分析与曲线论

**模板回顾**：$\mathbf r'$、$\mathbf r''$、$\mathbf r'''$ 逐分量求导；$\mathbf T=\mathbf r'/|\mathbf r'|$；$\kappa=|\mathbf r'\times\mathbf r''|/|\mathbf r'|^3$；$\mathbf N=\mathbf T'/|\mathbf T'|$；$\mathbf B=\mathbf T\times\mathbf N$；$\tau=(\mathbf r'\times\mathbf r'')\cdot\mathbf r'''/|\mathbf r'\times\mathbf r''|^2$。

### 变体 1-1（基础）：平面圆

**题目**：设 $\mathbf r(t)=(3\cos t,\;3\sin t,\;0)$，$t\in\mathbb R$。求 $\mathbf T(t)$、曲率 $\kappa$、单位法向量 $\mathbf N$、单位副法向量 $\mathbf B$，以及弧长 $s(t)$（从 $t=0$ 起算）。

**和原例题的差别**：原题是圆柱螺旋线（三维、有 $z$ 分量），这里是最简单的平面圆——用来检验你是否真会公式。

**解**：

1. 求一阶导数：
$$\mathbf r'(t)=(-3\sin t,\;3\cos t,\;0),\qquad |\mathbf r'|=\sqrt{9\sin^2t+9\cos^2t}=\sqrt9=3.$$

2. 单位切向量：
$$\mathbf T(t)=\frac{\mathbf r'}{|\mathbf r'|}=\frac{(-3\sin t,\;3\cos t,\;0)}{3}=(-\sin t,\;\cos t,\;0).$$

3. 求 $\mathbf r''$：
$$\mathbf r''(t)=(-3\cos t,\;-3\sin t,\;0).$$

4. 叉积 $\mathbf r'\times\mathbf r''$：
$$\mathbf r'\times\mathbf r''=(-3\sin t,\;3\cos t,\;0)\times(-3\cos t,\;-3\sin t,\;0).$$
逐分量算：$x$ 分量 $=3\cos t\cdot0-0\cdot(-3\sin t)=0$；$y$ 分量 $=0\cdot(-3\cos t)-(-3\sin t)\cdot0=0$；$z$ 分量 $=(-3\sin t)(-3\sin t)-(3\cos t)(-3\cos t)=9\sin^2t+9\cos^2t=9$。
所以
$$\mathbf r'\times\mathbf r''=(0,\;0,\;9),\qquad |\mathbf r'\times\mathbf r''|=9.$$

5. 曲率：
$$\kappa=\frac{|\mathbf r'\times\mathbf r''|}{|\mathbf r'|^3}=\frac{9}{3^3}=\frac{9}{27}=\frac13.$$

6. 单位法向量：$\mathbf T'(t)=(-\cos t,-\sin t,0)$，$|\mathbf T'|=1$，故
$$\mathbf N(t)=\frac{\mathbf T'}{|\mathbf T'|}=(-\cos t,\;-\sin t,\;0).$$

7. 单位副法向量：$\mathbf B=\mathbf T\times\mathbf N$。$z$ 分量 $=(-\sin t)(-\sin t)-(\cos t)(-\cos t)=\sin^2t+\cos^2t=1$，$x,y$ 分量为 0，故
$$\mathbf B=(0,\;0,\;1).$$

8. 弧长：$s(t)=\int_0^t|\mathbf r'(u)|\,\mathrm du=\int_0^t3\,\mathrm du=3t$。

**答案**：
$$\boxed{\;\mathbf T=(-\sin t,\cos t,0),\quad \kappa=\frac13,\quad \mathbf N=(-\cos t,-\sin t,0),\quad \mathbf B=(0,0,1),\quad s=3t\;}$$

**检查**：$|\mathbf T|=1$ ✓；$\mathbf T\cdot\mathbf N=(-\sin t)(-\cos t)+(\cos t)(-\sin t)=0$ ✓；$\mathbf B\cdot\mathbf T=\mathbf B\cdot\mathbf N=0$ ✓；半径 3 的圆曲率 $1/R=1/3$ ✓。

---

### 变体 1-2（进阶）：平面抛物线

**题目**：设 $\mathbf r(t)=(t,\;t^2,\;0)$。求 $\mathbf T(t)$、$\mathbf N(t)$、$\mathbf B$、$\kappa(t)$，并求 $t=1$ 处 $\kappa$ 的数值。

**和原例题的差别**：原题是三维曲线 $(t,t^2,\frac{2t^3}{3})$，这里把 $z$ 分量去掉，变成平面曲线——叉积只剩 $z$ 分量、挠率为 0，专门练「平面曲线」这个特殊情况。

**解**：

1. $\mathbf r'(t)=(1,\;2t,\;0)$，$|\mathbf r'|=\sqrt{1+4t^2}$，$\mathbf r''(t)=(0,\;2,\;0)$。

2. 单位切向量：
$$\mathbf T(t)=\frac{(1,2t,0)}{\sqrt{1+4t^2}}.$$

3. 叉积：
$$\mathbf r'\times\mathbf r''=(1,2t,0)\times(0,2,0)=(0,\;0,\;2)$$
（$z$ 分量 $=1\cdot2-2t\cdot0=2$），$|\mathbf r'\times\mathbf r''|=2$。

4. 曲率：
$$\kappa(t)=\frac{2}{(1+4t^2)^{3/2}}.$$

5. 单位法向量。先求 $\mathbf T'$：把 $\mathbf T=(1,2t,0)(1+4t^2)^{-1/2}$ 求导，
$$\mathbf T'=(0,2,0)(1+4t^2)^{-1/2}+(1,2t,0)\cdot\left(-\frac12\right)(1+4t^2)^{-3/2}\cdot8t.$$
通分 $(1+4t^2)^{3/2}$：分子 $=(0,2,0)(1+4t^2)+(1,2t,0)(-4t)=(-4t,\;2,\;0)$。所以
$$\mathbf T'=\frac{(-4t,\;2,\;0)}{(1+4t^2)^{3/2}},\qquad |\mathbf T'|=\frac{\sqrt{16t^2+4}}{(1+4t^2)^{3/2}}=\frac{2\sqrt{1+4t^2}}{(1+4t^2)^{3/2}}=\frac{2}{1+4t^2}.$$
故
$$\mathbf N=\frac{\mathbf T'}{|\mathbf T'|}=\frac{(-4t,2,0)/(1+4t^2)^{3/2}}{2/(1+4t^2)}=\frac{(-4t,2,0)}{2\sqrt{1+4t^2}}=\frac{(-2t,\;1,\;0)}{\sqrt{1+4t^2}}.$$

6. 副法向量：$\mathbf B=\mathbf T\times\mathbf N=\dfrac{(1,2t,0)\times(-2t,1,0)}{1+4t^2}=\dfrac{(0,0,1+4t^2)}{1+4t^2}=(0,0,1)$。

7. $t=1$ 处：$|\mathbf r'|=\sqrt5$，$\mathbf r'\times\mathbf r''=(0,0,2)$，
$$\kappa(1)=\frac{2}{(1+4)^{3/2}}=\frac{2}{5^{3/2}}=\frac{2}{5\sqrt5}\approx0.179.$$

**答案**：
$$\boxed{\;\mathbf T=\frac{(1,2t,0)}{\sqrt{1+4t^2}},\quad \mathbf N=\frac{(-2t,1,0)}{\sqrt{1+4t^2}},\quad \mathbf B=(0,0,1),\quad \kappa=\frac{2}{(1+4t^2)^{3/2}},\quad \kappa(1)=\frac{2}{5\sqrt5}\;}$$

**检查**：$t=0$ 时 $\kappa=2$ 是抛物线顶点的曲率 ✓；$\mathbf T\cdot\mathbf N=\frac{-2t+2t}{1+4t^2}=0$ ✓；平面曲线挠率 $\tau=0$ ✓。

---

### 变体 1-3（综合）：三次扭线

**题目**：设 $\mathbf r(t)=(t,\;t^2,\;t^3)$。求 $t=1$ 处的 $\mathbf T$、$\mathbf B$、$\kappa$、$\tau$。

**和原例题的差别**：原题是 $(t,t^2,\frac{2t^3}{3})$ 求一般 $t$；这里用更简洁的系数的三次扭线，只求 $t=1$ 一点，但 $\tau$ 分母要完整算 $|\mathbf r'\times\mathbf r''|^2$。

**解**：

1. 三个导数：
$$\mathbf r'=(1,2t,3t^2),\quad \mathbf r''=(0,2,6t),\quad \mathbf r'''=(0,0,6).$$
在 $t=1$：$\mathbf r'=(1,2,3)$，$\mathbf r''=(0,2,6)$，$\mathbf r'''=(0,0,6)$。

2. 速度大小：$|\mathbf r'|=\sqrt{1+4+9}=\sqrt{14}$。故 $\mathbf T=\dfrac{(1,2,3)}{\sqrt{14}}$。

3. 叉积（三阶行列式，中间项取负）：
$$\mathbf r'\times\mathbf r''=(2\cdot6-3\cdot2,\;-1\cdot6+3\cdot0,\;1\cdot2-2\cdot0)=(6,\;-6,\;2).$$
（$x$ 分量 $y_1z_2-z_1y_2$；$y$ 分量 $-(x_1z_2-z_1x_2)$；$z$ 分量 $x_1y_2-y_1x_2$。）

4. 模与平方：$|\mathbf r'\times\mathbf r''|=\sqrt{36+36+4}=\sqrt{76}=2\sqrt{19}$，$|\mathbf r'\times\mathbf r''|^2=76$。

5. 曲率：$|\mathbf r'|^3=14\sqrt{14}$，
$$\kappa=\frac{|\mathbf r'\times\mathbf r''|}{|\mathbf r'|^3}=\frac{2\sqrt{19}}{14\sqrt{14}}=\frac{\sqrt{19}}{7\sqrt{14}}\approx0.166.$$

6. 挠率：
$$\tau=\frac{(\mathbf r'\times\mathbf r'')\cdot\mathbf r'''}{|\mathbf r'\times\mathbf r''|^2}=\frac{6\cdot0+(-6)\cdot0+2\cdot6}{76}=\frac{12}{76}=\frac{3}{19}\approx0.158.$$

7. 副法向量：
$$\mathbf B=\frac{\mathbf r'\times\mathbf r''}{|\mathbf r'\times\mathbf r''|}=\frac{(6,-6,2)}{2\sqrt{19}}=\frac{(3,-3,1)}{\sqrt{19}}.$$

**答案**：
$$\boxed{\;\mathbf T=\frac{(1,2,3)}{\sqrt{14}},\quad \mathbf B=\frac{(3,-3,1)}{\sqrt{19}},\quad \kappa=\frac{\sqrt{19}}{7\sqrt{14}}\approx0.166,\quad \tau=\frac{3}{19}\approx0.158\;}$$

**检查**：$\mathbf T\cdot\mathbf B=\frac{3-6+3}{\sqrt{14}\sqrt{19}}=0$ ✓；$\mathbf T$、$\mathbf B$ 均为单位向量：$1+4+9=14$、$9+9+1=19$ ✓。

---

## 题型 2：格林定理求 Flux 与 Circulation

**模板回顾**：circulation $\oint_C P\,dx+Q\,dy=\iint_R(Q_x-P_y)\,dA$；flux $\oint_C\mathbf F\cdot\mathbf n\,ds=\iint_R(P_x+Q_y)\,dA$；三维用 Stokes（$\oint\mathbf F\cdot d\mathbf r=\iint(\nabla\times\mathbf F)\cdot\mathbf n\,dS$）或 Divergence（$\iint\mathbf F\cdot\mathbf n\,dS=\iiint\nabla\cdot\mathbf F\,dV$）。

### 变体 2-1（基础）：同时求环量与流量

**题目**：设 $\mathbf F(x,y)=(x+2y,\;3x-y)$，$C$ 是圆周 $x^2+y^2=9$，取逆时针方向。分别求沿 $C$ 的环量 $\oint_C\mathbf F\cdot d\mathbf r$ 与穿过 $C$ 的流量 $\oint_C\mathbf F\cdot\mathbf n\,ds$。

**和原例题的差别**：原“易”题只算 flux 且被积函数是多项式；这题同一向量场同时求 circulation 和 flux，检验你分得清两个被积函数（$Q_x-P_y$ 与 $P_x+Q_y$）。

**解**：

1. 写出分量：$P=x+2y$，$Q=3x-y$；区域 $R$ 是圆盘 $x^2+y^2\le9$，面积 $\pi\cdot3^2=9\pi$。

2. 算四个偏导：
$$P_x=1,\quad P_y=2,\quad Q_x=3,\quad Q_y=-1.$$

3. 环量（circulation）：$Q_x-P_y=3-2=1$，
$$\oint_C\mathbf F\cdot d\mathbf r=\iint_R(Q_x-P_y)\,dA=\iint_R1\,dA=\text{面积}=9\pi.$$

4. 流量（flux）：$P_x+Q_y=1+(-1)=0$，
$$\oint_C\mathbf F\cdot\mathbf n\,ds=\iint_R(P_x+Q_y)\,dA=\iint_R0\,dA=0.$$

**答案**：
$$\boxed{\;\text{环量}=9\pi,\qquad \text{流量}=0\;}$$

**检查**：环量也可直接参数化 $x=3\cos t$、$y=3\sin t$ 验证被积函数 $P\frac{dx}{dt}+Q\frac{dy}{dt}$ 积分得 $9\pi$ ✓；流量被积函数 $P_x+Q_y\equiv0$ 说明场无源无汇 ✓。

---

### 变体 2-2（进阶）：抛物线与直线围成的区域

**题目**：设 $\mathbf F(x,y)=(x^2+y,\;xy)$。区域 $R$ 由 $y=x^2$ 与 $y=4$ 围成，$C$ 是 $R$ 的边界取逆时针方向。用格林定理求沿 $C$ 的环量。

**和原例题的差别**：原题是三角形/圆盘，这里边界一段是抛物线，二重积分需要分上下限 $y$ 从 $x^2$ 到 4、$x$ 从 $-2$ 到 $2$。

**解**：

1. 认型：求环量 → circulation 形式，被积函数 $Q_x-P_y$。这里 $P=x^2+y$，$Q=xy$，故
$$Q_x=\frac{\partial(xy)}{\partial x}=y,\qquad P_y=\frac{\partial(x^2+y)}{\partial y}=1,\qquad Q_x-P_y=y-1.$$

2. 写区域：抛物线与 $y=4$ 交点满足 $x^2=4$，即 $x=\pm2$，故
$$R=\{(x,y):-2\le x\le2,\ x^2\le y\le4\}.$$

3. 化二重积分：
$$\oint_C P\,dx+Q\,dy=\iint_R(y-1)\,dA=\int_{-2}^{2}\int_{x^2}^{4}(y-1)\,dy\,dx.$$

4. 先算内层积分（对 $y$）：
$$\int_{x^2}^{4}(y-1)\,dy=\left[\frac{y^2}{2}-y\right]_{x^2}^{4}=\left(8-4\right)-\left(\frac{x^4}{2}-x^2\right)=4-\frac{x^4}{2}+x^2.$$

5. 再对 $x$ 积分：
$$\int_{-2}^{2}\left(4+x^2-\frac{x^4}{2}\right)dx=4\int_{-2}^{2}dx+\int_{-2}^{2}x^2\,dx-\frac12\int_{-2}^{2}x^4\,dx$$
$$=4\cdot4+\frac{2\cdot2^3}{3}-\frac12\cdot\frac{2\cdot2^5}{5}=16+\frac{16}{3}-\frac{32}{5}.$$
通分 15：
$$16+\frac{16}{3}-\frac{32}{5}=\frac{240+80-96}{15}=\frac{224}{15}\approx14.93.$$

**答案**：
$$\boxed{\;\oint_C\mathbf F\cdot d\mathbf r=\frac{224}{15}\;}$$

**检查**：用「面积分项」快速核对——$\iint_R y\,dA=\frac{128}{5}$、面积 $=\frac{32}{3}$，差 $\frac{128}{5}-\frac{32}{3}=\frac{384-160}{15}=\frac{224}{15}$ ✓。

---

### 变体 2-3（综合）：三维散度定理

**题目**：设 $\mathbf F(x,y,z)=(x^3,\;y^3,\;z^3)$，$S$ 是球面 $x^2+y^2+z^2=R^2$（$R>0$），取外法向。用散度定理求 $\displaystyle\iint_S\mathbf F\cdot\mathbf n\,dS$（先用 $R$ 表示，最后令 $R=1$ 给出数值）。

**和原例题的差别**：原三维题是 Stokes 定理（平面三角形边界）；这里换 Divergence 定理、封闭球面，练习 $\nabla\cdot\mathbf F$ 和三重积分。

**解**：

1. 认型：封闭曲面 + 外法向 → Divergence 定理：
$$\iint_S\mathbf F\cdot\mathbf n\,dS=\iiint_V\nabla\cdot\mathbf F\,dV,\qquad V:\ x^2+y^2+z^2\le R^2.$$

2. 算散度：
$$\nabla\cdot\mathbf F=\frac{\partial(x^3)}{\partial x}+\frac{\partial(y^3)}{\partial y}+\frac{\partial(z^3)}{\partial z}=3x^2+3y^2+3z^2=3r^2.$$

3. 球坐标：$x=r\sin\theta\cos\phi$、$y=r\sin\theta\sin\phi$、$z=r\cos\theta$，$dV=r^2\sin\theta\,dr\,d\theta\,d\phi$，$0\le r\le R$、$0\le\theta\le\pi$、$0\le\phi\le2\pi$。

4. 积分：
$$\iiint_V3r^2\,dV=3\int_0^{2\pi}d\phi\int_0^{\pi}\sin\theta\,d\theta\int_0^R r^2\cdot r^2\,dr$$
$$=3\cdot(2\pi)\cdot\big[-\cos\theta\big]_0^{\pi}\cdot\frac{R^5}{5}=3\cdot2\pi\cdot2\cdot\frac{R^5}{5}=\frac{12\pi R^5}{5}.$$

5. 令 $R=1$：$\dfrac{12\pi}{5}$。

**答案**：
$$\boxed{\;\iint_S\mathbf F\cdot\mathbf n\,dS=\frac{12\pi R^5}{5},\qquad R=1\ \text{时为}\ \frac{12\pi}{5}\;}$$

**检查**：量纲上 $F=O(R^3)$、$dS=O(R^2)$ → $O(R^5)$ ✓；$R=1$ 时数值约 7.54。

---

## 题型 3：用格林函数解二阶 ODE

**模板回顾**：齐次两解 $y_1,y_2$ → $W=y_1y_2'-y_1'y_2$ → $G=\dfrac{y_1(t)y_2(x)-y_1(x)y_2(t)}{W(t)}$（$t<x$）→ $y_p=\int_{x_0}^xG(x,t)f(t)\,dt$ → $y=y_c+y_p$ 用初值定常数。

### 变体 3-1（基础）：双曲型

**题目**：用格林函数求初值问题
$$y''-y=1,\qquad y(0)=0,\quad y'(0)=0.$$

**和原例题的差别**：原题是 $y''+y=1$（三角型齐次解），这里换成 $y''-y=1$（指数/双曲型），格林函数变成 $\sinh(x-t)$。

**解**：

1. 齐次方程 $y''-y=0$：特征方程 $r^2-1=0$，$r=\pm1$，取
$$y_1(x)=e^x,\qquad y_2(x)=e^{-x}.$$

2. 朗斯基行列式（把 $x$ 换成 $t$）：
$$W(t)=y_1(t)y_2'(t)-y_1'(t)y_2(t)=e^t(-e^{-t})-e^t(e^{-t})=-1-1=-2.$$

3. 格林函数：
$$G(x,t)=\frac{y_1(t)y_2(x)-y_1(x)y_2(t)}{W(t)}=\frac{e^t e^{-x}-e^x e^{-t}}{-2}=\frac{e^{x-t}-e^{t-x}}{2}=\sinh(x-t).$$

4. 特解：
$$y_p(x)=\int_0^xG(x,t)\cdot1\,dt=\int_0^x\sinh(x-t)\,dt.$$
令 $u=x-t$，$du=-dt$，$t=0\to u=x$，$t=x\to u=0$：
$$y_p=\int_x^0\sinh u\,(-du)=\int_0^x\sinh u\,du=\big[\cosh u\big]_0^x=\cosh x-1.$$

5. 加齐次解并用初值：
$$y=C_1e^x+C_2e^{-x}+\cosh x-1.$$
$y(0)=C_1+C_2+0=C_1+C_2=0$；$y'=C_1e^x-C_2e^{-x}+\sinh x$，$y'(0)=C_1-C_2=0$。解得 $C_1=C_2=0$。

**答案**：
$$\boxed{\;y=\cosh x-1\;}$$

**检查**：$y'=\sinh x$，$y''=\cosh x$，$y''-y=\cosh x-(\cosh x-1)=1$ ✓；$y(0)=0$ ✓；$y'(0)=0$ ✓。

---

### 变体 3-2（进阶）：重根型

**题目**：用格林函数求初值问题
$$y''-2y'+y=e^{2x},\qquad y(0)=0,\quad y'(0)=0.$$

**和原例题的差别**：原题是单根（$y''+y$）；这里是重根 $(r-1)^2=0$，齐次解是 $e^x$ 与 $xe^x$，格林函数里出现 $(x-t)e^{x-t}$。

**解**：

1. 齐次方程 $y''-2y'+y=0$：特征方程 $r^2-2r+1=(r-1)^2=0$，重根 $r=1$，两解
$$y_1(x)=e^x,\qquad y_2(x)=xe^x.$$

2. Wronskian：
$$W(t)=e^t\cdot(e^t+te^t)-e^t\cdot(te^t)=e^{2t}+te^{2t}-te^{2t}=e^{2t}.$$

3. 格林函数：
$$G(x,t)=\frac{e^t\cdot xe^x-e^x\cdot te^t}{e^{2t}}=\frac{(x-t)e^{x+t}}{e^{2t}}=(x-t)e^{x-t}.$$

4. 特解（$f(t)=e^{2t}$）：
$$y_p(x)=\int_0^x(x-t)e^{x-t}e^{2t}\,dt=e^x\int_0^x(x-t)e^{t}\,dt.$$
先算 $\int_0^x(x-t)e^t\,dt=\int_0^x xe^t\,dt-\int_0^x te^t\,dt$：
$$\int_0^xe^t\,dt=e^x-1;\qquad \int_0^xte^t\,dt=\big[te^t-e^t\big]_0^x=xe^x-e^x+1.$$
相减：
$$\int_0^x(x-t)e^t\,dt=x(e^x-1)-(xe^x-e^x+1)=e^x-1-x.$$
所以
$$y_p=e^x(e^x-1-x)=e^{2x}-(1+x)e^x.$$

5. 初值：$y_p(0)=1-1=0$ ✓；$y_p'=2e^{2x}-e^x-(1+x)e^x=2e^{2x}-(2+x)e^x$，$y_p'(0)=2-2=0$ ✓。故齐次部分取 0：
$$y=y_p.$$

**答案**：
$$\boxed{\;y=e^{2x}-(1+x)e^x\;}$$

**检查**：$(1+x)e^x$ 是齐次解（重根型 $C_1e^x+C_2xe^x$），故只需验证 $e^{2x}$：$y''-2y'+y=4e^{2x}-4e^{2x}+e^{2x}=e^{2x}$ ✓。

---

### 变体 3-3（综合）：共振型

**题目**：用格林函数求初值问题
$$y''+4y=3\cos2x,\qquad y(0)=0,\quad y'(0)=0.$$

**和原例题的差别**：原题是 $y''+y=\cos x$（共振）且初值 $y'(0)$ 非零；这里是频率 2 的共振、右端带系数 3、初值全零，答案出现 $x\sin2x$。

**解**：

1. 齐次 $y''+4y=0$：特征方程 $r^2+4=0$，$r=\pm2i$，取
$$y_1(x)=\cos2x,\qquad y_2(x)=\sin2x.$$

2. Wronskian：
$$W(t)=\cos2t\cdot2\cos2t-(-2\sin2t)\cdot\sin2t=2(\cos^22t+\sin^22t)=2.$$

3. 格林函数：
$$G(x,t)=\frac{\cos2t\sin2x-\cos2x\sin2t}{2}=\frac{\sin(2x-2t)}{2}.$$

4. 特解（$f(t)=3\cos2t$）：
$$y_p(x)=\int_0^x\frac{\sin2(x-t)}{2}\cdot3\cos2t\,dt=\frac32\int_0^x\sin(2x-2t)\cos2t\,dt.$$
积化和差：$\sin(2x-2t)\cos2t=\frac12[\sin2x+\sin(2x-4t)]$。
于是
$$y_p=\frac32\cdot\frac12\left[\int_0^x\sin2x\,dt+\int_0^x\sin(2x-4t)\,dt\right]$$
$$=\frac34\left[x\sin2x+\left(\frac{\cos(2x-4t)}{4}\right)_0^x\right].$$
代上下限：$t=x$ 得 $\cos(-2x)/4=\cos2x/4$；$t=0$ 得 $\cos2x/4$；差为 0。所以
$$y_p=\frac34x\sin2x.$$

5. 初值：$y_p(0)=0$ ✓；$y_p'=\frac34\sin2x+\frac32x\cos2x$，$y_p'(0)=0$ ✓。齐次部分为 0。

**答案**：
$$\boxed{\;y=\frac34x\sin2x\;}$$

**检查**：$y''=\frac34\cdot2\cos2x-\frac34\cdot4x\sin2x= \frac32\cos2x-3x\sin2x$，$y''+4y=\frac32\cos2x-3x\sin2x+3x\sin2x=\frac32\cos2x$？等一下——右端是 $3\cos2x$，这里算出 $\frac32$，不对！重新检查导数与前面的系数。

重算：$y=\frac34x\sin2x$。
$y'=\frac34\sin2x+\frac34x\cdot2\cos2x=\frac34\sin2x+\frac32x\cos2x$。
$y''=\frac34\cdot2\cos2x+\frac32\cos2x+\frac32x\cdot(-2\sin2x)=\frac32\cos2x+\frac32\cos2x-3x\sin2x=3\cos2x-3x\sin2x$。
$y''+4y=3\cos2x-3x\sin2x+3x\sin2x=3\cos2x$ ✓。我前面漏了一个 $\frac32\cos2x$ 项（$\frac34\sin2x$ 的导数是 $\frac32\cos2x$，$\frac32x\cos2x$ 的导数还有 $\frac32\cos2x$）。检查正确。

---

## 题型 4：傅里叶级数

**模板回顾**：周期 $2L$：$a_0=\frac1{2L}\int_{-L}^{L}f$，$a_n=\frac1L\int_{-L}^{L}f\cos\frac{n\pi x}{L}$，$b_n=\frac1L\int_{-L}^{L}f\sin\frac{n\pi x}{L}$。先判奇偶，能省一半。

### 变体 4-1（基础）：绝对值函数

**题目**：设 $f(x)=|x|$，$-\pi<x<\pi$，以 $2\pi$ 为周期延拓。求它的傅里叶级数。

**和原例题的差别**：原题 $x^2$ 是偶函数但要算 $a_n$ 含 $x^2$ 分部积分；这里 $|x|$ 是偶函数、一次分部积分即可，且 $x=0$ 处不光滑但级数仍收敛。

**解**：

1. 判奇偶：$f(-x)=|-x|=|x|=f(x)$，偶函数 → $b_n=0$；只需 $a_0$、$a_n$。

2. 常数项（按本课约定 $a_0=\frac1{2\pi}\int_{-\pi}^{\pi}f\,dx$）：
$$a_0=\frac1{2\pi}\int_{-\pi}^{\pi}|x|\,dx=\frac1{2\pi}\cdot2\int_0^{\pi}x\,dx=\frac1{\pi}\cdot\frac{\pi^2}{2}=\frac{\pi}{2}.$$

3. $a_n$：偶函数，
$$a_n=\frac1{\pi}\int_{-\pi}^{\pi}|x|\cos nx\,dx=\frac2{\pi}\int_0^{\pi}x\cos nx\,dx.$$
先算 $\int_0^{\pi}x\cos nx\,dx$（分部积分，$u=x$，$dv=\cos nx\,dx$，$v=\frac{\sin nx}{n}$）：
$$\int_0^{\pi}x\cos nx\,dx=\left[\frac{x\sin nx}{n}\right]_0^{\pi}-\frac1n\int_0^{\pi}\sin nx\,dx=0-\frac1n\left[-\frac{\cos nx}{n}\right]_0^{\pi}=\frac{\cos n\pi-1}{n^2}=\frac{(-1)^n-1}{n^2}.$$
所以
$$a_n=\frac2{\pi}\cdot\frac{(-1)^n-1}{n^2}=\frac{2((-1)^n-1)}{\pi n^2}.$$
$n$ 偶时 $(-1)^n-1=0$ → $a_n=0$；$n$ 奇时 $(-1)^n-1=-2$ → $a_n=-\dfrac{4}{\pi n^2}$。

4. 级数：
$$|x|=\frac{\pi}{2}-\frac{4}{\pi}\sum_{k=0}^{\infty}\frac{\cos(2k+1)x}{(2k+1)^2}.$$

**答案**：
$$\boxed{\;|x|=\frac{\pi}{2}-\frac{4}{\pi}\left(\cos x+\frac{\cos3x}{3^2}+\frac{\cos5x}{5^2}+\cdots\right)\;}$$

**检查**：$x=0$ 时右边 $\frac{\pi}{2}-\frac{4}{\pi}\sum_{k\ge0}\frac1{(2k+1)^2}=\frac{\pi}{2}-\frac{4}{\pi}\cdot\frac{\pi^2}{8}=0=|0|$ ✓；级数在 $x=0$ 收敛到 0，在 $x=\pi$ 收敛到 $\pi$ ✓。

---

### 变体 4-2（进阶）：半幅余弦级数

**题目**：设 $f(x)=x$，$0<x<2$。把它展开成**余弦级数**（作偶延拓），并说明等式成立的范围。

**和原例题的差别**：原题正弦级数用 $L=\pi$ 且 $f$ 是二次；这里换成长度 $L=2$（公式里要出现 $\frac{n\pi x}{2}$），并要求偶延拓的余弦级数、$a_0$ 公式是 $\frac1L\int_0^L f$。

**解**：

1. 偶延拓：把 $f(x)=x$（$0<x<2$）偶延拓到 $(-2,0)$，得 $F(x)=|x|$（$-2<x<2$），再以 $2L=4$ 周期延拓。$F$ 偶 → $b_n=0$，只算 $a_0$、$a_n$。

2. 系数公式（$L=2$）：
$$a_0=\frac1{2L}\int_{-L}^{L}f\,dx=\frac1L\int_0^L f\,dx=\frac12\int_0^2x\,dx=\frac12\cdot2=1.$$
$$a_n=\frac1L\int_{-L}^{L}F(x)\cos\frac{n\pi x}{L}\,dx=\frac2L\int_0^L f(x)\cos\frac{n\pi x}{L}\,dx=\int_0^2x\cos\frac{n\pi x}{2}\,dx.$$

3. 算积分：记 $k=\frac{n\pi}{2}$，则
$$\int_0^2x\cos kx\,dx=\left[\frac{x\sin kx}{k}+\frac{\cos kx}{k^2}\right]_0^2=\frac{2\sin2k}{k}+\frac{\cos2k}{k^2}-\frac1{k^2}.$$
$2k=n\pi$，$\sin n\pi=0$，故前两项为 0；$\cos2k=\cos n\pi=(-1)^n$。于是
$$\int_0^2x\cos\frac{n\pi x}{2}\,dx=\frac{(-1)^n-1}{k^2}=\frac{(-1)^n-1}{n^2\pi^2/4}=\frac{4((-1)^n-1)}{n^2\pi^2}=a_n.$$
$n$ 奇：$a_n=\dfrac{-8}{n^2\pi^2}$；$n$ 偶：$a_n=0$。

4. 级数：
$$x=1-\frac{8}{\pi^2}\sum_{k=0}^{\infty}\frac{\cos\frac{(2k+1)\pi x}{2}}{(2k+1)^2},\qquad 0<x<2.$$

**答案**：
$$\boxed{\;x=1-\frac{8}{\pi^2}\left(\cos\frac{\pi x}{2}+\frac{\cos\frac{3\pi x}{2}}{3^2}+\frac{\cos\frac{5\pi x}{2}}{5^2}+\cdots\right),\quad 0\le x\le2\;}$$

**检查**：$x=0$ 得 $1-\frac{8}{\pi^2}\sum_{k\ge0}\frac1{(2k+1)^2}=1-\frac{8}{\pi^2}\cdot\frac{\pi^2}{8}=0$ ✓；$x=2$ 得 $1-\frac{8}{\pi^2}\sum\frac{(-1)^k}{(2k+1)^2}$？$\cos((2k+1)\pi)=-1$，所以 $1+\frac{8}{\pi^2}\cdot\frac{\pi^2}{8}=2$ ✓。（$x=0,2$ 处级数收敛到延拓函数的左右极限平均，仍等于 0、2。）

---

### 变体 4-3（综合）：半幅正弦级数

**题目**：设 $f(x)=x^2$，$0<x<\pi$。把它展开成正弦级数，写出系数 $b_n$ 的通式（区分奇偶 $n$），并说明等式成立的范围。

**和原例题的差别**：原题 $x(\pi-x)$ 一次分部积分后配成对称形式；这里 $x^2$ 要做两次分部积分，而且奇偶 $n$ 的表达式不同，还有一项 $1/n$ 与一项 $1/n^3$ 并存。

**解**：

1. 正弦级数 = 奇延拓到 $(-\pi,0)$ 再 $2\pi$ 周期延拓 → 偶函数项全为零（本课 $a_0=0,a_n=0$），只需
$$b_n=\frac1{\pi}\int_{-\pi}^{\pi}f_{\text{odd}}(x)\sin nx\,dx=\frac{2}{\pi}\int_0^{\pi}x^2\sin nx\,dx.$$

2. 算 $I=\int_0^{\pi}x^2\sin nx\,dx$。第一次分部积分（$u=x^2$，$dv=\sin nx\,dx$，$v=-\cos nx/n$）：
$$I=\left[-\frac{x^2\cos nx}{n}\right]_0^{\pi}+\frac2n\int_0^{\pi}x\cos nx\,dx=-\frac{\pi^2\cos n\pi}{n}+\frac2nJ.$$
其中 $J=\int_0^{\pi}x\cos nx\,dx$。再分部积分：
$$J=\left[\frac{x\sin nx}{n}\right]_0^{\pi}-\frac1n\int_0^{\pi}\sin nx\,dx=0-\frac1n\left[-\frac{\cos nx}{n}\right]_0^{\pi}=\frac{\cos n\pi-1}{n^2}=\frac{(-1)^n-1}{n^2}.$$
代回：
$$I=-\frac{\pi^2(-1)^n}{n}+\frac2n\cdot\frac{(-1)^n-1}{n^2}=-\frac{\pi^2(-1)^n}{n}+\frac{2((-1)^n-1)}{n^3}.$$

3. 乘 $\frac2{\pi}$：
$$b_n=\frac2{\pi}\left[-\frac{\pi^2(-1)^n}{n}+\frac{2((-1)^n-1)}{n^3}\right]=\frac{2\pi(-1)^{n+1}}{n}+\frac{4((-1)^n-1)}{\pi n^3}.$$

4. 区分奇偶：
- $n$ 偶：$(-1)^n=1$，第二项 0；$b_n=\dfrac{2\pi(-1)^{n+1}}{n}=-\dfrac{2\pi}{n}$。
- $n$ 奇：$(-1)^{n+1}=1$，$(-1)^n-1=-2$；$b_n=\dfrac{2\pi}{n}-\dfrac{8}{\pi n^3}=\dfrac{2\pi}{n}\left(1-\dfrac{4}{\pi^2n^2}\right)$。

5. 级数：
$$x^2=\sum_{n=1}^{\infty}b_n\sin nx=\sum_{k=0}^{\infty}\left[\frac{2\pi}{2k+1}-\frac{8}{\pi(2k+1)^3}\right]\sin(2k+1)x-\sum_{k=1}^{\infty}\frac{2\pi}{2k}\sin2kx.$$
（等式在 $0<x<\pi$ 成立；$x=0,\pi$ 处级数收敛到 0，与两端值一致。）

**答案**：
$$\boxed{\;x^2=\sum_{n=1}^{\infty}\left[\frac{2\pi(-1)^{n+1}}{n}+\frac{4((-1)^n-1)}{\pi n^3}\right]\sin nx,\quad 0\le x\le\pi\;}$$

**检查**：取 $x=\frac{\pi}{2}$，数值上 $\sum b_n\sin\frac{n\pi}{2}$ 逼近 $\left(\frac{\pi}{2}\right)^2\approx2.467$——前几项 $b_1=2\pi-\frac8\pi\approx3.74$、$b_3=\frac{2\pi}{3}-\frac{8}{27\pi}\approx2.00$（但 $\sin\frac{3\pi}{2}=-1$）、$b_5\approx1.24$、$b_7\approx0.89$，交错和 $\approx3.74-2.00+1.24-0.89+\cdots\to2.47$ ✓。

---

## 题型 5：分离变量法

**模板回顾**：设 $u=X(x)T(t)$ → 分离为 $X''+\lambda X=0$ 与时间方程 → 三种 $\lambda$ 讨论 → 特征值 $\lambda_n$、特征函数 → 时间解 → 叠加 → 初值定系数。

### 变体 5-1（基础）：绝热边界（Neumann）

**题目**：用分离变量法解
$$u_t=u_{xx},\quad 0<x<\pi,\ t>0;\qquad u_x(0,t)=0,\quad u_x(\pi,t)=0;\qquad u(x,0)=5+2\cos3x.$$

**和原例题的差别**：原题是两端固定（$u(0)=u(\pi)=0$，特征函数 $\sin nx$，$n$ 从 1 开始）；这里两端绝热（$u_x=0$，特征函数 $\cos nx$，$n$ 从 0 开始，并且有常数项 $n=0$）。

**解**：

1. 设 $u=X(x)T(t)$，代入 $u_t=u_{xx}$ 得 $XT'=X''T$，除以 $XT$：$T'/T=X''/X=-\lambda$。于是
$$X''+\lambda X=0,\qquad T'+\lambda T=0.$$

2. 边界条件：$u_x=X'T$，要求对一切 $t$ 有 $u_x(0,t)=u_x(\pi,t)=0$，而 $T\not\equiv0$，故
$$X'(0)=0,\qquad X'(\pi)=0.$$

3. 分三种情况：
   - $\lambda=0$：$X''=0$ → $X=Ax+B$，$X'=A$；$X'(0)=A=0$，剩 $X=B$（常数）——非零解存在，**保留**。
   - $\lambda<0$：写 $\lambda=-\mu^2$（$\mu>0$），$X''-\mu^2X=0$ → $X=Ae^{\mu x}+Be^{-\mu x}$，$X'=\mu(Ae^{\mu x}-Be^{-\mu x})$。$X'(0)=0\to A=B$；$X'(\pi)=\mu A(e^{\mu\pi}-e^{-\mu\pi})=0\to A=0$（因为 $e^{\mu\pi}>e^{-\mu\pi}$）→ 零解，舍去。
   - $\lambda>0$：写 $\lambda=\mu^2$（$\mu>0$），$X=A\cos\mu x+B\sin\mu x$，$X'=-A\mu\sin\mu x+B\mu\cos\mu x$。$X'(0)=B\mu=0\to B=0$；$X'(\pi)=-A\mu\sin\mu\pi=0$，要非零解 $A\ne0$，须 $\sin\mu\pi=0\to\mu=n$（$n=1,2,\dots$）。

4. 于是 $\lambda_n=n^2$（$n=0,1,2,\dots$），$X_n(x)=\cos nx$（$n=0$ 时 $X_0=1$）。

5. 时间方程：$T_n'+n^2T_n=0$ → $T_n=e^{-n^2t}$（$n=0$ 时为常数 1）。叠加：
$$u(x,t)=\sum_{n=0}^{\infty}C_ne^{-n^2t}\cos nx.$$

6. 初值：$t=0$ 时
$$\sum_{n=0}^{\infty}C_n\cos nx=5+2\cos3x.$$
右边已经就是「常数 + cos 3x」的组合，直接读系数：$C_0=5$，$C_3=2$，其余为 0。

（用公式核对：$C_0=\frac1\pi\int_0^\pi f\,dx=5$；$C_n=\frac2\pi\int_0^\pi f\cos nx\,dx$，$n=3$ 得 2，其余 0。）

**答案**：
$$\boxed{\;u(x,t)=5+2e^{-9t}\cos3x\;}$$

**检查**：$t=0$ 得 $5+2\cos3x$ ✓；$u_t=-18e^{-9t}\cos3x$，$u_{xx}=2e^{-9t}(-9)\cos3x=-18e^{-9t}\cos3x$ ✓；$u_x=-6e^{-9t}\sin3x$，在 $x=0,\pi$ 为 0 ✓。

---

### 变体 5-2（进阶）：波动方程 + 一般初位移

**题目**：用分离变量法解
$$u_{tt}=u_{xx},\quad 0<x<\pi,\ t>0;\qquad u(0,t)=u(\pi,t)=0;\qquad u(x,0)=x(\pi-x),\quad u_t(x,0)=0.$$

**和原例题的差别**：原题（5-3）初位移是 $\sin^3x$；这里初位移是多项式 $x(\pi-x)$，要算傅里叶正弦系数，但时间部分是同样的 $\cos nx$ 型（初速度为零）。

**解**：

1. 设 $u=X(x)T(t)$，代入 $u_{tt}=u_{xx}$ 得 $XT''=X''T$，两边除 $XT$：$T''/T=X''/X=-\lambda$，即
$$X''+\lambda X=0,\qquad T''+\lambda T=0.$$

2. 边界 $u(0,t)=u(\pi,t)=0$ → $X(0)=X(\pi)=0$。三种情况（同原题 5-1）：$\lambda=0$、$\lambda<0$ 只有零解，$\lambda>0$ 得 $\lambda_n=n^2$，$X_n(x)=\sin nx$，$n=1,2,\dots$。

3. 时间方程 $T_n''+n^2T_n=0$ → $T_n(t)=A_n\cos nt+B_n\sin nt$。

4. 叠加：
$$u(x,t)=\sum_{n=1}^{\infty}\left(A_n\cos nt+B_n\sin nt\right)\sin nx.$$

5. 初速度：$u_t=\sum_n\left(-nA_n\sin nt+nB_n\cos nt\right)\sin nx$，$u_t(x,0)=\sum_nnB_n\sin nx=0$，故 $B_n=0$。

6. 初位移：$u(x,0)\Rightarrow\sum_{n=1}^{\infty}A_n\sin nx=x(\pi-x)$。用正弦系数公式（$L=\pi$）：
$$A_n=\frac2\pi\int_0^\pi x(\pi-x)\sin nx\,dx.$$
计算：$\int_0^\pi x(\pi-x)\sin nx\,dx=\pi\int_0^\pi x\sin nx\,dx-\int_0^\pi x^2\sin nx\,dx$。
已知（也可现场算）：
$$\int_0^\pi x\sin nx\,dx=\frac{\pi(-1)^{n+1}}{n},\qquad \int_0^\pi x^2\sin nx\,dx=-\frac{\pi^2(-1)^n}{n}+\frac{2((-1)^n-1)}{n^3}.$$
代入：
$$\int_0^\pi x(\pi-x)\sin nx\,dx=\pi\cdot\frac{\pi(-1)^{n+1}}{n}+\frac{\pi^2(-1)^n}{n}-\frac{2((-1)^n-1)}{n^3}.$$
前两项：$\pi^2\cdot\big[(-1)^{n+1}+(-1)^n\big]/n=0$。剩
$$=-\frac{2((-1)^n-1)}{n^3}=\frac{2(1-(-1)^n)}{n^3}.$$
故
$$A_n=\frac2\pi\cdot\frac{2(1-(-1)^n)}{n^3}=\frac{4(1-(-1)^n)}{\pi n^3}.$$
$n$ 偶时 $A_n=0$；$n=2k+1$ 时 $A_n=\dfrac{8}{\pi(2k+1)^3}$。

7. 级数：
$$u(x,t)=\sum_{k=0}^{\infty}\frac{8}{\pi(2k+1)^3}\cos\big((2k+1)t\big)\sin\big((2k+1)x\big).$$

**答案**：
$$\boxed{\;u(x,t)=\frac8\pi\sum_{k=0}^{\infty}\frac{\cos((2k+1)t)\sin((2k+1)x)}{(2k+1)^3}\;}$$

**检查**：$t=0$ 时就是 $x(\pi-x)$ 的正弦级数（见 4-3 的结果）✓；每项 $\sin((2k+1)x)$ 满足两端为零 ✓；时间项 $\cos$ 说明初速度为 0 ✓；$u_{tt}=-(2k+1)^2u$ 项与 $u_{xx}=-(2k+1)^2$ 项相同 ✓。

---

### 变体 5-3（综合）：二维拉普拉斯方程

**题目**：用分离变量法解矩形区域的拉普拉斯方程
$$u_{xx}+u_{yy}=0,\quad 0<x<1,\ 0<y<1,$$
边界条件
$$u(0,y)=0,\quad u(1,y)=0,\quad u(x,0)=0,\quad u(x,1)=\sin\pi x.$$

**和原例题的差别**：原题是含时间的热/波方程；这里是没有时间项的稳态方程，但分离变量流程完全一样（分离出两个 ODE，边界定特征值），且 $y$ 方向解出来是 $\sinh$ 不是 $\sin$。

**解**：

1. 设 $u(x,y)=X(x)Y(y)$，代入：
$$X''Y+XY''=0\quad\Longrightarrow\quad\frac{X''}{X}=-\frac{Y''}{Y}.$$
左边只含 $x$，右边只含 $y$，故等于常数，记作 $-\lambda$：
$$X''+\lambda X=0,\qquad Y''-\lambda Y=0.$$

2. $x$ 方向边界：$u(0,y)=X(0)Y(y)=0$、$u(1,y)=X(1)Y(y)=0$ → $X(0)=X(1)=0$。与 5-1/5-2 同样的三种情况讨论：$\lambda=0$、$\lambda<0$ 只有零解；$\lambda>0$ 时
$$X=A\cos\mu x+B\sin\mu x,\quad X(0)=A=0,\quad X(1)=B\sin\mu=0\Rightarrow\mu=n\pi.$$
所以
$$\lambda_n=n^2\pi^2,\qquad X_n(x)=\sin n\pi x,\qquad n=1,2,\dots$$

3. $y$ 方向方程：$Y''-\lambda_nY=0$，即 $Y''-n^2\pi^2Y=0$，特征根 $\pm n\pi$，通解
$$Y_n(y)=C_ne^{n\pi y}+D_ne^{-n\pi y}.$$
边界 $u(x,0)=0$ → $Y(0)=0$ → $C_n+D_n=0$ → $D_n=-C_n$：
$$Y_n(y)=C_n(e^{n\pi y}-e^{-n\pi y})=2C_n\sinh(n\pi y).$$
（注意：这里 $\lambda>0$ 使 $Y$ 方程是 $Y''-\lambda Y=0$，解是双曲函数，不是 $\cos/\sin$。）

4. 叠加（把 $2C_n$ 记为 $D_n$）：
$$u(x,y)=\sum_{n=1}^{\infty}D_n\sinh(n\pi y)\sin(n\pi x).$$

5. 用 $u(x,1)=\sin\pi x$：
$$\sum_{n=1}^{\infty}D_n\sinh(n\pi)\sin(n\pi x)=\sin\pi x.$$
右边只有 $n=1$ 的正弦项，系数为 1；故
$$D_1\sinh\pi=1\Rightarrow D_1=\frac1{\sinh\pi},\qquad D_n=0\ (n\ge2).$$

**答案**：
$$\boxed{\;u(x,y)=\frac{\sinh(\pi y)}{\sinh\pi}\sin(\pi x)\;}$$

**检查**：$u(x,0)=\frac{\sinh0}{\sinh\pi}\sin\pi x=0$ ✓；$u(x,1)=\sin\pi x$ ✓；$u(0,y)=u(1,y)=0$ ✓；$u_{yy}=\pi^2u$，$u_{xx}=-\pi^2u$，和为零 ✓。

---

## 题型 6：D'Alembert 解

**模板回顾**：$u_{tt}=c^2u_{xx}$ → $u=\frac12[\varphi(x-ct)+\varphi(x+ct)]+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(s)\,ds$。半直线用奇/偶延拓。

### 变体 6-1（基础）：波速为 3

**题目**：解
$$u_{tt}=9u_{xx},\quad -\infty<x<\infty,\ t>0;\qquad u(x,0)=0,\quad u_t(x,0)=\sin x.$$

**和原例题的差别**：原题 6-2 是 $c=1$ 且两项都非零；这里 $c^2=9$（$c=3$）、只有初速度项，系数 $1/(2c)=1/6$ 是关键。

**解**：

1. 认型：$u_{tt}=c^2u_{xx}$ 配 $c^2=9$，取 $c=3$；无边界条件、无限长 → D'Alembert 公式。$\varphi(x)=0$、$\psi(x)=\sin x$，所以
$$u(x,t)=0+\frac{1}{2\cdot3}\int_{x-3t}^{x+3t}\sin s\,ds.$$

2. 求原函数：$\int\sin s\,ds=-\cos s$。代入上下限：
$$\int_{x-3t}^{x+3t}\sin s\,ds=-\cos(x+3t)-(-\cos(x-3t))=\cos(x-3t)-\cos(x+3t).$$

3. 用差化积公式 $\cos A-\cos B=-2\sin\frac{A+B}{2}\sin\frac{A-B}{2}$，取 $A=x-3t$、$B=x+3t$：$\frac{A+B}{2}=x$，$\frac{A-B}{2}=-3t$。故
$$\cos(x-3t)-\cos(x+3t)=-2\sin x\sin(-3t)=2\sin x\sin3t.$$

4. 乘上 $\frac{1}{6}$：
$$u(x,t)=\frac16\cdot2\sin x\sin3t=\frac13\sin x\sin3t.$$

**答案**：
$$\boxed{\;u(x,t)=\frac13\sin x\sin3t\;}$$

**检查**：$t=0$ 时 $u=0=\varphi$ ✓；$u_t=\frac13\sin x\cdot3\cos3t=\sin x\cos3t$，$t=0$ 得 $\sin x=\psi$ ✓；$u_{tt}=\frac13\sin x\cdot(-9)\sin3t=-3\sin x\sin3t$，$9u_{xx}=9\cdot\frac13(-\sin x)\sin3t=-3\sin x\sin3t$ ✓。

---

### 变体 6-2（进阶）：多项式初值

**题目**：解
$$u_{tt}=u_{xx},\quad -\infty<x<\infty,\ t>0;\qquad u(x,0)=x^2,\quad u_t(x,0)=2x.$$

**和原例题的差别**：原题 6-2 用的三角函数、初速度 $\cos x$；这里初位移初速度都是多项式，算完发现两项合并成一个左行波 $(x+t)^2$，检验是否漏项。

**解**：

1. $c=1$，$\varphi(x)=x^2$，$\psi(x)=2x$，公式
$$u(x,t)=\frac12\left[(x-t)^2+(x+t)^2\right]+\frac{1}{2\cdot1}\int_{x-t}^{x+t}2s\,ds.$$

2. 初位移项：
$$\frac12\left[(x-t)^2+(x+t)^2\right]=\frac12\left[(x^2-2xt+t^2)+(x^2+2xt+t^2)\right]=x^2+t^2.$$

3. 初速度项：
$$\frac12\int_{x-t}^{x+t}2s\,ds=\frac12\left[s^2\right]_{x-t}^{x+t}=\frac12\left[(x+t)^2-(x-t)^2\right]=\frac12\cdot4xt=2xt.$$

4. 两项相加：
$$u=x^2+t^2+2xt=(x+t)^2.$$

**答案**：
$$\boxed{\;u(x,t)=(x+t)^2\;}$$

**检查**：$t=0$ 得 $x^2$ ✓；$u_t=2(x+t)$，$t=0$ 得 $2x$ ✓；$u_{tt}=2$，$u_{xx}=2$ ✓。

---

### 变体 6-3（综合）：半直线 + 奇延拓

**题目**：在半直线 $x>0$ 上解
$$u_{tt}=u_{xx},\quad x>0,\ t>0;\qquad u(0,t)=0;\qquad u(x,0)=\begin{cases}x,&0<x<1,\\[2pt]0,&x\ge1,\end{cases}\qquad u_t(x,0)=0.$$

**和原例题的差别**：原题 6-3 是整个实轴上的分段初速度；这里是半直线、要先用**奇延拓**处理固定边界 $u(0,t)=0$，再代 D'Alembert 公式，最后按区域写答案。

**解**：

1. 造奇延拓：设初位移为 $\varphi(x)$（$x>0$），定义
$$\Phi(x)=\begin{cases}\varphi(x),&x>0,\\[2pt]-\varphi(-x),&x<0.\end{cases}$$
对 $-1<x<0$：$-x\in(0,1)$，$\varphi(-x)=-x$，故 $\Phi(x)=-(-x)=x$。对 $x\le-1$：$\Phi(x)=0$。对 $x\ge1$：$\Phi(x)=0$。所以
$$\Phi(x)=\begin{cases}x,&|x|<1,\\[2pt]0,&|x|\ge1.\end{cases}$$

2. 延拓后的整直线问题初速度为零，D'Alembert 公式：
$$u^*(x,t)=\frac12\left[\Phi(x-t)+\Phi(x+t)\right].$$

3. 原问题 $x>0$ 的解就是 $u(x,t)=u^*(x,t)$（$x>0$）。因为 $\Phi$ 奇函数，$\Phi(-t)+\Phi(t)=0$，自动满足 $u^*(0,t)=0$。

4. 把 $\Phi$ 的具体值代进去（$x>0$、$t\ge0$）：
$$u(x,t)=\frac12\left[(x-t)\,I(|x-t|<1)+(x+t)\,I(x+t<1)\right],$$
其中 $I(\cdot)$ 为示性函数（条件成立取 1，否则取 0）。

5. 整理成常见分段形式：
   - 若 $x+t<1$（等价于 $t<1-x$，要求 $x<1$）：$|x-t|<x+t<1$，两项都有效 → $u=\frac12[(x-t)+(x+t)]=x$（弦还没感觉到边界，保持原形）；
   - 若 $x+t\ge1$ 且 $|x-t|<1$：第二项失效、第一项保留 → $u=\frac{x-t}{2}$；
   - 若 $|x-t|\ge1$：两项都为 0 → $u=0$。

**答案**：
$$\boxed{\;u(x,t)=\begin{cases}x,&x+t<1,\\[2pt]\dfrac{x-t}{2},&x+t\ge1,\ |x-t|<1,\\[2pt]0,&|x-t|\ge1,\end{cases}\qquad x>0,\ t\ge0\;}$$

**检查**：$t=0$ 时 $x<1$ 落在第一段得 $u=x$，$x\ge1$ 落在第三段得 $u=0$ ✓；$x=0$ 时第一段得 0、其余条件检查也给出 0，边界 $u(0,t)=0$ ✓；每段都是一次式，$u_{tt}=u_{xx}=0$ ✓。

---

## 题型 7：Duhamel 原理（非齐次扩散方程）

**模板回顾**：$u_t-\kappa u_{xx}=f$ 的解 = 初值项 $\int S(x-y,t)\varphi(y)\,dy$ + 源项 $\int_0^t\int S(x-y,t-s)f(y,s)\,dy\,ds$，其中 $S(x,t)=\dfrac{1}{\sqrt{4\pi\kappa t}}e^{-x^2/(4\kappa t)}$。

### 变体 7-1（基础）：常源项

**题目**：解
$$u_t-u_{xx}=1,\qquad -\infty<x<\infty,\ t>0,\qquad u(x,0)=0.$$

**和原例题的差别**：原题 7-1 源项是 $e^{-t}$；这里换成常数 1，热核的空间积分为 1，直接得到 $u=t$，是理解 Duhamel 最干净的例子。

**解**：

1. 类型：$\kappa=1$，热核 $S(x,t)=\dfrac{1}{\sqrt{4\pi t}}e^{-x^2/(4t)}$。初值 $\varphi\equiv0$，初值项为 0。

2. 源项：
$$u(x,t)=\int_0^t\int_{-\infty}^{\infty}S(x-y,t-s)\cdot1\,dy\,ds.$$
记 $\tau=t-s$，先算内层：令 $z=x-y$，$dy=-dz$，
$$\int_{-\infty}^{\infty}\frac{1}{\sqrt{4\pi\tau}}e^{-z^2/(4\tau)}\,dz=1$$
（高斯积分；热核归一化）。所以被积函数对 $y$ 积完得 1。

3. 外层对 $s$ 积分：
$$u(x,t)=\int_0^t1\,ds=t.$$

**答案**：
$$\boxed{\;u(x,t)=t\;}$$

**检查**：$u_t=1$，$u_{xx}=0$，$u_t-u_{xx}=1$ ✓；$t=0$ 得 0 ✓。

---

### 变体 7-2（进阶）：源项有空间结构 + 非零初值

**题目**：解
$$u_t-u_{xx}=e^{-2t}\sin x,\qquad -\infty<x<\infty,\ t>0,\qquad u(x,0)=3\sin x.$$

**和原例题的差别**：原题 7-2 初值为 0；这里初值非零，要**两项都算**再相加——这是考试最容易只写一半的地方。

**解**：

1. $\kappa=1$，热核 $S(x,t)=\frac{1}{\sqrt{4\pi t}}e^{-x^2/(4t)}$。

2. 先记一个反复用到的高斯积分（$k$ 为常数）：
$$\int_{-\infty}^{\infty}S(z,\tau)\cos(kz)\,dz=e^{-k^2\tau},\qquad \int_{-\infty}^{\infty}S(z,\tau)\sin(kz)\,dz=0$$
（$S(z,\tau)$ 是偶函数；$\cos$ 的积分用 $\cos kz=\operatorname{Re}e^{ikz}$ 配方得到）。于是对任意函数 $\sin(kx)$，卷积后仍乘上因子 $e^{-k^2\tau}$。

3. **初值项**：$\varphi(y)=3\sin y$，令 $z=y-x$，$\sin y=\sin(x+z)=\sin x\cos z+\cos x\sin z$，奇函数项积分为 0，
$$\int_{-\infty}^{\infty}S(x-y,t)\cdot3\sin y\,dy=3\sin x\int_{-\infty}^{\infty}S(z,t)\cos z\,dz=3e^{-t}\sin x.$$

4. **源项**：
$$\int_0^t\int_{-\infty}^{\infty}S(x-y,t-s)\,e^{-2s}\sin y\,dy\,ds.$$
内层对 $y$（$\tau=t-s$）：$\int S(x-y,\tau)\sin y\,dy=e^{-\tau}\sin x=e^{-(t-s)}\sin x$。外层：
$$\int_0^t e^{-2s}\cdot e^{-(t-s)}\sin x\,ds=\sin x\cdot e^{-t}\int_0^t e^{-s}\,ds=\sin x\cdot e^{-t}(1-e^{-t})=(e^{-t}-e^{-2t})\sin x.$$

5. 两项相加：
$$u=3e^{-t}\sin x+(e^{-t}-e^{-2t})\sin x=(4e^{-t}-e^{-2t})\sin x.$$

**答案**：
$$\boxed{\;u(x,t)=(4e^{-t}-e^{-2t})\sin x\;}$$

**检查**：$t=0$ 得 $(4-1)\sin x=3\sin x$ ✓；$u_t=(-4e^{-t}+2e^{-2t})\sin x$，$u_{xx}=-(4e^{-t}-e^{-2t})\sin x$，故 $u_t-u_{xx}=(-4e^{-t}+2e^{-2t}+4e^{-t}-e^{-2t})\sin x=e^{-2t}\sin x$ ✓。

---

### 变体 7-3（综合）：扩散系数 $\kappa=2$ + 非零初值

**题目**：解
$$u_t-2u_{xx}=e^{-t}\cos3x,\qquad -\infty<x<\infty,\ t>0,\qquad u(x,0)=2\cos3x.$$

**和原例题的差别**：原题 7-3 是 $\kappa=4$、$\cos2x$、系数不同；这里 $\kappa=2$、$\cos3x$，热核分母 $\sqrt{4\pi\kappa t}=\sqrt{8\pi t}$，指数衰减因子变成 $e^{-\kappa k^2t}=e^{-18t}$，仍要两项相加。

**解**：

1. $\kappa=2$，热核
$$S(x,t)=\frac{1}{\sqrt{4\pi(2)t}}e^{-x^2/(4\cdot2\cdot t)}=\frac{1}{\sqrt{8\pi t}}e^{-x^2/(8t)}.$$

2. 对 $\cos(kx)$ 的卷积因子：一般地
$$\int_{-\infty}^{\infty}S(z,\tau)\cos(kz)\,dz=e^{-\kappa k^2\tau}.$$
本题 $k=3$、$\kappa=2$ → $\kappa k^2=2\cdot9=18$，故卷积一次 $\cos3y$ 的因子是 $e^{-18\tau}$。

3. **初值项**：$\varphi(y)=2\cos3y$：
$$\int_{-\infty}^{\infty}S(x-y,t)\cdot2\cos3y\,dy=2\cos3x\cdot e^{-18t}.$$

4. **源项**：$f(y,s)=e^{-s}\cos3y$，记 $\tau=t-s$。
内层：$\int S(x-y,\tau)e^{-s}\cos3y\,dy=e^{-s}e^{-18\tau}\cos3x$。
外层对 $s$：
$$\cos3x\int_0^t e^{-s}\cdot e^{-18(t-s)}\,ds=\cos3x\cdot e^{-18t}\int_0^t e^{17s}\,ds$$
$$=\cos3x\cdot e^{-18t}\cdot\frac{e^{17t}-1}{17}=\cos3x\cdot\frac{e^{-t}-e^{-18t}}{17}.$$

5. 两项相加：
$$u=\left[2e^{-18t}+\frac{e^{-t}-e^{-18t}}{17}\right]\cos3x=\left[\frac{34}{17}e^{-18t}+\frac1{17}e^{-t}-\frac1{17}e^{-18t}\right]\cos3x=\left[\frac{33}{17}e^{-18t}+\frac1{17}e^{-t}\right]\cos3x.$$

**答案**：
$$\boxed{\;u(x,t)=\left[\frac{33}{17}e^{-18t}+\frac1{17}e^{-t}\right]\cos3x\;}$$

**检查**：$t=0$ 得 $\frac{33+1}{17}\cos3x=2\cos3x$ ✓。验方程：$u_t=\left[\frac{33}{17}(-18)e^{-18t}+\frac1{17}(-1)e^{-t}\right]\cos3x=\left[-\frac{594}{17}e^{-18t}-\frac1{17}e^{-t}\right]\cos3x$；$u_{xx}=-9u=\left[-\frac{297}{17}e^{-18t}-\frac9{17}e^{-t}\right]\cos3x$。$u_t-2u_{xx}=\left[-\frac{594}{17}+\frac{594}{17}\right]e^{-18t}\cos3x+\left[-\frac1{17}+\frac{18}{17}\right]e^{-t}\cos3x=e^{-t}\cos3x$ ✓。

---

## 自测清单

做完 21 题后，逐项打勾：

- [ ] 题型 1：会求 $\kappa$、$\tau$，知道 $\kappa$ 分母是 $|\mathbf r'|^3$、$\tau$ 分母是 $|\mathbf r'\times\mathbf r''|^2$；
- [ ] 题型 2：circulation 用 $Q_x-P_y$、flux 用 $P_x+Q_y$，会判断弯弯曲曲的区域上下限；
- [ ] 题型 3：重根型、共振型的格林函数都会写，积分下限 $x_0$ 会换；
- [ ] 题型 4：奇偶函数先砍一半，半幅展开的系数公式分母 $\frac{2}{L}$ 别丢；
- [ ] 题型 5：Neumann 边界 $n$ 从 0 开始、特征函数 $\cos nx$；二维拉普拉斯 $y$ 方向是 $\sinh$；
- [ ] 题型 6：$c$ 在 $\frac{1}{2c}$ 里、半直线先奇/偶延拓再代公式；
- [ ] 题型 7：源项核是 $t-s$、$\kappa\ne1$ 时热核分母带 $\kappa$、初值项和源项两项都要写。

---

*变体集整理于 2026-12-19*
