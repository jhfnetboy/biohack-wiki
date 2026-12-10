# BioHack Wiki 维护手册（MAINTENANCE）

本文件不含任何密钥的值，只写名字和存放位置。

## 这是什么
- BioHack Wiki：生物黑客与健康目标的教育性知识库（仅供教育，不是医疗建议）。默认英文，另有简体中文（zh-CN）与泰文（th）。
- 线上：https://biohack-wiki.pages.dev
- 仓库：jhfnetboy/biohack-wiki（本仓库）。Astro Starlight 静态站，构建输出 `dist/`。
- Cloudflare Pages 项目名：`biohack-wiki`。项目没有连接 Git，合并 PR 不会自动部署，必须手动部署（见下）。
- 当前状态：所有者已决定先暂停扩充（「这个wiki网站先告一段落」），只做维护。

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
- 部署不需要新增任何 secret、KV、D1 或 binding：`deploy_wiki.sh` 在仓库根目录执行 `wrangler pages deploy dist`，会自动带上 `functions/` 目录；Cloudflare 只对 `/api/search` 调用 Function，静态页面不计 Function 请求。
- 本地完整预览：`npm run preview:edge`（构建后用 `wrangler pages dev` 跑 Function）。`astro preview` 不运行 Function，此时只走 Pagefind 备用路径。
- API 响应带 `X-Robots-Tag: noindex, nofollow`，与收录开关无关。

## 每日自动化
本站目前没有每日自动更新（已暂停扩充）。每日多肽动态改为写进肽百科（https://peptides-wiki.pages.dev ），价格数据写进 VeriSeas。

## 回滚
- 只回滚线上（最快）：Cloudflare 仪表盘 → Workers & Pages → biohack-wiki → Deployments → 选上一个正常的部署 → ⋯ → Rollback to this deployment。
- 回滚代码：开 PR 做 `git revert <提交>`，合并后重新构建并部署。不要强推 main。
- 本站没有数据库；内容全部在仓库里。
