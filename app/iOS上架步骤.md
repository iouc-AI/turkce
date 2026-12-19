# iOS 上架步骤（在 Mac 上做）

需要：一台 Mac、Apple 开发者账号（已有）、一部 iPhone（测试用，可选）。

## 一、准备 Mac（只需一次）
1. 从 Mac App Store 安装最新版 **Xcode**，打开一次，同意协议并装好 iOS 组件。
2. 到 https://nodejs.org 下载安装 **Node.js 24 LTS**。
3. Xcode › 设置 › Accounts，点 + 登录你的 Apple 开发者账号。

## 二、打开项目
在"终端"里依次运行：
```
git clone https://github.com/iouc-AI/turkce.git
cd turkce/app
npm install
npm run sync
npm run open
```
最后一步会用 Xcode 打开项目。

## 三、在 Xcode 里设置签名
1. 左边点最上面的 **App**，中间选 TARGETS 下的 **App**，切到 **Signing & Capabilities**。
2. 勾选 **Automatically manage signing**，Team 选你的开发者团队。
3. Bundle Identifier 是 `com.iouc.turkce`。如果提示已被占用，改成别的（例如 `net.你的教会名.turkce`），并把 `app/capacitor.config.json` 里的 appId 改成一样的。

## 四、先在 iPhone 上试一下（建议）
用数据线连上 iPhone，在 Xcode 顶部选你的手机，点 ▶ 运行。第一次需要在手机"设置 › 通用 › VPN 与设备管理"里信任开发者。检查：发音、复习页底部的"每日提醒"。

## 五、在 App Store Connect 建 App
1. 打开 https://appstoreconnect.apple.com › App › 左上角 + › 新建 App。
2. 平台 iOS；名称、主要语言、Bundle ID、SKU 按《上架资料.md》填写。

## 六、上传安装包
1. Xcode 顶部设备选 **Any iOS Device (arm64)**。
2. 菜单 Product › **Archive**，等几分钟。
3. 弹出的窗口里点 **Distribute App** › **App Store Connect** › **Upload**，一路默认。
4. 上传后十几分钟，App Store Connect 的"TestFlight"里会出现这个版本。

## 七、填写资料并提交审核
按《上架资料.md》逐项填写：描述、关键词、截图（`app/store/` 里的 6 张）、隐私政策网址、App 隐私（不收集数据）、年龄分级、价格。在"构建版本"里选刚上传的版本，点 **提交以供审核**。审核通常 1–3 天。

## 以后更新
1. 修改网页内容（根目录的 index.html 等）。
2. 在 Xcode 里把 Version（如 1.1）和 Build（如 2）调高。
3. `npm run sync`，然后重复第六、七步。

## 注意
- **中国大陆**：在中国大陆 App Store 上架需要 ICP 备案，而且宗教内容在大陆商店通常无法上架。建议在"价格与销售范围"里**不勾选中国大陆**，其他国家和地区（台湾、香港、新加坡、马来西亚、土耳其、欧美等）的中文用户都能下载。
- 如果审核以"功能太少、只是网页"（4.2 条）为由拒绝，可以在回复里强调：内容和 220 多段发音全部离线内置、有间隔复习和本地通知提醒。
