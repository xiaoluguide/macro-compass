/* =============================================================
   高亮笔记 · Highlights & Annotations
   ----------------------------------------------------------------
   全盘参考 I&F Hub 的实现，适配 Macro Compass 单页应用
   - 在每个 Unit 详情视图里允许选中文字 → 高亮 / 批注
   - 三色：🌼 重点 / 🌸 疑问 / 🌿 已掌握
   - LocalStorage 按 unit-id 分组存
   - 切换 unit / 视图后自动还原已有高亮
============================================================= */

(function () {
  'use strict';

  const STORAGE_KEY = 'macro-compass.highlights.v1';
  const COLORS = {
    yellow: { name: '重点',   emoji: '🌼' },
    pink:   { name: '疑问',   emoji: '🌸' },
    green:  { name: '已掌握', emoji: '🌿' }
  };
  const CONTEXT_LEN = 30;
  const MIN_TEXT_LEN = 2;

  /* ============================================================
     当前页 key —— 单页应用按 unit-X / view 区分
     ============================================================ */
  function currentPageKey() {
    const unitDetail = document.getElementById('view-unit');
    if (unitDetail && unitDetail.classList.contains('active') && window.MacroState && MacroState.currentUnit) {
      return 'unit-' + MacroState.currentUnit;
    }
    return null; // 其他视图不允许高亮
  }

  /* ============================================================
     数据存取
     ============================================================ */
  function load() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
    catch (e) { return {}; }
  }
  function save(data) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
    catch (e) { console.warn('localStorage 写入失败：', e); }
  }
  function getList(pageKey) {
    return (load()[pageKey] || []);
  }
  function setList(pageKey, list) {
    const all = load();
    all[pageKey] = list;
    save(all);
  }
  function addItem(pageKey, h) {
    const list = getList(pageKey);
    list.push(h);
    setList(pageKey, list);
  }
  function patchItem(pageKey, id, patch) {
    const list = getList(pageKey);
    const idx = list.findIndex(h => h.id === id);
    if (idx >= 0) {
      list[idx] = Object.assign({}, list[idx], patch);
      setList(pageKey, list);
    }
  }
  function removeItem(pageKey, id) {
    setList(pageKey, getList(pageKey).filter(h => h.id !== id));
  }

  // 暴露给外部统计错题/笔记数等
  window.MacroHighlights = {
    countAll: function () {
      const data = load();
      let total = 0;
      Object.values(data).forEach(list => total += (list || []).length);
      return total;
    },
    listAll: function () {
      const data = load();
      const result = [];
      Object.entries(data).forEach(([key, list]) => {
        (list || []).forEach(h => result.push(Object.assign({ pageKey: key }, h)));
      });
      return result;
    },
    refresh: function () {
      const k = currentPageKey();
      if (!k) return;
      restoreAll();
      renderOverview();
    }
  };

  /* ============================================================
     选区辅助
     ============================================================ */
  function getRoot() {
    return document.getElementById('unitDetail');
  }

  function getSelectionData() {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return null;

    const range = sel.getRangeAt(0);
    const text = sel.toString();
    const trimmed = text.trim();
    if (!trimmed || trimmed.length < MIN_TEXT_LEN) return null;

    const node = range.commonAncestorContainer;
    const elNode = node.nodeType === 1 ? node : node.parentElement;
    if (!elNode) return null;

    if (elNode.closest('textarea, input, button, .hl-toolbar, .hl-popup, .hl-overlay, .hl-overview, .iv-card, .pomo-modal, .cmdk-panel, .anchor-list')) return null;

    const root = getRoot();
    if (!root || !root.contains(elNode)) return null;
    if (elNode.closest('mark.hl')) return null;

    const mainText = root.textContent;
    const idx = mainText.indexOf(text);
    const before = idx > 0 ? mainText.slice(Math.max(0, idx - CONTEXT_LEN), idx) : '';
    const after  = idx >= 0 ? mainText.slice(idx + text.length, idx + text.length + CONTEXT_LEN) : '';

    return { text: text, range: range, before: before, after: after };
  }

  /* ============================================================
     Range → <mark> 包裹
     ============================================================ */
  function wrapRange(range, color, id, hasNote) {
    const mark = document.createElement('mark');
    mark.className = 'hl hl-' + color + (hasNote ? ' has-note' : '');
    mark.dataset.id = id;
    try {
      range.surroundContents(mark);
    } catch (e) {
      try {
        const frag = range.extractContents();
        mark.appendChild(frag);
        range.insertNode(mark);
      } catch (e2) {
        console.warn('包裹失败：', e2);
        return null;
      }
    }
    return mark;
  }

  function unwrapMark(mark) {
    const parent = mark.parentNode;
    if (!parent) return;
    while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
    parent.removeChild(mark);
    parent.normalize();
  }

  /* ============================================================
     工具栏
     ============================================================ */
  function hideToolbar() {
    document.querySelectorAll('.hl-toolbar').forEach(el => el.remove());
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c];
    });
  }

  function showToolbar(rect, opts) {
    hideToolbar();
    const tb = document.createElement('div');
    const hasNote = !!(opts.noteText && opts.noteText.trim());
    tb.className = 'hl-toolbar' + (hasNote ? ' hl-toolbar-with-note' : '');

    const colorBtns = Object.keys(COLORS).map(c => {
      const info = COLORS[c];
      return `<button type="button" class="hl-tb-btn hl-tb-${c}" data-color="${c}" title="${info.name}">${info.emoji}</button>`;
    }).join('');
    const noteBtn = `<button type="button" class="hl-tb-btn hl-tb-note" data-action="note" title="${hasNote ? '编辑批注' : '添加批注'}">${hasNote ? '✏️' : '📝'}</button>`;
    const delBtn = opts.isExisting ? `<button type="button" class="hl-tb-btn hl-tb-del" data-action="del" title="删除">❌</button>` : '';

    let html = '';
    if (hasNote) {
      html += `<div class="hl-toolbar-note">💬 ${escapeHtml(opts.noteText)}</div>`;
      html += `<div class="hl-toolbar-actions">${colorBtns}${noteBtn}${delBtn}</div>`;
    } else {
      html = colorBtns + noteBtn + delBtn;
    }
    tb.innerHTML = html;
    document.body.appendChild(tb);

    const tbRect = tb.getBoundingClientRect();
    let top = rect.top + window.scrollY - tbRect.height - 10;
    if (top < window.scrollY + 8) top = rect.bottom + window.scrollY + 8;
    let left = rect.left + window.scrollX + (rect.width - tbRect.width) / 2;
    if (left < 8) left = 8;
    if (left + tbRect.width > window.innerWidth - 8) left = window.innerWidth - tbRect.width - 8;
    tb.style.top = top + 'px';
    tb.style.left = left + 'px';

    tb.addEventListener('click', function (e) {
      const btn = e.target.closest('button');
      if (!btn) return;
      const color = btn.dataset.color;
      const action = btn.dataset.action;
      if (color && opts.onColor) opts.onColor(color);
      else if (action === 'note' && opts.onNote) opts.onNote();
      else if (action === 'del' && opts.onDelete) opts.onDelete();
      hideToolbar();
    });
  }

  /* ============================================================
     批注弹窗
     ============================================================ */
  function showNotePopup(currentNote, onSave) {
    document.querySelectorAll('.hl-overlay').forEach(el => el.remove());
    const overlay = document.createElement('div');
    overlay.className = 'hl-overlay';
    overlay.innerHTML = `
      <div class="hl-popup">
        <h4>📝 ${currentNote ? '编辑批注' : '添加批注'}</h4>
        <textarea placeholder="为什么这样？复习这里！考试常考……（Cmd/Ctrl+Enter 保存）"></textarea>
        <div class="hl-popup-actions">
          <button type="button" class="hl-popup-cancel">取消</button>
          <button type="button" class="hl-popup-save">保存</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const ta = overlay.querySelector('textarea');
    ta.value = currentNote || '';
    setTimeout(() => ta.focus(), 50);

    function close() { overlay.remove(); }

    overlay.querySelector('.hl-popup-cancel').onclick = close;
    overlay.querySelector('.hl-popup-save').onclick = function () {
      onSave(ta.value.trim());
      close();
    };
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
    ta.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        onSave(ta.value.trim());
        close();
      }
      if (e.key === 'Escape') close();
    });
  }

  /* ============================================================
     新建高亮
     ============================================================ */
  function createHighlight(selData, color, note) {
    const pageKey = currentPageKey();
    if (!pageKey) return;
    const id = 'h-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
    const item = {
      id: id,
      text: selData.text,
      color: color,
      note: note || '',
      timestamp: Date.now(),
      before: selData.before,
      after: selData.after
    };
    const mark = wrapRange(selData.range, color, id, !!note);
    if (!mark) {
      alert('这段选区跨了复杂结构（如表格、公式块），请尝试只选一个段落内的文字 🙏');
      return;
    }
    if (note) mark.title = note;
    addItem(pageKey, item);
    renderOverview();
    window.getSelection().removeAllRanges();
  }

  /* ============================================================
     还原高亮
     ============================================================ */
  function restoreAll() {
    const pageKey = currentPageKey();
    if (!pageKey) return;
    const list = getList(pageKey);
    if (!list.length) return;
    const root = getRoot();
    if (!root) return;

    list.forEach(function (h) {
      if (root.querySelector('mark.hl[data-id="' + h.id + '"]')) return;
      const range = findRange(root, h);
      if (range) {
        const mark = wrapRange(range, h.color, h.id, !!h.note);
        if (mark && h.note) mark.title = h.note;
      }
    });
  }

  function findRange(root, h) {
    const target = h.before + h.text + h.after;
    const fullText = root.textContent;
    let startIdx = fullText.indexOf(target);
    if (startIdx < 0 && h.text.length >= 6) {
      startIdx = fullText.indexOf(h.text);
      if (startIdx < 0) return null;
    } else if (startIdx < 0) {
      return null;
    } else {
      startIdx += h.before.length;
    }
    const textEnd = startIdx + h.text.length;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.parentElement) return NodeFilter.FILTER_REJECT;
        if (node.parentElement.closest('.hl-overview, .hl-toolbar, .hl-popup, .hl-overlay, .iv-card, script, style')) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    let pos = 0;
    let startNode = null, startOffset = 0;
    let endNode = null, endOffset = 0;
    let node;
    while ((node = walker.nextNode())) {
      const len = node.textContent.length;
      if (!startNode && pos + len > startIdx) {
        startNode = node;
        startOffset = startIdx - pos;
      }
      if (startNode && pos + len >= textEnd) {
        endNode = node;
        endOffset = textEnd - pos;
        break;
      }
      pos += len;
    }
    if (!startNode || !endNode) return null;

    try {
      const range = document.createRange();
      range.setStart(startNode, startOffset);
      range.setEnd(endNode, endOffset);
      return range;
    } catch (e) { return null; }
  }

  /* ============================================================
     总览面板
     ============================================================ */
  function renderOverview() {
    const root = getRoot();
    if (!root) return;
    const pageKey = currentPageKey();
    if (!pageKey) return;

    let overview = root.querySelector(':scope > .hl-overview');
    if (!overview) {
      overview = document.createElement('div');
      overview.className = 'hl-overview';
      root.appendChild(overview);
    }

    const list = getList(pageKey);
    if (list.length === 0) {
      overview.innerHTML = '<details class="hl-overview-details">'
        + '<summary>📝 本页笔记总览（0 条）</summary>'
        + '<div class="hl-overview-empty">还没有笔记。<u>选中任何文字</u>就能开始高亮和批注啦 ✨<br><span style="font-size:0.85rem;color:var(--text-soft);">小贴士：选中后会浮出 🌼 重点 / 🌸 疑问 / 🌿 已掌握 三色按钮 + 📝 批注按钮</span></div>'
        + '</details>';
      return;
    }

    const grouped = { yellow: [], pink: [], green: [] };
    list.forEach(h => { if (grouped[h.color]) grouped[h.color].push(h); });

    let html = '<details class="hl-overview-details" open>'
      + '<summary>📝 本页笔记总览（' + list.length + ' 条）</summary>';
    Object.keys(COLORS).forEach(function (c) {
      const items = grouped[c];
      if (!items || items.length === 0) return;
      const info = COLORS[c];
      html += '<div class="hl-overview-group">'
        + '<h4>' + info.emoji + ' ' + info.name + '（' + items.length + ' 条）</h4>'
        + '<ul>';
      items.forEach(function (h) {
        const txt = h.text.length > 80 ? h.text.slice(0, 80) + '…' : h.text;
        html += '<li>'
          + '<a class="hl-overview-text hl-color-' + h.color + '" data-id="' + h.id + '">"' + escapeHtml(txt) + '"</a>'
          + (h.note ? '<div class="hl-overview-note">💬 ' + escapeHtml(h.note) + '</div>' : '')
          + '</li>';
      });
      html += '</ul></div>';
    });
    html += '<div class="hl-overview-footer">'
      + '<button type="button" class="hl-overview-export">📋 复制为 Markdown</button>'
      + '<button type="button" class="hl-overview-clear">🗑️ 清空本页</button>'
      + '</div></details>';
    overview.innerHTML = html;

    overview.querySelectorAll('.hl-overview-text').forEach(function (el) {
      el.onclick = function () {
        const id = el.dataset.id;
        const mark = root.querySelector('mark.hl[data-id="' + id + '"]');
        if (!mark) return;
        let p = mark.parentElement;
        while (p) {
          if (p.tagName === 'DETAILS') p.open = true;
          if (p.classList && p.classList.contains('section') && p.classList.contains('collapsed')) {
            p.classList.remove('collapsed');
          }
          p = p.parentElement;
        }
        mark.scrollIntoView({ behavior: 'smooth', block: 'center' });
        mark.classList.add('hl-flash');
        setTimeout(function () { mark.classList.remove('hl-flash'); }, 1500);
      };
    });

    overview.querySelector('.hl-overview-clear').onclick = function () {
      if (!confirm('确认清空本页所有笔记？此操作不可恢复 🚨')) return;
      list.forEach(function (h) {
        const mark = root.querySelector('mark.hl[data-id="' + h.id + '"]');
        if (mark) unwrapMark(mark);
      });
      setList(pageKey, []);
      renderOverview();
    };

    overview.querySelector('.hl-overview-export').onclick = function () {
      const md = generateMarkdown(list, pageKey);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(md).then(
          () => alert('已复制 Markdown 到剪贴板 ✨\n可粘贴到 Obsidian / Notion / Word'),
          () => fallbackCopy(md)
        );
      } else {
        fallbackCopy(md);
      }
    };
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); alert('已复制 Markdown ✨'); }
    catch (e) { alert('复制失败，手动选择文本复制：\n\n' + text.slice(0, 200) + '...'); }
    document.body.removeChild(ta);
  }

  function generateMarkdown(list, pageKey) {
    const grouped = { yellow: [], pink: [], green: [] };
    list.forEach(h => { if (grouped[h.color]) grouped[h.color].push(h); });
    let md = '# ' + pageKey + ' · 个人批注\n\n';
    md += '_导出时间：' + new Date().toLocaleString() + '_\n\n';
    Object.keys(COLORS).forEach(function (c) {
      const items = grouped[c];
      if (!items || items.length === 0) return;
      const info = COLORS[c];
      md += '## ' + info.emoji + ' ' + info.name + '（' + items.length + ' 条）\n\n';
      items.forEach(function (h) {
        md += '- > ' + h.text.replace(/\n/g, ' ') + '\n';
        if (h.note) md += '  - 💬 ' + h.note.replace(/\n/g, ' ') + '\n';
      });
      md += '\n';
    });
    return md;
  }

  /* ============================================================
     事件
     ============================================================ */
  document.addEventListener('mouseup', function (e) {
    if (e.target.closest('.hl-toolbar, mark.hl, .hl-popup, .hl-overlay, .hl-overview, .iv-card, textarea, input, button, .pomo-modal, .cmdk-panel, .anchor-list')) {
      return;
    }
    if (!currentPageKey()) return;

    setTimeout(function () {
      const data = getSelectionData();
      if (!data) { hideToolbar(); return; }
      const rect = data.range.getBoundingClientRect();
      showToolbar(rect, {
        isExisting: false,
        onColor: color => createHighlight(data, color, ''),
        onNote: function () {
          showNotePopup('', function (note) {
            createHighlight(data, 'yellow', note);
          });
        }
      });
    }, 10);
  });

  document.addEventListener('click', function (e) {
    const mark = e.target.closest('mark.hl');
    if (mark) {
      e.stopPropagation();
      e.preventDefault();
      const id = mark.dataset.id;
      const pageKey = currentPageKey();
      if (!pageKey) return;
      const item = getList(pageKey).find(x => x.id === id);
      if (!item) return;
      const rect = mark.getBoundingClientRect();
      showToolbar(rect, {
        isExisting: true,
        noteText: item.note,
        onColor: function (newColor) {
          const m = document.querySelector('mark.hl[data-id="' + id + '"]') || mark;
          m.classList.remove('hl-' + item.color);
          m.classList.add('hl-' + newColor);
          patchItem(pageKey, id, { color: newColor });
          renderOverview();
        },
        onNote: function () {
          showNotePopup(item.note, function (newNote) {
            patchItem(pageKey, id, { note: newNote });
            const m = document.querySelector('mark.hl[data-id="' + id + '"]') || mark;
            m.classList.toggle('has-note', !!newNote);
            m.title = newNote || '';
            renderOverview();
          });
        },
        onDelete: function () {
          const m = document.querySelector('mark.hl[data-id="' + id + '"]') || mark;
          unwrapMark(m);
          removeItem(pageKey, id);
          renderOverview();
        }
      });
    } else if (!e.target.closest('.hl-toolbar, .hl-popup, .hl-overlay')) {
      hideToolbar();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      hideToolbar();
      document.querySelectorAll('.hl-overlay').forEach(el => el.remove());
    }
  });
})();
