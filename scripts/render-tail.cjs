// 由 scripts/build.cjs 追加到场景末尾。入口仅在 Node 中使用。
;(async function render() {
  const { parseArgs } = require('node:util');
  const { spawn, execFileSync } = require('node:child_process');
  const fs = require('node:fs'), path = require('node:path');
  const fps = 30, count = 4199;
  const { values: opt, positionals } = parseArgs({
    options: {
      ...Object.fromEntries(['audio', 'out', 'frames', 'seconds', 'time', 'times'].map(key => [key, { type: 'string' }])),
      silent: { type: 'boolean' }, 'no-lyrics': { type: 'boolean' }, help: { type: 'boolean', short: 'h' }
    },
    allowPositionals: true
  });
  const [mode = 'both'] = positionals;
  if (opt.help) {
    console.log([
      'npm run render -- [both|lyrics|clean] [--audio 音源.mp4 | --silent] [--out 目录]',
      '  --frames 300:360 或 --seconds 10:12，包含起点，排除终点。首帧编号为 0。',
      '  默认导出两版静音视频，指定音乐时复制第一个 AAC 音轨。需要 FFmpeg。',
      'npm run render -- still --time 11 [--no-lyrics]',
      'npm run render -- contact --times 11,23.4,29.5 [--no-lyrics]',
      'npm run render -- study',
      '默认目录为 renders/，同名导出文件将被替换。'
    ].join('\n'));
    return;
  }
  if (positionals.length > 1) throw Error('仅接受一个模式，请使用 --help 查看用法。');
  if (mode === 'motionqa') {
    function knot(p,q) {
      function side(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
      let crossings=0, gap=Infinity;
      for(let i=1;i<p.length;i++)for(let j=1;j<q.length;j++){
        const a=p[i-1],b=p[i],d=q[j-1],e=q[j];
        if(side(a,b,d)*side(a,b,e)<0 && side(d,e,a)*side(d,e,b)<0)crossings++;
        gap=Math.min(gap,Math.hypot(b[0]-e[0],b[1]-e[1]));
      }
      return {crossings,gap};
    }
    const knots=[knot(titleInk.R.pts,titleInk.B.pts),knot(thread.lock.pts,thread.mate.pts)];
    const start=skiffCourse(23.66), touch=skiffCourse(24.4), clear=skiffCourse(24.68);
    const drifting=skiffCourse(25.13), entry=titleInk.relay.pos(1);
    const distance=Math.hypot(touch[0]-entry[0],touch[1]-entry[1]);
    const lockX=Array.from({length:31},(_,j)=>skiffCourse(23.66+j/30)[0]).every(v=>v===entry[0]);
    const east=Array.from({length:148},(_,j)=>skiffCourse(24.89+j/30)[0]).every((v,i,ar)=>!i||v>ar[i-1]);
    const level=[17.31,17.8,18.1,18.9,19.05].every(t=>voyage.camera(t)[5]===0);
    // Each title follows a separate path. Only the vermilion line has a
    // pen. Compare both inflows and exits and the two routes to the circle.
    const {R,air,outStroke,verm,dark,relay,exit,circle,B}=titleInk;
    const connections=[
      [R.pos(1),air.pos(0)], [air.pos(1),outStroke.pos(0)], [outStroke.pos(1),verm.pt(0)],
      [verm.pt(1),relay.pos(0)], [B.pos(0),dark.pt(0)], [dark.pt(1),exit.pos(0)],
      [exit.pos(1),circle.pos(0)], [relay.pos(1),dayTip(21.8)], [relay.pos(1),exit.pos(1)]
    ];
    const penGap=Math.max(...Array.from({length:145},(_,i)=>{
      const t=12.43+i/30, a=voyage.nib(t), b=verm.pt(titleInk.write(t));
      return Math.hypot(a[0]-b[0],a[1]-b[1]);
    }));
    const together=[13,14,15,16,17].every(t=>{
      const r=titleInk.write(t), b=titleInk.finish(t);
      return r>0 && r<1 && b>0 && b<1;
    });
    const continuity=connections.map(([a,b])=>Math.hypot(a[0]-b[0],a[1]-b[1]));
    const tangent = Math.max(...circle.pts.map(([x,y])=>Math.abs(Math.hypot(x-485,y+162)-162)));
    const bottom=relay.pts.filter(([x])=>x>=315);
    const straight=bottom.every(([x,y],i)=>y===0 && (!i||x>=bottom[i-1][0]));
    const road = [65.5,66,66.5].map(t=>{
      const cam=voyage.camera(t),p=station(cam),q=tr(p,WAY,BASE);
      const [x,y]=wayTip(t),tip=q(x,y);
      // Locate floor intersections in the ink already drawn, then
      // project a point far in front of the pen on the same two rays.
      const foot=[9,-9].map(v=>{
        let a=x-360,b=x;
        for(let j=0;j<36;j++){
          let mid=(a+b)/2;
          if(q(mid,v)[1]>712)a=mid;else b=mid;
        }
        return q(b,v);
      });
      return {t,tip,foot,aim:q(x+1e6,0)};
    });
    console.log(JSON.stringify({knots,start,touch,clear,drifting,distance,lockX,east,level,continuity,penGap,together,tangent,straight,road}));
    return;
  }

  if (mode === 'qa') return verifySeamContinuity(true);
  if (mode === 'lyricqa') return lyricQA();
  const frame = (time, lyrics = true) => { proof(time); if (lyrics) typography(time); };
  if (mode === 'smoke') {
    const { createHash } = require('node:crypto');
    const report = [11, 12.97, 14.44, 15.4, 16.89, 18.7, 22.43, 23.9, 24.4, 25.13, 25.63, 26.53, 29.5, 30.09, 31.17, 43.55, 58.6, 60.5, 64.71, 65.62, 66, 66.38, 67.61, 68.14, 103.6, 105.95, 109, 113.12, 126.6, 127.4, 129.25, 133].map(time => {
      frame(time);
      const pixels = canvas.data();
      let min = 255, max = 0;
      for (let i = 0; i < pixels.length; i += 4 * 101) {
        min = Math.min(min, pixels[i]); max = Math.max(max, pixels[i]);
      }
      return { time, min, max, hash: createHash('sha256').update(pixels).digest('hex') };
    });
    console.log(JSON.stringify(report));
    return;
  }

  const movie = ['lyrics', 'clean', 'both'].includes(mode);
  if (!movie && !['contact', 'still', 'study'].includes(mode)) throw Error('未知模式，请使用 --help 查看用法。');
  const allowed = ['out', ...(movie ? ['audio', 'silent', 'frames', 'seconds'] :
    mode === 'study' ? [] : [mode === 'still' ? 'time' : 'times', 'no-lyrics'])];
  for (const k of Object.keys(opt)) {
    if (!allowed.includes(k) || opt[k] === '') throw Error(mode + ' 模式的 --' + k + ' 选项无效。');
  }
  const dir = path.resolve(opt.out || 'renders');
  fs.mkdirSync(dir, { recursive: true });
  function write(file, image) {
    const dest = path.join(dir, file);
    fs.writeFileSync(dest, image);
    console.log(dest);
  }
  function instant(s) {
    if (!s.trim() || !(+s >= 0 && +s < count / fps)) throw Error('画面时间越界，请输入秒数。');
    return +s;
  }
  if (mode === 'study') { study(dir); console.log(dir); return; }
  if (mode === 'still') {
    const t = instant(opt.time ?? '11');
    frame(t, !opt['no-lyrics']);
    write('still-' + t + '.png', canvas.toBuffer('image/png'));
    return;
  }
  if (mode === 'contact') {
    const times = (opt.times ?? '11,18,24.5,29.5,32.5,37.8,43.5,108.9,132').split(',').map(instant);
    const cols = Math.ceil(Math.sqrt(times.length)), w = 432, h = 243;
    const board = createCanvas(cols * w, Math.ceil(times.length / cols) * h), a = board.getContext('2d');
    a.fillStyle = '#192a36'; a.fillRect(0, 0, board.width, board.height);
    times.forEach((t, i) => {
      frame(t, !opt['no-lyrics']);
      const x = (i % cols) * w, y = Math.floor(i / cols) * h;
      a.drawImage(canvas, x, y, w, h);
      a.fillStyle = '#192a36'; a.fillRect(x, y, 60, 19);
      a.fillStyle = 'white'; a.font = '12px sans-serif'; a.fillText(t.toFixed(2) + ' s', x + 4, y + 14);
    });
    write('contact.jpg', board.toBuffer('image/jpeg', 93));
    return;
  }

  if (opt.audio && opt.silent) throw Error('--audio 与 --silent 只能选用一个。');
  if (opt.frames && opt.seconds) throw Error('--frames 与 --seconds 只能选用一个。');
  let first = 0, last = count;
  if (opt.frames || opt.seconds) {
    const limits = (opt.frames || opt.seconds).split(':');
    if (limits.length !== 2 || limits.some(x => !x.trim())) throw Error('时间区间请写成 起点:终点。');
    [first, last] = limits.map(x => opt.seconds ? Math.ceil(+x * fps - 1e-8) : +x);
    if (opt.seconds && +limits[1] <= 140) last = Math.min(count, last);
    if (![first, last].every(Number.isInteger) || first < 0 || last > count || first >= last) {
      throw Error('有效帧区间为 0:4199，结束帧不包含在内。');
    }
  }
  verifySeamContinuity(false);
  const audio = opt.audio && path.resolve(opt.audio);
  function command(tool, args) {
    try { return execFileSync(tool, args, { encoding: 'utf8', windowsHide: true }); }
    catch (e) { throw Error(tool + ' 不可用或输入文件无法读取。' + e.message); }
  }
  command('ffmpeg', ['-version']);
  if (audio) {
    if (!fs.statSync(audio).isFile()) throw Error('请指定本地音源文件。');
    const info = JSON.parse(command('ffprobe', ['-v', 'error', '-select_streams', 'a:0', '-show_entries',
      'stream=codec_name,duration:format=duration', '-of', 'json', audio]));
    const track = info.streams?.[0];
    if (track?.codec_name !== 'aac') throw Error('首条音轨需要为 AAC，检测到 ' + (track?.codec_name || '无音轨') + '。');
    const duration = Number(track.duration) || Number(info.format?.duration);
    if (!Number.isFinite(duration)) throw Error('无法确认音轨时长，请使用包含时长信息的 AAC 文件。');
    // MP4 的视频帧与 AAC 包边界不同。保留两帧容差，局部片段只检查末端覆盖。
    const full = first === 0 && last === count;
    if (duration * fps + 2 < last || (full && duration * fps > count + 2)) {
      throw Error('首轨长 ' + duration.toFixed(3) + ' 秒。' + (full
        ? '全片音源需约 ' + (count / fps).toFixed(3) + ' 秒。'
        : '该区间需覆盖至 ' + (last / fps).toFixed(3) + ' 秒。'));
    }
  }
  const suffix = (first || last !== count) ? '_' + first + '-' + last : '';
  const jobs = (mode === 'both' ? ['clean', 'lyrics'] : [mode]).map(kind => {
    const label = kind === 'clean' ? '无歌词版' : '特效歌词版';
    const file = path.join(dir, '勾指起誓_星海_' + label + suffix + '.mp4');
    if (audio && fs.existsSync(file)) {
      const a = fs.statSync(audio), b = fs.statSync(file);
      if (a.dev === b.dev && a.ino === b.ino) throw Error('导出路径与输入音源重合。');
    }
    return { kind, label, file };
  });
  function start(job) {
    const sound = !audio ? ['-an'] : [
      ...(first ? ['-ss', String(first / fps)] : []), '-vn', '-i', audio,
      '-map', '0:v:0', '-map', '1:a:0', '-c:a', 'copy',
      ...(first ? ['-ss', '0'] : []), ...(first || last !== count ? ['-t', String((last - first) / fps)] : [])
    ];
    const args = ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pixel_format', 'rgba',
      '-video_size', W + 'x' + H, '-framerate', String(fps), '-i', 'pipe:0', ...sound,
      '-map_metadata', '-1', '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p',
      '-c:v', 'libx264', '-threads', '3', '-crf', '16', '-preset', 'veryfast', '-x264-params', 'keyint=90:aq-mode=3',
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-metadata', 'artist=hanser', '-metadata', 'comment=绘制 6.3Astra Ultra',
      '-metadata', 'title=勾指起誓 · 星海 · ' + job.label, '-movie_timescale', '441000', '-movflags', '+faststart', job.file];
    const child = spawn('ffmpeg', args, { stdio: ['pipe', 'ignore', 'inherit'], windowsHide: true });
    job.child = child;
    const failed = e => { job.error = e; };
    child.on('error', failed);
    child.stdin.on('error', failed);
    job.done = new Promise(resolve => child.once('close', code => {
      if (code !== 0) job.error ||= Error('FFmpeg 编码失败，退出码 ' + code);
      resolve();
    }));
  }
  function send(job) {
    if (job.error) throw job.error;
    // 保留像素快照，下一次在同一画布叠字时不会改动正在写入的无歌词帧。
    const pixels = Buffer.from(canvas.data());
    return new Promise((resolve, reject) => {
      job.child.stdin.write(pixels, e => e ? reject(e) : resolve());
    });
  }
  try {
    jobs.forEach(start);
    for (let n = first; n < last; n++) {
      const t = n / fps;
      proof(t);
      const pending = jobs.map(job => {
        if (job.kind === 'lyrics') typography(t);
        return send(job);
      });
      await Promise.all(pending);
      if ((n - first) % 210 === 0) console.log('已渲染 ' + (n - first + 1) + ' / ' + (last - first) + ' 帧');
    }
    for (const job of jobs) job.child.stdin.end();
    await Promise.all(jobs.map(job => job.done));
    for (const job of jobs) { if (job.error) throw job.error; console.log(job.file); }
  } catch (e) {
    for (const job of jobs) job.child?.kill();
    throw e;
  }
})().catch(e => { console.error(e.message); process.exitCode = 1; });
