# BioHack Wiki 维护手册（MAINTENANCE）

本文件不含任何密钥的值，只写名字和存放位置。

## 这是什么
- BioHack Wiki：生物黑客与健康目标的教育性知识库（仅供教育，不是医疗建议）。默认英文，另有简体中文（zh-CN）与泰文（th）。
- 线上：https://biohack-wiki.pages.dev
- 仓库：jhfnetboy/biohack-wiki（本仓库）。Astro Starlight 静态站，构建输出 `dist/`。
- Cloudflare Pages 项目名：`biohack-wiki`。项目没有连接 Git，合并 PR 不会自动部署，必须手动部署（见下）。
- 当前状态：扩充已恢复。2026-12-10 所有者要求 BioHack 网站开始深度调研和更新，每天深入一个关键词，全网搜索、分析、调研（学术、产业、商业等），建立词条的深入知识（raw #092 批准相关方案并上线）。原先「先暂停扩充（这个wiki网站先告一段落），只做维护」的状态已结束。

## 构建
```
npm ci
SITE_URL=https://biohack-wiki.pages.dev npm run build    # 输出 dist/
npm run preview                                          # 本地预览
```

## 部署
```
export CLOUDFLARE_API_TOKEN=...      # 自己的令牌，不要写进仓库
export CLOUDFLARE_ACCOUNT_ID=...
npx wrangler pages deploy dist --project-name biohack-wiki --branch main \
  --commit-hash "$(git rev-parse HEAD)" --commit-message "$(git log -1 --pretty=%s)"
```

## 密钥与环境变量（只列名字）
| 名字 | 存放位置 | 用途 |
| --- | --- | --- |
| `CLOUDFLARE_API_TOKEN` | 部署者本机环境变量 | wrangler 部署。所有者可在 Cloudflare 仪表盘 → My Profile → API Tokens 自建，权限选 Account → Cloudflare Pages → Edit |
| `CLOUDFLARE_ACCOUNT_ID` | 部署者本机环境变量 | 指定账户 |
| `SITE_URL` | 构建时环境变量（非密钥） | 站点绝对地址 |
| `ALLOW_INDEXING` | 构建时环境变量（非密钥） | 收录开关，见下 |

本站运行时没有任何 Cloudflare Pages secret。

## 搜索引擎收录开关
当前：不收录。构建时不设置 `ALLOW_INDEXING`（保持为空）。效果：构建生成的 `_headers` 给所有页面加 `X-Robots-Tag: noindex, nofollow`，页面带 noindex，`src/pages/robots.txt.ts` 生成 `Disallow: /`。开关逻辑在 `astro.config.mjs` 与 `src/lib/indexing.ts`。
- 以后开放收录（所有者确认完全准备好后）：`ALLOW_INDEXING=true SITE_URL=https://biohack-wiki.pages.dev npm run build`，再部署。
- 部署后核对：
```
curl -s https://biohack-wiki.pages.dev/robots.txt
curl -sI https://biohack-wiki.pages.dev/ | grep -i x-robots-tag
```

## 搜索
- 页眉搜索框（`src/components/Search.astro`，Starlight 的 Search 插槽）请求 `/api/search`，由 Cloudflare Pages Function `functions/api/search.js` 做服务端关键词搜索，按语言（en / zh-cn / th）分别查，支持中文、泰文，结果在边缘缓存 5 分钟。
- 索引由构建生成：`npm run build` 在 `astro build` 之后运行 `scripts/build-search-index.mjs`，写出 `dist/search-index.<locale>.json`（读已渲染的 HTML，和 Pagefind 同一范围）。新增或修改页面后无需额外操作，重新构建部署即可。
- API 不可用时，搜索框自动退回 Starlight 内置的 Pagefind 索引（`/pagefind/`）。
- 部署脚本 `/workspace/peptides/scripts/deploy_wiki.sh`（不在本仓库）必须显式设置 `WIKI_REPO_DIR`（规范克隆：`/workspace/biohack-research/deploy-clone`），拒绝共享目录 `/workspace/biohack-wiki`、未提交改动和不等于 origin/main 的 HEAD，用 `/tmp/biohack-wiki-deploy.lock` 加锁，部署前跑门禁 `wiki_gate/predeploy_gate.sh`（check、构建与链接校验、`dist_scan.py` 检查 noindex/死链/卡片目标/价格剂量与密钥、本地搜索冒烟），部署后跑 `wiki_gate/postdeploy_smoke.sh`。任何一步失败都不部署。
- 部署不需要新增任何 secret、KV、D1 或 binding：`deploy_wiki.sh` 在仓库根目录执行 `wrangler pages deploy dist`，会自动带上 `functions/` 目录；Cloudflare 只对 `/api/search` 调用 Function，静态页面不计 Function 请求。
- 本地完整预览：`npm run preview:edge`（构建后用 `wrangler pages dev` 跑 Function）。`astro preview` 不运行 Function，此时只走 Pagefind 备用路径。
- API 响应带 `X-Robots-Tag: noindex, nofollow`，与收录开关无关。

## 每日自动化：每日深度调研（每天一个关键词）
- 流程文档（不在本仓库）：`/workspace/biohack-research/deep-dive/PLAN.md`（关键词队列和日志表）、`/workspace/biohack-research/deep-dive/METHOD.md`（每日检查清单）、`/workspace/biohack-research/deep-dive/notes/`（每日笔记和来源）。
- 每天选队列里最靠前、还没做的关键词，做全网调研，按现有模板写成或扩充词条（英文加简体中文；泰文按 P3 规则：该条目已有泰文页时，同一次运行里把泰文页完整同步到英文版，章节、表格、数字和来源一致；全新条目暂不写泰文，回退到英文）。泰文目前覆盖 414 页中的 301 页，所以大多数扩充条目都有泰文页要同步。总规则见 `/workspace/biohack-research/UPDATE_RULES.md`（不在本仓库）。
- 侧边栏：新词条要加进所属分组在 `astro.config.mjs` 里手写的侧边栏列表（三语标签），这是已批准的常规步骤。新分组或新栏目仍要先提议。已有「长寿化合物」子栏目（`biochemical/longevity-compounds/`），放 NAD+ 前体、雷帕霉素、二甲双胍、senolytics 等。
- 自测通过就直接部署到生产，不用先问所有者（所有者 2026-12-10 的规定）。部署用干净克隆，避免带上共享检出目录里别人未提交的改动；不要丢掉搜索功能（`functions/api/search.js`、`src/components/Search.astro`）。
- 全站保持 noindex。不用真实来源就不写数字。不放厂商价格，不写剂量。
- 每日多肽动态仍写进肽百科（https://peptides-wiki.pages.dev ），价格数据写进 VeriSeas。

## 回滚
- 只回滚线上（最快）：Cloudflare 仪表盘 → Workers & Pages → biohack-wiki → Deployments → 选上一个正常的部署 → ⋯ → Rollback to this deployment。
- 回滚代码：开 PR 做 `git revert <提交>`，合并后重新构建并部署。不要强推 main。
- 本站没有数据库；内容全部在仓库里。
