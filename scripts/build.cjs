// 在同一作用域里依编号拼接场景。Node 和浏览器共用动画、相机与字幕逻辑。
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8').replace(/^\uFEFF/, '');
const files = fs.readdirSync(path.join(root, 'src')).filter(f => /^\d{2}-.+\.js$/.test(f)).sort();
if (!files.length) throw Error('src/ 中没有按 00-common.js 格式命名的场景。');
if (new Set(files.map(f => f.slice(0, 2))).size !== files.length) throw Error('场景编号重复。');

const scenes = files.map(f => read('src/' + f).trim()).join('\n\n');
const node = scenes + '\n\n' + read('scripts/render-tail.cjs');

fs.mkdirSync(path.join(root, 'build'), { recursive: true });
fs.writeFileSync(path.join(root, 'build/scroll.cjs'), node);
console.log('已生成 build/scroll.cjs，共 ' + files.length + ' 个场景文件。');
require('./cover.cjs');
require('./svg.cjs');
