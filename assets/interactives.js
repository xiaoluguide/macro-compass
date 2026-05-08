/* =============================================================
   交互可视化 · Interactives
   ----------------------------------------------------------------
   - isocost  · 等成本线交互（拖 w/p 看技术选择）
   - malthus  · Malthus 循环动画
   - gdp      · GDP 拼图（拖 C/I/G/X/M 看变化）
============================================================= */

(function () {
  'use strict';

  /* ============================================================
     公用：根据 type 渲染一个交互块
     ============================================================ */
  window.MacroInteractives = {
    render: function (host, type) {
      switch (type) {
        case 'isocost': return renderIsocost(host);
        case 'malthus': return renderMalthus(host);
        case 'gdp':     return renderGdp(host);
        default:        host.textContent = '未知交互类型: ' + type;
      }
    }
  };

  function shell(host, opts) {
    host.innerHTML = '';
    host.classList.add('iv-card');
    const head = document.createElement('div');
    head.className = 'iv-card-head';
    head.innerHTML = `
      <div class="iv-card-title">${opts.icon || '🎛️'} <span>${opts.title}</span></div>
      <span class="iv-card-tag">交互</span>
    `;
    host.appendChild(head);
    if (opts.hint) {
      const hint = document.createElement('div');
      hint.className = 'iv-card-hint';
      hint.innerHTML = opts.hint;
      host.appendChild(hint);
    }
    return host;
  }

  /* ============================================================
     交互 1: 等成本线 Isocost
     ============================================================ */
  function renderIsocost(host) {
    shell(host, {
      icon: '⚒️',
      title: 'Isocost · 拖 w / p 看企业的"最优技术"如何切换',
      hint: '拖动下方两个滑块改变 <strong>工资 w</strong> 和 <strong>煤炭单价 p</strong>。下方等成本线（虚线）会跟着变斜率，绿色那个就是当前最便宜的技术。<br><span style="color: var(--text-soft);">5 种技术 (A: 1工/6煤  B: 4工/2煤  C: 3工/7煤  D: 5工/5煤  E: 10工/1煤)</span>'
    });

    const controls = document.createElement('div');
    controls.className = 'iv-controls';
    controls.innerHTML = `
      <div class="iv-control">
        <label>工资 <code>w</code> &nbsp; <strong id="iv-w-val">£10</strong></label>
        <input type="range" id="iv-w" min="2" max="30" value="10" step="1">
      </div>
      <div class="iv-control">
        <label>煤炭单价 <code>p</code> &nbsp; <strong id="iv-p-val">£20</strong></label>
        <input type="range" id="iv-p" min="2" max="30" value="20" step="1">
      </div>
    `;
    host.appendChild(controls);

    const stage = document.createElement('div');
    stage.className = 'iv-stage';
    host.appendChild(stage);

    const results = document.createElement('div');
    results.className = 'iv-results';
    host.appendChild(results);

    const techs = [
      { name: 'A', L: 1,  R: 6 },
      { name: 'B', L: 4,  R: 2 },
      { name: 'C', L: 3,  R: 7 },
      { name: 'D', L: 5,  R: 5 },
      { name: 'E', L: 10, R: 1 }
    ];

    function update() {
      const w = +host.querySelector('#iv-w').value;
      const p = +host.querySelector('#iv-p').value;
      host.querySelector('#iv-w-val').textContent = '£' + w;
      host.querySelector('#iv-p-val').textContent = '£' + p;

      const costs = techs.map(t => Object.assign({}, t, { cost: w * t.L + p * t.R }));
      const minCost = Math.min(...costs.map(c => c.cost));

      // SVG 绘图
      const W = 480, H = 320;
      const padL = 50, padR = 24, padT = 20, padB = 44;
      const xMax = 11, yMax = 8;
      const sx = (x) => padL + (x / xMax) * (W - padL - padR);
      const sy = (y) => H - padB - (y / yMax) * (H - padT - padB);

      // 等成本线：在 minCost 处 → x 轴 (R=0): L=cost/w；y 轴 (L=0): R=cost/p
      const xWhenLAxis = minCost / w; // L 轴上的 R=0 对应 L
      const yWhenRAxis = minCost / p; // y 轴上的 L=0 对应 R

      let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:520px">`;
      // 背景网格
      for (let i = 0; i <= xMax; i++) {
        svg += `<line x1="${sx(i)}" y1="${padT}" x2="${sx(i)}" y2="${H-padB}" stroke="#EBE3D6" stroke-width="0.7"/>`;
      }
      for (let j = 0; j <= yMax; j++) {
        svg += `<line x1="${padL}" y1="${sy(j)}" x2="${W-padR}" y2="${sy(j)}" stroke="#EBE3D6" stroke-width="0.7"/>`;
      }
      // 坐标轴
      svg += `<line x1="${padL}" y1="${H-padB}" x2="${W-padR}" y2="${H-padB}" stroke="#8C8377" stroke-width="1.2"/>`;
      svg += `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H-padB}" stroke="#8C8377" stroke-width="1.2"/>`;

      // 轴标
      svg += `<text x="${W/2}" y="${H-12}" text-anchor="middle" font-size="12" fill="#5A524A">工人数 L (横轴)</text>`;
      svg += `<text x="14" y="${(padT+H-padB)/2}" text-anchor="middle" font-size="12" fill="#5A524A" transform="rotate(-90 14 ${(padT+H-padB)/2})">煤炭吨数 R (纵轴)</text>`;

      // 刻度
      for (let i = 0; i <= xMax; i+=2) {
        svg += `<text x="${sx(i)}" y="${H-padB+16}" text-anchor="middle" font-size="10" fill="#8C8377">${i}</text>`;
      }
      for (let j = 0; j <= yMax; j+=2) {
        svg += `<text x="${padL-8}" y="${sy(j)+4}" text-anchor="end" font-size="10" fill="#8C8377">${j}</text>`;
      }

      // 等成本线
      const x1 = 0, y1 = yWhenRAxis;
      const x2 = xWhenLAxis, y2 = 0;
      svg += `<line x1="${sx(x1)}" y1="${sy(y1)}" x2="${sx(x2)}" y2="${sy(y2)}"
              stroke="#9CAB97" stroke-width="2.2" stroke-dasharray="6 4"/>`;

      // 在等成本线一端写"成本 = £xx"
      svg += `<text x="${sx(x2)+6}" y="${sy(y2)-6}" font-size="11.5" fill="#7A8C76" font-weight="600">成本 = £${minCost}</text>`;

      // 5 个技术点
      costs.forEach(t => {
        const cx = sx(t.L), cy = sy(t.R);
        const isBest = t.cost === minCost;
        const fill = isBest ? '#7A8C76' : '#B89578';
        const r = isBest ? 9 : 6;
        svg += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"
                stroke="#fff" stroke-width="2"/>`;
        svg += `<text x="${cx}" y="${cy+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${t.name}</text>`;
        // 旁边显示成本
        svg += `<text x="${cx+12}" y="${cy-8}" font-size="10.5" fill="${isBest ? '#7A8C76' : '#857B6E'}" font-weight="${isBest ? 700 : 500}">£${t.cost}</text>`;
      });

      svg += `</svg>`;
      stage.innerHTML = svg;

      // 结果卡片
      results.innerHTML = costs.map(t => {
        const isBest = t.cost === minCost;
        return `<div class="iv-result ${isBest ? 'best' : ''}">
          <strong>${t.name}: £${t.cost}</strong>
          ${t.L} 工 + ${t.R} 煤
          ${isBest ? ' ✨' : ''}
        </div>`;
      }).join('');
    }

    host.querySelector('#iv-w').addEventListener('input', update);
    host.querySelector('#iv-p').addEventListener('input', update);
    update();
  }

  /* ============================================================
     交互 2: Malthus 循环动画
     ============================================================ */
  function renderMalthus(host) {
    shell(host, {
      icon: '🌾',
      title: 'Malthusian Trap · 看人口、生活水平如何陷入循环',
      hint: '点击下面"开始循环"按钮，观察 Malthus 模型里 4 个变量如何<em>互相驱动</em>，最终把人均收入压回生存水平。'
    });

    const stage = document.createElement('div');
    stage.className = 'malthus-stage';
    stage.innerHTML = `
      <div class="malthus-cycle">
        <div class="malthus-node" data-step="0">
          🌱 <strong>技术或好运提升</strong><br>
          <span style="color: var(--text-mute); font-size: 11.5px;">step 1 · 起点</span>
        </div>
        <div class="malthus-arrow right">→</div>
        <div class="malthus-node" data-step="1">
          📈 <strong>劳动平均产品上升</strong><br>
          <span style="color: var(--text-mute); font-size: 11.5px;">step 2 · 人均收入↑</span>
        </div>
        <div class="malthus-arrow up">→</div>
        <div></div>
        <div class="malthus-arrow down">→</div>
        <div class="malthus-node" data-step="3">
          📉 <strong>劳动平均产品递减</strong><br>
          <span style="color: var(--text-mute); font-size: 11.5px;">step 4 · 人均收入↓</span>
        </div>
        <div class="malthus-arrow left">→</div>
        <div class="malthus-node" data-step="2">
          👨‍👩‍👧 <strong>人口扩张</strong><br>
          <span style="color: var(--text-mute); font-size: 11.5px;">step 3 · 收入回流</span>
        </div>
      </div>
      <div style="display:flex; gap: 10px; align-items: center; flex-wrap:wrap; margin-top: 6px;">
        <button class="btn btn-primary" id="malthus-play">▶ 开始循环</button>
        <button class="btn" id="malthus-stop">⏸ 暂停</button>
        <button class="btn" id="malthus-reset">↺ 重置</button>
        <span style="font-size: 12.5px; color: var(--text-mute); margin-left:auto;" id="malthus-status">点击"开始"看 Malthus 陷阱怎么形成</span>
      </div>
      <div class="callout callout-tip" style="margin-top: 14px;">
        最终结论：技术进步只在<em>短期</em>提升收入，在 Malthus 模型的长期均衡里，人均收入回到生存水平。要打破循环，需要<strong>持续不断的技术进步</strong>。
      </div>
    `;
    host.appendChild(stage);

    const nodes = stage.querySelectorAll('.malthus-node');
    let step = 0;
    let timer = null;

    function tick() {
      nodes.forEach(n => n.classList.remove('highlight'));
      const cur = stage.querySelector(`.malthus-node[data-step="${step}"]`);
      if (cur) cur.classList.add('highlight');
      const stories = [
        '🌱 起点：好年成或新技术让产量提升',
        '📈 因为产出多了，每人能分到更多 → 生活水平上升',
        '👨‍👩‍👧 生活变好 → 人口扩张（婴儿潮）',
        '📉 但土地固定，人均土地变少 → 劳动平均产品递减'
      ];
      stage.querySelector('#malthus-status').textContent = stories[step];
      step = (step + 1) % 4;
    }

    host.querySelector('#malthus-play').addEventListener('click', () => {
      if (timer) return;
      tick();
      timer = setInterval(tick, 1800);
    });
    host.querySelector('#malthus-stop').addEventListener('click', () => {
      if (timer) { clearInterval(timer); timer = null; }
    });
    host.querySelector('#malthus-reset').addEventListener('click', () => {
      if (timer) { clearInterval(timer); timer = null; }
      step = 0;
      nodes.forEach(n => n.classList.remove('highlight'));
      stage.querySelector('#malthus-status').textContent = '点击"开始"看 Malthus 陷阱怎么形成';
    });
  }

  /* ============================================================
     交互 3: GDP 拼图
     ============================================================ */
  function renderGdp(host) {
    shell(host, {
      icon: '📊',
      title: 'GDP 拼图 · 拖动 4 个分项看 Y = C + I + G + X − M',
      hint: '调整 <strong>C / I / G / X / M</strong> 任一滑块，下面的彩色长条会即时变化。看看不同国家的 GDP 结构差异——比如美国 C 占比高，中国 I 占比高。'
    });

    const controls = document.createElement('div');
    controls.className = 'iv-controls';
    controls.innerHTML = `
      <div class="iv-control">
        <label>消费 C &nbsp; <strong id="gdp-c-val">600</strong></label>
        <input type="range" id="gdp-c" min="100" max="1000" value="600" step="10">
      </div>
      <div class="iv-control">
        <label>投资 I &nbsp; <strong id="gdp-i-val">200</strong></label>
        <input type="range" id="gdp-i" min="0" max="800" value="200" step="10">
      </div>
      <div class="iv-control">
        <label>政府支出 G &nbsp; <strong id="gdp-g-val">150</strong></label>
        <input type="range" id="gdp-g" min="0" max="500" value="150" step="10">
      </div>
      <div class="iv-control">
        <label>出口 X &nbsp; <strong id="gdp-x-val">100</strong></label>
        <input type="range" id="gdp-x" min="0" max="500" value="100" step="10">
      </div>
      <div class="iv-control">
        <label>进口 M &nbsp; <strong id="gdp-m-val">80</strong></label>
        <input type="range" id="gdp-m" min="0" max="500" value="80" step="10">
      </div>
    `;
    host.appendChild(controls);

    const presetWrap = document.createElement('div');
    presetWrap.className = 'pomo-presets';
    presetWrap.style.marginBottom = '14px';
    presetWrap.innerHTML = `
      <span style="color: var(--text-mute); font-size: 12.5px; margin-right: 6px;">预设：</span>
      <button class="pomo-preset" data-preset="us">🇺🇸 美国 (高 C)</button>
      <button class="pomo-preset" data-preset="cn">🇨🇳 中国 (高 I)</button>
      <button class="pomo-preset" data-preset="de">🇩🇪 德国 (高 X)</button>
    `;
    host.appendChild(presetWrap);

    const stage = document.createElement('div');
    stage.style.padding = '14px 0';
    host.appendChild(stage);

    const results = document.createElement('div');
    results.className = 'iv-results';
    host.appendChild(results);

    function getVals() {
      return ['c', 'i', 'g', 'x', 'm'].reduce((acc, k) => {
        acc[k] = +host.querySelector('#gdp-'+k).value;
        return acc;
      }, {});
    }

    function setVals(vs) {
      Object.entries(vs).forEach(([k, v]) => {
        const el = host.querySelector('#gdp-'+k);
        if (el) el.value = v;
      });
      update();
    }

    function update() {
      const v = getVals();
      const gdp = v.c + v.i + v.g + v.x - v.m;
      ['c','i','g','x','m'].forEach(k => {
        host.querySelector('#gdp-'+k+'-val').textContent = v[k];
      });

      // bar - 5 段
      const total = v.c + v.i + v.g + v.x; // 不含 M
      stage.innerHTML = `
        <div style="font-size: 13px; color: var(--text-mute); margin-bottom: 8px;">
          各分项贡献（M 单独显示，因为它是<em>负贡献</em>）：
        </div>
        <div class="gdp-bar">
          <div class="gdp-seg c" style="flex:${v.c};">
            <span class="gdp-seg-label">C</span>
            <span class="gdp-seg-num">${v.c}</span>
          </div>
          <div class="gdp-seg i" style="flex:${v.i};">
            <span class="gdp-seg-label">I</span>
            <span class="gdp-seg-num">${v.i}</span>
          </div>
          <div class="gdp-seg g" style="flex:${v.g};">
            <span class="gdp-seg-label">G</span>
            <span class="gdp-seg-num">${v.g}</span>
          </div>
          <div class="gdp-seg nx" style="flex:${v.x};">
            <span class="gdp-seg-label">X</span>
            <span class="gdp-seg-num">${v.x}</span>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 10px; margin-top: 8px; font-size: 13px;">
          <span style="color: var(--warmred); font-weight: 600;">− 进口 M = ${v.m}</span>
          <span style="color: var(--text-mute);">（这部分是别的国家产的，要从 GDP 扣掉）</span>
        </div>
      `;

      results.innerHTML = `
        <div class="iv-result best" style="grid-column: 1 / -1;">
          <strong>GDP = Y = C + I + G + X − M = ${v.c} + ${v.i} + ${v.g} + ${v.x} − ${v.m} = ${gdp}</strong>
          各分项占比：C ${(v.c/total*100).toFixed(0)}% · I ${(v.i/total*100).toFixed(0)}% · G ${(v.g/total*100).toFixed(0)}% · X ${(v.x/total*100).toFixed(0)}%
        </div>
      `;
    }

    presetWrap.querySelectorAll('.pomo-preset').forEach(btn => {
      btn.addEventListener('click', () => {
        const preset = btn.dataset.preset;
        if (preset === 'us') setVals({ c: 700, i: 180, g: 150, x: 100, m: 130 });
        if (preset === 'cn') setVals({ c: 380, i: 470, g: 140, x: 230, m: 220 });
        if (preset === 'de') setVals({ c: 530, i: 200, g: 200, x: 470, m: 400 });
      });
    });

    ['c','i','g','x','m'].forEach(k => {
      host.querySelector('#gdp-'+k).addEventListener('input', update);
    });
    update();
  }

})();
