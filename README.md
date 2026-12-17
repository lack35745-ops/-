# 曜璃浏览器（开源）

一个基于 Android WebView 的自定义浏览器，极光玻璃 / 液态玻璃风格，带 1 秒开启动画与自绘图标。

## 功能
- **主页**：默认纯白背景；可换背景（纯白 / 相册 / 3 种渐变）、背景亮度、背景磨砂度
- **搜索框**：位置（顶部/居中/底部）、样式（圆角/胶囊/方形）、大小、透明度、质感；右侧 🔍 立即搜索、✕ 清空输入
- **三种主题**：深色 / 浅色 / 跟随系统（全界面 + 系统弹窗均随主题，收藏/历史/下载等页面不再黑底）
- **浏览**：多标签、地址栏、进度条、文件上传、新窗口开新标签、桌面/移动自适应
- **标签总览**：浏览页左缘右滑（或点顶栏 ▤）呼出，卡片一层叠一层，带网页截图 + 网站图标 + 标题
- **历史记录**：主页左缘右滑呼出；自动记录、相对时间、可清空
- **收藏夹**：浏览页右下角 ★ 一键收藏/取消
- **下载**：后台下载（系统 DownloadManager，关掉 App 也继续、通知栏显示进度）；下载管理页支持 打开 / 分享 / 安装(APK) / 删除
- **备注**:下载请先打开文件夹“release”找到文件
- **直链1**:曜璃浏览器(https://github.com/lack35745-ops/-/raw/main/release/曜璃浏览器-v1.0.0.apk)
- **直链2**:曜璃浏览器-源码(https://github.com/lack35745-ops/-/raw/main/release/曜璃浏览器-源码.zip)


## 构建（无需 Gradle）

依赖：JDK 8/17、Android SDK `platforms/android-34/android.jar`、`aapt`/`aapt2`、`dx`、`zipalign`、`apksigner`。

```bash
### 安全构建

请使用自己的 Android SDK / Build Tools，并在本机设置环境变量。签名密钥和密码必须保存在仓库之外，绝不要提交到 GitHub。

```bash
# 示例：先在本机安全地创建自己的签名密钥（密码交互输入，不写入脚本）
keytool -genkeypair -keystore "$HOME/yaoli-release.keystore" -alias yaoli \
  -keyalg RSA -keysize 2048 -validity 10000

export ANDROID_JAR="/path/to/android.jar"
export DX="/path/to/dx"
export KEYSTORE_PATH="$HOME/yaoli-release.keystore"
export KEY_ALIAS="yaoli"
read -rsp "Keystore password: " KEYSTORE_PASS; export KEYSTORE_PASS; echo
read -rsp "Key password: " KEY_PASS; export KEY_PASS; echo
bash build.sh
unset KEYSTORE_PASS KEY_PASS
```

构建产物为 `app-signed.apk`。请勿将 keystore、密码或签名材料上传到仓库。
```

构建脚本流程：`aapt` 打包资源 → `javac` 编译 → `dx` 生成 classes.dex → 重新打包 → `zipalign` → `apksigner` 签名 → 校验签名。

## 目录结构

```
src/com/glass/browser/   源码（SplashActivity 开启动画、MainActivity 浏览器主页/标签/下载、Settings/Bookmarks/History/Downloads、Store 存储、Theme 主题、Ui 工具）
res/                     资源（图标）
assets/                  内置默认图标（网站无图标时的兜底图）
AndroidManifest.xml
build.sh
```

## 下载

`release/` 目录下可直接点击下载：

| 文件 | 说明 |
| --- | --- |
| [曜璃浏览器-v1.0.0.apk](release/曜璃浏览器-v1.0.0.apk) | 已签名的安卓安装包 |
| [曜璃浏览器-源码.zip](release/曜璃浏览器-源码.zip) | 完整源码压缩包 |

（也可在仓库页点 Code → Download ZIP 下载源码。）

## 许可

MIT
