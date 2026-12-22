// Оформление истории. Штатные кнопки, сохранения и управление остаются у движка.
window.VN_USER = {
  init(api) {
    // v0.6.12 не передаёт переменные в aboutText. До первой проверки
    // сценария берём начальные баллы или сохранение именно этой истории.
    function initialScores() {
      const initial = window.STORY.vars;
      try {
        const query = new URLSearchParams(location.search);
        if (query.has('scene')) return initial;
        const storage = window.VN_AUTOSAVE_STORAGE;
        const key = storage.buildStorageKey(null, api.projectId, query.get('novel'));
        const save = JSON.parse(localStorage.getItem(key));
        const fp = window.VN_AUTOSAVE_PAYLOAD.computeTextFingerprint(window.STORY_TEXT);
        if (save && save.hashHex === fp.hashHex && save.textLength === fp.textLength &&
            save.vars && Number.isFinite(save.vars.trust) && Number.isFinite(save.vars.balance)) {
          return save.vars;
        }
      } catch {
        // Локальное хранилище может быть отключено в браузере.
      }
      return initial;
    }

    // При set и if движок передаёт актуальный объект переменных.
    // Читаем его при открытии информации, не меняя результат вычисления.
    let scores = initialScores();
    const evaluate = window.VNExpression.evaluate;
    window.VNExpression.evaluate = function(expression, vars) {
      const result = evaluate(expression, vars);
      if (vars && Number.isFinite(vars.trust) && Number.isFinite(vars.balance)) scores = vars;
      return result;
    };

    const about = document.getElementById('aboutBody');
    function showScores() {
      for (const node of Array.from(about.childNodes)) {
        if (node.nodeType !== 3) continue;
        const match = /^\{(trust|balance)\}/.exec(node.data);
        if (!match) continue;
        const badge = document.createElement('strong');
        badge.className = 'aboutScore';
        badge.textContent = String(scores[match[1]]);
        node.replaceWith(badge, node.data.slice(match[0].length));
      }
    }
    new MutationObserver(showScores).observe(about, {childList:true});
    showScores();

    const css = document.createElement('style');
    css.textContent = `
      #aboutBody .aboutScore {
        display:inline-block; min-width:2.35em; line-height:1.75; margin:.12em .65em .12em 0;
        text-align:center; font-variant-numeric:tabular-nums; background:#ffdfaa;
        color:#142944; border-radius:.55em;
      }
      #novelWindow { container-type:size; --honey:#ffdb9e; --ink:#142944; }
      #novelWindow .topbar { background:linear-gradient(#10294b88,transparent); }
      #novelWindow .icon-btn { border-radius:50%; background:#162e50ad; border:1px solid #fff4; }
      #novelWindow .slider {accent-color:var(--honey)}
      #novelWindow #bgLayer {transition:filter .35s ease, opacity .21s ease}
      #bgLayer:is([src*="atelier.jpg"],[src*="weather.jpg"],[src*="festival.jpg"]) { filter:blur(1.7px) saturate(.91) }
      #novelWindow:has(#charFrame:not(.hidden)) #bgLayer {filter:blur(3px) brightness(.84)}
      /* Движок ставит спрайт у нижней границы сцены. На узком экране
         вписываем его в ширину, чтобы не обрезать руки и флажок. */
      #charLayer {object-fit:contain; object-position:center bottom;
        padding-inline:max(0px,calc(50% - 50cqw))}
      #dialog,#choices {left:5.5%;right:5.5%;bottom:max(3%,env(safe-area-inset-bottom));font-size:min(4.24cqw,2.38cqh)}
      #dialog,#choices .choicePanel {
        color:#fff9ed; background:linear-gradient(130deg,#102644f5,#1e3857f5);
        border:1px solid #ffdc988c; border-radius:1em; box-shadow:0 .6em 2em #081c3a55;
        padding:.86em 1em; max-height:72cqh; overflow:auto;
      }
      #dialog {cursor:pointer}
      #dialog #textBox {line-height:1.39; min-height:2.78em;font-family:Georgia,'Noto Serif',serif}
      #nameBox {font-size:.85em;background:none !important;border:none !important;
        text-transform:uppercase;letter-spacing:.13em;padding:0;min-height:0;margin:0 0 .43em}
      #dialog .hint {color:#ffdba3;opacity:.87; text-align:right; font-size:.7em}
      #choices .choiceTitle {font-size:.82em; text-transform:none; letter-spacing:.025em; color:var(--honey); white-space:pre-wrap}
      #choices .choicePanel {padding:.79em;gap:.70em}
      #choices .choiceList {gap:.48em}
      #choices .choiceBtn {background:#fef2dc;color:#162e4a;border-radius:.65em;border:1px solid transparent;
        font-size:.91em; min-height:max(44px,2.9em); padding:.68em .82em;line-height:1.34;font-weight:550}
      #choices .choiceBtn:hover,#choices .choiceBtn:focus-visible {background:#ffcf91;outline:2px solid #fff6db;outline-offset:2px}
      #choices .choiceBtn::after {content:'›';margin-left:auto;font:1.6em/.8 Georgia;color:#975121}
      #choices .choiceLabel {text-align:left}
      #choices.cover {left:4%;right:4%;bottom:7%;font-size:min(4.5cqw,2.52cqh)}
      #choices.cover .choicePanel {background:none;border:none;box-shadow:none;backdrop-filter:none;padding:1.1em .2em;gap:1.5em}
      #choices.cover .choiceTitle {font:normal min(10cqw,5.4cqh)/1.07 Georgia,'Noto Serif',serif;
        text-shadow:0 .06em .32em #0e2048; color:#fff9eb;letter-spacing:-.03em;opacity:1}
      #choices.cover .choiceTitle::before {content:'ОБЛАЧНЫЙ УНИВЕРСИТЕТ';display:block;
        margin:0 auto 1.2em; font:600 min(2.85cqw,1.58cqh)/1.2 system-ui;letter-spacing:.19em;color:#ffdfaa}
      #choices.cover .choiceBtn {margin:auto;width:72%;border-radius:3em;justify-content:center;box-shadow:0 .4em 1em #15264242}
      #choices.cover .choiceBtn::after {margin:0}
      #novelWindow:has(#choices.cover:not(.hidden))::after {content:'';position:absolute;inset:30% 0 0;z-index:4;
        background:linear-gradient(transparent,#11264b96 42%,#112747f7);pointer-events:none}
    `;
    document.head.append(css);
    const choices=document.getElementById('choices');
    function setCover(){
      choices.classList.toggle('cover',choices.querySelector('.choiceTitle')?.textContent==='Небо к фестивалю');
    }
    new MutationObserver(setCover).observe(choices,{childList:true,subtree:true});
    setCover();
  }
};
