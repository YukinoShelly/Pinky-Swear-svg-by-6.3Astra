# 勾指起誓 · 星海

<p align="center">
  <img src="./orbit.svg" alt="星空里，墨线随地球、朱线随月球一起向前" width="100%">
</p>

<p align="center">
  <b>Pinky Swear · A Sea of Stars</b>
</p>

<p align="center">
  <a href="https://creativecommons.org/licenses/by/4.0/">
    <img src="https://img.shields.io/badge/License-CC_BY_4.0-blue.svg" alt="License CC BY 4.0">
  </a>
  <img src="https://img.shields.io/badge/Animation-SVG-FFB13B?logo=svg&logoColor=white" alt="SVG">
  <img src="https://img.shields.io/badge/Node.js-%3E%3D20-339933?logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Resolution-1920×1080-64748B" alt="Resolution">
  <img src="https://img.shields.io/badge/FPS-30-8B5CF6" alt="FPS">
</p>

<p align="center">
  词曲 <b>ilem</b>　·　演唱 <b>hanser</b>　·　绘制 <b>6.3Astra Ultra</b>
</p>

<p align="center">
  <a href="https://www.bilibili.com/video/BV1Jb411U7u2/">歌曲原作</a> ·
  <a href="https://www.bilibili.com/video/BV1NXCZzNEWZ/">特效字幕参考</a> ·
  <a href="https://github.com/YukinoShelly/Pinky-Swear-svg-by-6.3Astra/archive/refs/heads/main.zip">下载项目</a> ·
  <a href="#二次创作与使用许可">二创授权</a>
</p>

---

> 一支笔沿着长卷画出「我」，一条墨线带着「你」走来。
>
> 两人写完各自的半句片名，穿过日轮、江雾和雪岸，在最后一对金戒里飞向星海。

《勾指起誓 · 星海》是一部以 SVG 矢量图形为基础的音乐动画作品，全片约 2 分 20 秒。

从最初的两条线，到信笺里的双燕、江面上的小舟、缓缓升起的孔明灯，再到最后的地月共舞，整部作品以一幅不断展开的长卷串联起相遇、约定与陪伴。

希望你喜欢这个用代码绘制的故事。

## 项目特点

- **纯矢量动画**　使用 SVG 路径、渐变、裁剪与变换绘制画面，不依赖外部位图或视频素材。
- **动态笔迹**　片名按照实际笔画路径逐渐书写，两条线分别完成「勾指」与「起誓」。
- **逐字特效歌词**　根据歌曲节奏控制文字的出现、运动与消散。
- **离线播放**　支持直接在浏览器中观看，无需搭建服务器。
- **本地音轨**　支持载入本地音频或视频文件，实现音乐与画面同步。
- **影片导出**　支持导出 1080P MP4、单帧图片、分镜预览及环形长卷。
- **自由二创**　欢迎学习、修改、分享以及在此基础上进行新的创作。

## 目录

- [在浏览器观看](#在浏览器观看)
- [加入本地音乐](#加入本地音乐)
- [从源码生成](#从源码生成)
- [导出影片](#导出影片)
- [导出图像](#导出图像)
- [沿长卷修改](#沿长卷修改)
- [项目结构](#项目结构)
- [二次创作与使用许可](#二次创作与使用许可)
- [关于二次创作](#关于二次创作)
- [致谢](#致谢)

---

## 在浏览器观看

点击 **[下载完整项目](https://github.com/YukinoShelly/Pinky-Swear-svg-by-6.3Astra/archive/refs/heads/main.zip)** 并解压。

如果只是想观看动画，直接双击 `index.html`，按下空格即可开始播放，无需安装任何依赖。

仓库中的以下三个文件均可独立使用，无需服务器或网络连接。

| 文件 | 说明 |
| --- | --- |
| [index.html](./index.html) | **推荐使用。** 离线播放器，支持本地音轨、逐帧查看、章节跳转、歌词开关及全屏播放。也可用于 GitHub Pages。 |
| [animation.svg](./animation.svg) | 完整 SVG 动画，约 139.97 秒。使用浏览器单独打开后自动静音循环播放。 |
| [orbit.svg](./orbit.svg) | README 顶部的 16 秒循环预告。使用 SVG SMIL 驱动，所有字形和星体均为矢量路径，无脚本。 |

### 为什么 GitHub 上只能看到一小段动画？

完整的 `animation.svg` 使用内联 JavaScript 实时更新路径、裁剪、渐变、文字和镜头。

当 SVG 被作为图片引用、在 GitHub 文件页面中预览，或在禁用脚本的环境中打开时，完整动画所需的脚本无法运行，此时会显示地月循环预告。

README 顶部直接引用了独立的 `orbit.svg`，部分静态预览器可能只显示其中一帧。

**如需观看完整动画，请下载文件后使用桌面浏览器打开。**

### 独立 SVG 播放控制

单独打开 `animation.svg` 时，可以使用以下操作。

| 操作 | 按键 |
| --- | --- |
| 播放或暂停 | 点击画面、空格或 K |
| 上一帧、下一帧 | 逗号、句号 |
| 后退、前进五秒 | ←、→ |
| 切换歌词 | L |
| 回到开头 | Home |
| 跳转至星河 | End |

也可以在浏览器地址末尾加入以下参数，直接定格在地月画面，并隐藏歌词。

```text
#t=132.6&pause=1&lyrics=0
```

播放器与独立 SVG 均按照 30 帧时间轴定位，实际播放帧率取决于浏览器和设备性能。

两种播放方式均使用系统中文字体，手写片名由矢量路径构成。

## 加入本地音乐

打开 `index.html`，点击「载入本地音轨」，或直接将本地音频、视频文件拖入播放器。

播放器将使用本地媒体作为播放时钟，视频文件仅提取声音进行播放。

建议使用与动画时间轴匹配的 hanser 演唱版本，时长约为 139.97 秒。

> [!NOTE]
> 仓库不包含歌曲录音、原始视频、位图或字体文件。
> 请自行准备合法取得的本地媒体文件。

### 播放器快捷键

| 操作 | 按键 |
| --- | --- |
| 播放与暂停 | 空格或 K |
| 上一帧、下一帧 | 逗号、句号 |
| 后退、前进五秒 | ←、→ |
| 上一章、下一章 | `[`、`]` |
| 特效歌词开关 | L |
| 静音 | M |
| 隐藏界面 | H |
| 全屏播放 | F |

通过章节菜单选择「星河」「地月」「共舞」，可以直接回看片尾。

---

## 从源码生成

### 环境要求

| 环境 | 要求 |
| --- | --- |
| Node.js | 20 或更新版本 |
| npm | 随 Node.js 安装 |
| @napi-rs/canvas | 用于影片及图像渲染 |
| FFmpeg | 用于 MP4 编码 |
| ffprobe | 用于检测音轨信息 |
| libx264 | 用于 H.264 视频编码 |

### 获取源码

```sh
git clone https://github.com/YukinoShelly/Pinky-Swear-svg-by-6.3Astra.git

cd Pinky-Swear-svg-by-6.3Astra
```

### 生成 SVG 与离线播放器

如果只需要生成 SVG 动画及离线播放器，无需安装额外依赖。

```sh
npm run svg
```

执行后会重新生成以下文件。

- `orbit.svg` — 地月循环预告
- `animation.svg` — 完整 SVG 动画
- `index.html` — 离线播放器

运行 SVG 自动检查。

```sh
npm run test:svg
```

### 安装完整渲染环境

如果需要导出 MP4、PNG 或其他图像，请安装项目依赖。

```sh
npm install
```

构建项目并执行自动测试。

```sh
npm test
```

### 两种渲染方式

本项目包含 SVG 与 MP4 两套渲染方式，共享主要场景、笔迹运动、歌词时间及镜头参数。

SVG 通过路径和渐变重新绘制宣纸、墨雾与星球纹理。细颗粒、微小枝叶、字体和局部明暗会与 MP4 版本存在一定差异。

MP4 版本在第 109 秒的长卷中保留了画里的梅枝、山景和舟影。SVG 版本的两次地球镜头均使用海陆球面。

两版在 128.60 秒时从金戒向外展开，130.50 秒后完全进入宇宙。

墨线归于地球，朱线归于月球。

> [!TIP]
> 如果希望修改同时体现在浏览器动画和导出的 MP4 中，建议优先修改 `src/` 中对应的场景源码。
>
> 直接修改生成后的 `animation.svg` 不会同步改变 MP4 的渲染结果，并且手动修改的内容可能会在下一次构建时被覆盖。

---

## 导出影片

请确保系统 PATH 中可以找到 FFmpeg、ffprobe，并且 FFmpeg 支持 libx264 编码器。

### 导出完整影片

同时生成带特效歌词版与无歌词版，并载入本地音轨。

```sh
npm run render -- both --audio "song.mp4" --out renders
```

仅导出特效歌词版。

```sh
npm run render -- lyrics --audio "song.mp4"
```

仅导出无歌词版。

```sh
npm run render -- clean --audio "song.mp4"
```

### 导出指定片段

渲染双燕、行舟与孔明灯的 9.6 秒镜头。

```sh
npm run render -- lyrics --seconds 21.6:31.2 --audio "song.mp4"
```

渲染金戒、跟笔前行和雪山转场。

```sh
npm run render -- lyrics --seconds 55:71 --audio "song.mp4"
```

渲染片尾星河与地月共舞。

```sh
npm run render -- lyrics --seconds 128.6:140 --audio "song.mp4"
```

### 导出静音画面

未指定音源时，默认导出静音画面。

```sh
npm run render -- clean
```

也可以按帧指定导出区间。

```sh
npm run render -- lyrics --frames 696:765
```

### 导出参数

| 参数 | 说明 |
| --- | --- |
| `both` | 同时导出特效歌词版与无歌词版 |
| `lyrics` | 导出特效歌词版 |
| `clean` | 导出无歌词版 |
| `--audio` | 指定本地音源 |
| `--out` | 指定输出目录 |
| `--seconds` | 按秒指定渲染区间 |
| `--frames` | 按帧指定渲染区间 |
| `--silent` | 静音导出 |

将命令中的 `song.mp4` 替换为自己的本地文件路径。

渲染器会直接复制输入文件的第一条 AAC 音轨。全片导出会检查音轨时长，局部导出按原音频包边界取样。

> [!IMPORTANT]
> 浏览器播放器可以使用 MP3 等格式进行本地试听，但带声音导出 MP4 时，输入文件的第一条音轨必须为 AAC。
>
> 如果音源不符合要求，也可以先导出静音影片，再使用视频剪辑软件添加音乐。

按帧或秒截取时，渲染区间包含起点、排除终点，第一帧从 0 算起。

### 输出规格

| 项目 | 规格 |
| --- | --- |
| 分辨率 | 1920 × 1080 |
| 帧率 | 30 fps |
| 总帧数 | 4199 帧 |
| 时长 | 约 139.97 秒 |
| 视频编码 | H.264 |
| 色彩标准 | BT.709 |
| 默认输出目录 | `renders/` |

无歌词版仍会保留片名与演唱署名。

重复导出会替换同名文件，可以使用 `--out` 指定其他输出目录。

## 导出图像

### 导出单帧 PNG

```sh
npm run render -- still --time 24.4 --no-lyrics
```

### 导出分镜预览图

```sh
npm run render -- contact --times 21.8,24.4,30.0,58.65,65.5,66,66.5,67.5,68.4
```

### 导出环形长卷

```sh
npm run render -- study
```

以上三个命令分别输出单帧 PNG、带时间标记的 JPG 分镜预览图，以及 4000 × 4000 的环形长卷 PNG。

片名四字沿笔画路径写出，歌词和署名会读取本机字体。

### 字体设置

Windows 环境默认从系统字体目录中查找以下字体。

- 华文楷体
- 楷体
- 华文仿宋
- 华文宋体
- 华文中宋
- 华文行楷
- Georgia Italic

可以通过环境变量 `INK_FONT_DIR` 指定自己的字体目录，所需文件名见 [src/00-common.js](./src/00-common.js)。

也可以使用 `INK_CJK_FONT` 指定现有中文字体文件作为回退字体。

```powershell
$env:INK_CJK_FONT = "D:\Fonts\NotoSerifCJKsc-Regular.otf"

npm run render -- still --time 25.8
```

缺少指定字体时，字形、字距和画面效果可能会随系统环境发生变化。

---

## 沿长卷修改

如果你想在这部作品的基础上进行学习或二次创作，可以从自己喜欢的镜头开始。

下面整理了主要场景的时间节点及对应源码，方便定位和修改。

| 时间 | 画面与源码入口 |
| --- | --- |
| 0–21.8 秒 | 两条线相遇、勾指、写题。红线是「我」，12.42 秒由笔带着连写「勾指」。黑线是「你」，12.53 秒自行连写「起誓」。共用勾法见 [02-hook.js](./src/02-hook.js)，片名路径见 [03-title.js](./src/03-title.js) |
| 22.04 秒 | 双燕在信笺里出现。[16-painting.js](./src/16-painting.js) 中的 `daughtersOfSpring` 控制振翅与离开圆面的弧线 |
| 23.66 秒 | 行舟开始下行。[04-day.js](./src/04-day.js) 中的 `skiffCourse` 和 `riverVerse` 控制位置、着色与水纹 |
| 24.40 秒 | 第 732 帧，船底与圆底的两线交点重合，长卷坐标为 `(485, 0)` |
| 25.13 秒 | 小船已向右划，四颗星在灯心聚拢。见 [16-painting.js](./src/16-painting.js) 中的 `lanternTale` |
| 26.53 秒 | 纸灯越过日轮左上沿。灯面上有勾指纹，第二次交换金戒时，它从左下方升回画面 |
| 31–45 秒 | 月、雪、礼物、三千世界与一瓢水，见 [04-day.js](./src/04-day.js) |
| 45–68 秒 | 镜头靠近双线，柔软处交织。双燕在 60.50 秒从金戒下掠过，见 [07-duo.js](./src/07-duo.js) 与 [16-painting.js](./src/16-painting.js) |
| 68–106.87 秒 | 梅枝、远山、分隔、缝合、回纹与石桥下的小船，见 [05-way.js](./src/05-way.js)、[09-seam.js](./src/09-seam.js) |
| 106.87 秒以后 | 环卷、独立对戒与地月共舞。墨线归于地球，朱线归于月亮，见 [11-atlas.js](./src/11-atlas.js)、[08-late.js](./src/08-late.js)、[06-space.js](./src/06-space.js) |

### 其他修改入口

| 修改内容 | 对应文件 |
| --- | --- |
| 全局参数与字体 | [00-common.js](./src/00-common.js) |
| 镜头与相机参数 | [12-camera.js](./src/12-camera.js) |
| 歌词内容、逐字时间与排版 | [13-score.js](./src/13-score.js) |
| 字幕特效 | [14-type.js](./src/14-type.js) |
| 各场景与图层出场顺序 | [17-director.js](./src/17-director.js) |
| SVG 独立播放控制 | [play.js](./vector/play.js) |
| 离线播放器界面 | [player.html](./web/player.html) |
| 地月动态封面 | [cover.cjs](./scripts/cover.cjs) |

修改源码后，重新执行以下命令即可生成新的 SVG 与播放器。

```sh
npm run svg
npm run test:svg
```

自动测试会检查镜头接缝、两处勾指、片名角度、船的交点与航向、圆底切线、低机位的消失点和透视、歌词排版、实际成帧以及离线页面语法。

## 项目结构

```text
Pinky-Swear-svg-by-6.3Astra/
├── README.md               项目说明
├── LICENSE                 CC BY 4.0 许可协议
├── package.json            项目配置及依赖
├── index.html              离线播放器
├── animation.svg           完整 SVG 动画
├── orbit.svg               地月循环预告
│
├── src/                    动画场景与核心逻辑
│   ├── 00-common.js        全局参数与公共函数
│   ├── 02-hook.js          勾指动作
│   ├── 03-title.js         手写片名路径
│   ├── 04-day.js           日轮、行舟等场景
│   ├── 06-space.js         宇宙与地月场景
│   ├── 12-camera.js        镜头运动
│   ├── 13-score.js         歌词时间表
│   ├── 14-type.js          字幕特效
│   ├── 16-painting.js      长卷绘制
│   ├── 17-director.js      场景调度
│   └── ...                 其他场景文件
│
├── vector/                 SVG 矢量渲染
│   ├── plot.js             SVG 图形绘制
│   ├── cache.js            场景资源复用
│   ├── day.js              天色与水雾
│   ├── plates.js           星体及银河纹理
│   ├── sky.js              星河转场
│   └── play.js             SVG 播放控制
│
├── scripts/                构建、渲染与测试脚本
│   ├── build.cjs           项目构建
│   ├── cover.cjs           动态封面生成
│   ├── svg.cjs             SVG 与播放器生成
│   ├── render-tail.cjs     影片渲染
│   ├── test.cjs            渲染测试
│   └── test-svg.cjs        SVG 测试
│
└── web/
    └── player.html         离线播放器模板
```

`.gitignore` 已排除本地媒体、字体、依赖、构建文件与渲染输出。

---

## 二次创作与使用许可

[![CC BY 4.0](https://img.shields.io/badge/Creative_Commons-CC_BY_4.0-2E7D32.svg)](https://creativecommons.org/licenses/by/4.0/deed.zh-hans)

Copyright © 2026 [YukinoShelly](https://github.com/YukinoShelly)

本项目中我有权授权的原创内容采用 **Creative Commons Attribution 4.0 International（CC BY 4.0，知识共享署名 4.0 国际许可协议）** 进行授权。

- [许可协议全文](./LICENSE)
- [中文许可说明](https://creativecommons.org/licenses/by/4.0/deed.zh-hans)
- [English License Summary](https://creativecommons.org/licenses/by/4.0/)

### ✅ 你可以

- 自由下载、阅读、学习和研究本项目。
- 修改 SVG 文件、动画效果、镜头、配色以及相关源码。
- 在本作品的基础上进行改编、再创作和衍生创作。
- 将学习成果或二创作品发布至 Bilibili、YouTube、抖音等平台。
- 制作技术分享、创作过程记录、教程或作品展示视频。
- 获得平台创作激励、充电、赞赏、广告分成等收益。
- 在遵守许可协议的前提下进行商业使用。

在上述许可范围内，**无需额外向我申请授权，也无需向我支付授权费用。**

### 📝 署名要求

公开分享本作品或基于本作品创作的内容时，请按照 CC BY 4.0 协议的要求进行适当署名。

建议在视频简介、作品介绍、片尾、项目 README 或其他合理且方便查看的位置注明以下信息。

| 项目 | 内容 |
| --- | --- |
| 项目名称 | 勾指起誓 · 星海（Pinky Swear） |
| 项目作者 | [YukinoShelly](https://github.com/YukinoShelly) |
| 绘制 | 6.3Astra Ultra |
| 原项目仓库 | [Pinky-Swear-svg-by-6.3Astra](https://github.com/YukinoShelly/Pinky-Swear-svg-by-6.3Astra) |
| 许可协议 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 修改说明 | 如有修改，请简要说明修改情况 |

请保留适用的版权与许可声明，在合理可行的情况下附上原项目链接，并注明是否对原作品进行了修改。

署名时请勿暗示原作者对你的作品、产品或使用方式提供了官方背书。

### 📋 署名示例

如果你不确定如何署名，可以直接参考以下格式。

**中文版本**

```text
本作品基于《勾指起誓 · 星海》SVG 动画进行二次创作。

原项目作者：YukinoShelly
绘制：6.3Astra Ultra
原项目：https://github.com/YukinoShelly/Pinky-Swear-svg-by-6.3Astra
许可协议：CC BY 4.0
https://creativecommons.org/licenses/by/4.0/

修改说明：在原作品基础上进行了部分修改与再创作。
```

**English Version**

```text
This work is based on the SVG animation "Pinky Swear · A Sea of Stars".

Original Project Author: YukinoShelly
Artwork: 6.3Astra Ultra
Repository: https://github.com/YukinoShelly/Pinky-Swear-svg-by-6.3Astra
License: CC BY 4.0
https://creativecommons.org/licenses/by/4.0/

Modifications: Adapted and modified from the original work.
```

以上为署名参考格式，请根据实际使用和修改情况调整。

### 💰 关于商业使用与平台收益

对于基于本项目进行的二次创作，我并不介意创作者通过自己的作品获得收益。

包括但不限于以下形式。

- Bilibili 创作激励计划
- Bilibili 充电、赞赏
- YouTube 广告分成
- 其他平台提供的创作者收益
- 符合许可协议的其他商业使用

我尊重每一位创作者在创作过程中付出的时间、精力和创意，也认为这些付出理应获得相应的回报。

在遵守许可协议及其他相关权利要求的前提下，请放心创作。

### ⚠️ 第三方版权说明

本项目所使用或涉及的歌曲、歌词、演唱录音、字体、参考视频及其他第三方内容，其相关权利归各自权利人所有。

本仓库的 CC BY 4.0 授权仅适用于我有权授权的内容，不包含对第三方作品的额外授权。

公开发布视频、进行商业使用或传播相关内容时，请自行确认所使用的音乐、歌词、字体及其他素材的授权情况，并遵守相关平台规定。

---

## 关于二次创作

非常感谢你喜欢这个作品，也感谢每一位愿意花时间阅读源码、研究动画以及尝试修改它的人。

我非常欢迎并支持大家基于本项目进行二次创作。

对我而言，自己的作品能够给别人带来一些灵感，甚至让人愿意花费时间和精力去学习、探索，并在此基础上创造出属于自己的作品，这本身就是对我莫大的肯定。

你可以尝试改变长卷的颜色，重新设计其中的某个镜头，为它配上另一首喜欢的音乐，或者沿着这两条线，讲述一个完全属于自己的故事。

我很期待看到同一个起点，在不同创作者手中会走向怎样不同的终点。

### 💗 也欢迎把你的作品分享给我

如果你在 Bilibili 发布了基于本项目创作的视频，方便的话，也希望你能在发布时 **@ 一下我**。

| 平台 | 用户名 |
| --- | --- |
| GitHub | [@YukinoShelly](https://github.com/YukinoShelly) |
| Bilibili | **`蔡徐影_`** |

也欢迎通过 [GitHub Issues](https://github.com/YukinoShelly/Pinky-Swear-svg-by-6.3Astra/issues) 分享你的作品、创作过程、修改思路或遇到的问题。

我也很想看看你做的视频！

> 在 Bilibili @ 我或主动分享作品完全出于自愿，不属于许可协议的强制要求。

如果这个项目对你有所帮助，或者你喜欢这部作品，也欢迎点亮右上角的 ⭐ Star。

你的喜欢与支持，就是我继续创作的动力。

---

## 致谢

感谢每一位让这部作品得以诞生的人。

- **ilem** — 词曲创作
- **hanser** — 演唱
- **6.3Astra Ultra** — 绘制
- [《勾指起誓》歌曲原作](https://www.bilibili.com/video/BV1Jb411U7u2/)
- [特效字幕参考作品](https://www.bilibili.com/video/BV1NXCZzNEWZ/)

也感谢每一位观看、收藏、提出建议以及参与二次创作的朋友。

希望这个项目能够成为你下一次创作的灵感。

---

<p align="center">
  <i>从两条线的相遇，到两颗星的共舞。</i>
</p>

<p align="center">
  <i>愿每一次约定，都能穿过山海，抵达星河。</i>
</p>

<p align="center">
  Made with ❤️ by <a href="https://github.com/YukinoShelly">YukinoShelly</a>
</p>

<p align="center">
  © 2026 YukinoShelly · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
</p>
