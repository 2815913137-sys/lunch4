# 午饭搭子飞书小程序交互原型

这是一个可直接部署到 GitHub Pages 的静态网页包。视觉风格参考用户提供的截图：白色大画布、亮橙色主视觉、大字号中文标题、食物漂浮元素、橙色圆角胶囊按钮、地图搜寻、搭子卡片和聊天气泡。

## 页面内容

- 首页：选择是否找午饭搭子、选择想吃的食物类型
- 搜寻页：地图餐厅点位、餐厅类型卡片、餐厅详情和搭子推荐
- 邀约页：确认餐厅、时间、地点和邀请语
- 聊天页：邀约成功、发送餐厅、发收藏店铺、确认碰头
- 午饭人设：个人信息、口味标签、收藏餐厅
- 评价页：饭后评价、再次匹配、交换联系方式意愿

## 本地预览

直接打开 `index.html` 即可预览。

## GitHub Pages 部署

1. 新建一个 GitHub 仓库。
2. 上传本文件夹内的全部文件。
3. 进入仓库 `Settings` → `Pages`。
4. 在 `Build and deployment` 中选择 `GitHub Actions`。
5. 推送到 `main` 或 `master` 分支后，页面会自动部署。

## 文件结构

```text
.
├── .github/workflows/pages.yml
├── .gitignore
├── .nojekyll
├── README.md
├── index.html
├── script.js
└── styles.css
```
