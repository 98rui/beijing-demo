# 北京介绍页 Demo

这是一个可以直接部署到 GitHub Pages 的纯静态前端示例。

## 文件说明

- `index.html`：页面结构
- `styles.css`：页面样式
- `script.js`：季节切换交互
- `.nojekyll`：让 GitHub Pages 直接按静态文件发布

## 本地查看

最简单的方法是直接双击 `index.html` 打开。

## 最简单的 GitHub Pages 部署方式

适合完全没用过 GitHub Pages 的人，不要求你先会 Git。

1. 打开 GitHub，注册并登录账号。
2. 点击右上角 `+`，选择 `New repository`。
3. 仓库名建议填 `beijing-demo`。
4. 选择 `Public`。
5. 点击 `Create repository`。
6. 进入新仓库后，点击 `Add file` -> `Upload files`。
7. 把当前文件夹里的这 4 个文件一起上传到仓库根目录：
   - `index.html`
   - `styles.css`
   - `script.js`
   - `.nojekyll`
8. 点击页面下方 `Commit changes`。
9. 上传完成后，进入仓库的 `Settings`。
10. 在左侧找到 `Pages`。
11. 在 `Build and deployment` 里，把 `Source` 设为 `Deploy from a branch`。
12. 分支选择 `main`，文件夹选择 `/(root)`。
13. 点击 `Save`。
14. 等待几十秒到几分钟，刷新 `Pages` 页面。
15. 看到网站地址后，打开类似下面的链接：

`https://你的用户名.github.io/beijing-demo/`

## 后续更新

以后你想改页面，只需要重新上传修改后的文件，再次 `Commit changes`，GitHub Pages 会自动重新发布。
