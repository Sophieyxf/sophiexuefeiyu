# Sophie Yu 网站迁移说明

此文件夹包含网站的完整源代码、页面内容、照片、研究配图、简历 PDF 和文章 PDF。

## 在另一个 ChatGPT / Codex 账号中重建

1. 把 `Sophie-Yu-Website-Portable.zip` 上传到新账号中的一个 Codex 任务。
2. 将下面这段话直接发送给 Codex：

> 请解压这个网站迁移包。保持所有文字、页面结构、设计、照片、PDF 和链接不变；安装依赖并运行测试及构建；为当前账号创建一个新的 Sites 托管项目；把网站设为公开访问并发布；最后把新的公开网址发给我。不要复用旧账号的 hosting project ID。

3. 等待构建与发布完成，然后打开新网址检查首页、Research、Teaching、Hobbies 和 CV。

## English prompt (optional)

> Please unzip this website package. Keep all text, page structure, styling, images, PDFs, and links unchanged. Install dependencies, run the tests and production build, create a new Sites hosting project for this account, publish it with public access, and return the new live URL. Do not reuse any hosting project ID from the previous account.

## 重要说明

- 网站内容和设计可以重建为相同版本。
- 新账号会创建新的托管项目，因此 `chatgpt.site` 网址通常会不同。
- 如果以后使用自定义域名，需要在新托管项目中重新连接该域名。
- 此迁移包不包含旧账号的登录信息、令牌、Git 历史、依赖缓存或旧托管项目 ID。

## 本地开发（可选）

项目使用 Node.js 与 pnpm。通常可运行：

```bash
pnpm install
pnpm test
pnpm build
```
