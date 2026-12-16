# dengcong.com

个人主页采用静态双语页面。直接打开 index.html 或 en.html 即可预览，正文、作品和索引不依赖 JavaScript。问答由 Cloudflare 提供，需联网。

## 修改与发布

- 修改 scripts/build.mjs 中的个人介绍、项目简介、代表作、索引或模板，运行 `node scripts/build.mjs` 重新生成两种语言的页面。首页与问答页共用 theme.css 配色和字体。首页排版由 paper.css 控制，交互由 paper.js 控制。
- 在根目录放入允许公开的本人照片 photo.jpg，移除定位等元数据，重新生成即可展示。没有照片时整段省略。可在模板中补充中英文图片描述。
- 发布时同时部署 index.html、en.html、chat.html、theme.css、paper.css、paper.js、mountains.svg、mark.svg 和可选的 photo.jpg。Cloudflare Pages 直接上传时使用这些文件组成的 ZIP。只上传 index.html 会缺少样式和英文版。
- 原应用中两项仍为 HTTP，索引已标出。FreqtradeUI 指向访问者的本机。替换服务地址时修改模板中的 urls。

## 手选与同步

在 SmartDengC/jet5devil-index 对应文章已有的 Markdown 文件头加入以下字段。保留原有的 title、createTime 和 permalink。仅标记可以公开的文章，推荐语也会公开。站内 sticky 独立生效。

```yaml
homepage:
  featured: true
  order: 1
  note: 大一写下的信，一年后又用黄色标出了回话。
```

1. 三个发布分支分别为 wiki → w_preview、sci → s_preview、iron → i_preview。需包含 .github/homepage.cjs、对应工作流和标记。每次 VuePress 构建后，脚本核对输出目录中的文章路径，生成各自的 /homepage.json。删除标记或设为 false，重新发布即可撤下。
2. 本仓库默认分支的 Refresh selected writing 每小时第 23 分钟运行，也能从 Actions 手动触发。读取 k、s、i.dio.qzz.io 已发布清单，按 order 升序合并。空数组表示撤下该站全部精选。单站请求或格式异常保留该站旧数据，全部失败或翻译失败不提交。
3. selected.json 同时是静态快照和译文缓存。新增或修改的标题、推荐语由本地运行的 Argos 中英模型翻译，不发送正文。可以校正 enTitle、enNote 后重建并一起提交，原文不变时沿用校订。相同原文共享译文。
4. 工作流需要仓库 contents:write。若使用 GitHub Pages 从分支构建，默认工作流令牌提交可能不会触发新部署，可配置仅限本仓库的 HOMEPAGE_PUSH_TOKEN。若使用 Cloudflare Pages，需确保它跟踪主页发布分支。手工上传 ZIP 不会随仓库提交自动发布。

## 本地验证

```sh
node scripts/build.mjs
python3 -B scripts/test_sync.py
```

实际同步需 Python 3.12、Node 22 和 curl。在虚拟环境安装 `pip install ctranslate2==4.6.0 sentencepiece==0.2.1` 后运行 `python scripts/sync.py`。首次遇到未缓存的文本时下载约 74 MB 的模型至 ~/.cache/dengcong，校验 SHA-256 后使用。模型来自 [Argos 软件包索引](https://github.com/argosopentech/argospm-index)。

验收时分别检查中英文桌面和手机布局、语言切换保留锚点、问答弹窗与独立页、深浅色、14 个索引地址、照片有无两种布局以及文章入选和撤下。
