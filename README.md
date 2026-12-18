# UI/UX 个人设计库（云端自动收录 + 在线 Web 展示）

每天 **22:00（Asia/Shanghai）** 由 GitHub Actions 在云端自动收录 **10–20 条**真实上线产品、设计系统、Figma Community 高赞套件与前端动效组件，并自动部署到 GitHub Pages——电脑合盖、关机均不受影响。

## 3 步上线到你的 GitHub

### 第 1 步：创建仓库并推送
在 GitHub 新建一个仓库（例如 `ui-ux-library`），然后在本目录执行：

```bash
cd /Volumes/T7/Projects/gemini/ui-ux-library
git init -b main
git add .
git commit -m "feat: initialize UI/UX library with 24 curated entries and cloud workflows"
git remote add origin https://github.com/<你的用户名>/ui-ux-library.git
git push -u origin main
```

### 第 2 步：填入 `GEMINI_API_KEY`
打开仓库的 **Settings → Secrets and variables → Actions → New repository secret**：
- **Name**：`GEMINI_API_KEY`
- **Secret**：你的 Google AI Studio Gemini API Key

### 第 3 步：开启 GitHub Pages
打开仓库的 **Settings → Pages**：
- **Source** 选择 **GitHub Actions**
- 稍等 1 分钟，打开 `https://<你的用户名>.github.io/ui-ux-library/` 即可随时在电脑或手机浏览实时更新的设计库。

### 手动触发一次云端收录
打开仓库的 **Actions → Daily UI/UX Cloud Curation → Run workflow**，可以随时指定数量（10–20）或聚焦主题立即跑一批。
