[make.fun bounty](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

![make.fun](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)
![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/zhukaikiah/neon-kart-racer/rank.svg)
![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/zhukaikiah/neon-kart-racer/reward.svg)
# 霓虹卡丁 · Neon Kart Racer

make.fun 比赛「Make the best kart racer game」参赛作品。
提交标题：**Neon Kart Racer**（不要用表单自动建议的 Honest Flux SKZXX，那是占位名）。

单文件伪 3D 卡丁车赛车游戏：3 圈、8 车同场（你 + 7 名 AI 车手）、漂移攒氮气、碰撞与出界减速、倒计时 → 比赛 → 完赛结算。键盘 + 手机触屏都能玩。

## 立即游玩（How to play）

**直接双击 `index.html` 即可在浏览器游玩，离线也能开。**
零依赖、零外部资源：原生 Canvas，无 CDN、无外部图片/字体/库。

也可以用静态服务器（可选）：

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000/
```

## 操作（Controls）

| 操作 | 键盘 | 触屏 |
| --- | --- | --- |
| 加速 | `↑` / `W` | 油门按钮 |
| 刹车 | `↓` / `S` | — |
| 转向 | `←` `→` / `A` `D` | 左右按钮 |
| 漂移 | `空格` / `Shift` | 漂移按钮 |
| 喷氮气 | `X` / `Ctrl` | 氮气按钮 |
| 开始 / 重开 | `回车` | 开始按钮 |

氮气：漂移过弯、贴身超车都能攒氮气；喷氮气时尾部喷蓝紫火焰、极速提升。
追尾、并排挤压会减速并震屏；冲出赛道上草地大幅减速。

## 赛制与画面

- 3 圈 · 8 车同场，玩家第 3 排发车；AI 会走弯道线路、躲车超车、弯前减速，带轻微橡皮筋机制。
- HUD：实时名次、圈数、总用时 / 本圈 / 最快圈、速度表、氮气槽、底部全场 8 车赛程进度条。
- 流程：开始界面（菜单背景自动巡航）→ 3-2-1-GO 倒计时 → 比赛 → 完赛结算榜单 → 再来一局。
- 伪 3D 赛道引擎：1170 段分段投影赛道，含上下坡、发卡弯、长直道、红白路肩、距离雾效；黄昏霓虹画面（渐变天空、落日、双层视差远山、路边树 / 棕榈 / 路灯 / 广告牌 / 轮胎墙）；Canvas 手绘卡丁车，带转向倾斜、漂移侧滑 + 烟雾、氮气火焰、速度线、震屏。
- 性能：只绘制前方 140 段，DPR 上限 2，`requestAnimationFrame` 驱动。

## Entry points（两个入口要求怎么同时满足的）

比赛详情页和提交表单对入口的要求看起来冲突，这里是本仓库的解法：

- **详情页要求：根目录 `index.html`，打开即玩。** ✅ `index.html` 就是可玩游戏本体，单文件、已验证（见下）。
- **提交表单要求：根目录有 `main.ts`。** ✅ `main.ts` 在根目录，是 TypeScript 入口：导出与游戏一致的类型化配置（3 圈、8 车、1170 段等）与 `boot()` 函数；编译后在浏览器加载时，若当前页已是游戏页则不做任何事（游戏已在运行），否则导航到 `./index.html`。

游戏逻辑没有从 `index.html` 搬出来、也没有复制第二份。把约 650 行已验证的内联游戏代码拆成第二份会产生两个事实来源、容易把游戏改坏；`main.ts` 是入口 / 启动器，`index.html` 是游戏本体。`main.ts` 文件头的注释里也写明了这一点。

构建（可选，不玩游戏不需要构建）：

```bash
npx tsc        # 按 tsconfig.json 编译 main.ts → dist/main.js
node main.ts   # Node ≥ 22 可直接运行（类型剥离）；无浏览器环境时 boot() 是空操作
```

## 文件结构

```
.
├── index.html          # 游戏本体：单文件，双击即玩（34,250 字节）
├── main.ts             # TypeScript 入口（根目录，满足提交表单要求）
├── LICENSE             # MIT License（OSI 批准）
├── README.md           # 本文件
├── GAME-README.md      # 原始游戏说明（建仓前版本存档）
├── package.json        # 仅含 typecheck / build 脚本，无任何依赖
├── tsconfig.json       # tsc 配置（ES2020 + DOM，strict）
├── .gitignore
├── transcripts/        # 提交用 transcript（见 transcripts/README.md）
└── SUBMISSION.md       # 提交检查清单与还缺的步骤
```

## 验证情况（Verification）

- `index.html` 与原始制作文件逐字节一致（SHA-256 相同，见 `SUBMISSION.md`）。
- 无头 Node 模拟验证：JS 语法通过；自动驾驶完整跑完倒计时 → 3 圈 → 完赛结算；漂移 / 氮气 / 碰撞 / 排名 / 计时均正常触发；无外部 URL 请求。
- `main.ts`：只用可擦除 TypeScript 语法（接口、类型注解、常量），Node 24 类型剥离可直接运行并导出配置；`tsc` 未在本地安装，未做本地 `tsc` 编译验证——推送后如需编译，装 TypeScript 后跑 `npx tsc` 即可。
- ⚠️ **尚未在真实浏览器里目视试玩确认**（画面、手感需人实际开一局确认后再提交）。

## License

MIT — 见 `LICENSE`。
