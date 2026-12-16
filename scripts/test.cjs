// 真正调用交付的命令行工具。测试不需要音乐和 FFmpeg。
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const file = require('node:path').resolve(__dirname, '../build/scroll.cjs');
function run(mode) {
  const result = execFileSync(process.execPath, [file, mode], { encoding: 'utf8', windowsHide: true });
  return JSON.parse(result.trim().split(/\r?\n/).at(-1));
}

const seams = run('qa');
assert.ok(seams.length && seams.every(s => Number.isFinite(s.max) && s.max < 1), '镜头接缝位置偏差过大');
console.log('接缝通过，共 ' + seams.length + ' 处。最大偏差 ' + Math.max(...seams.map(s => s.max)) + ' 设计像素。');
const lyrics = run('lyricqa');
assert.ok(lyrics.count > 0);
assert.deepEqual(lyrics.problems, []);
console.log('字幕排版通过，共 ' + lyrics.count + ' 组。');
const screenshots = run('smoke');
assert.ok(screenshots.length >= 3 && screenshots.every(s => s.max - s.min > 30), '成帧对比度异常');
assert.equal(new Set(screenshots.map(s => s.hash)).size, screenshots.length, '测试镜头意外重复');
console.log('实绘通过，抽查时间为 ' + screenshots.map(s => s.time).join('、') + ' 秒。');

const motion=run('motionqa');
assert.ok(motion.continuity.length===9 && Math.max(...motion.continuity)<1e-5,'题名笔路存在断点');
console.log('片名连笔与进出线共 9 处，最大间距为 '+Math.max(...motion.continuity).toFixed(6)+'。');
assert.ok(motion.together && motion.penGap<1e-5,'两条线须分别行进，笔尖应始终落在朱线上');
console.log('双线同步，145 帧中笔尖偏离红线的最大距离为 '+motion.penGap.toFixed(6)+'。');
assert.ok(motion.level && motion.knots.every(p=>p.crossings===0 && p.gap>6),'标题或勾指路径异常');
assert.ok(motion.lockX && motion.distance<1e-5 && motion.start[1]<0 && motion.clear[1]>0,'船未从圆底交点下行');
assert.ok(motion.east && motion.drifting[0]>motion.touch[0],'船未按歌词节拍向右行驶');
console.log('勾指、片名、行舟通过。第 732 帧船底与圆底交点距离为 '+motion.distance+'。');
const fs=require('node:fs');
const player=fs.readFileSync(require('node:path').resolve(__dirname, '../index.html'),'utf8');
assert.ok(!player.includes('/*__SCENES__*/') && player.includes('skiffCourse('));
const blocks=[...player.matchAll(/<script(?: [^>]*)?>([\s\S]*?)<\/script>/gi)];
assert.ok(blocks.length);
for(const block of blocks)new Function(block[1]);
console.log('离线播放器已内嵌完整场景，脚本语法检查通过。');

assert.ok(motion.tangent<1e-6 && motion.straight,'圆底切点或朱线出现多余回环');
const [before,head,after]=motion.road;
assert.ok(Math.abs(head.tip[0]-653)<5 && Math.abs(head.tip[1]-426)<5,'笔尖没有保持在跟拍位置');
assert.ok(Math.abs(head.aim[1]-220)<5 && Math.abs(head.aim[0]-667)<8,'视线未对准远方地平线');
assert.ok(head.foot[0][0]>680 && head.foot[1][0]<620 && head.foot.every(p=>Math.abs(p[1]-712)<1),'前景透视不足');
assert.ok(before.foot[0][0]<475 && after.foot[0][0]<475,'缺少转入、转出的动作');
console.log('圆底切线与低机位投影通过，66 秒笔尖位于 '+head.tip.map(x=>x.toFixed(1)).join('、')+'。');
