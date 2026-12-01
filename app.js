import { TEORIA_INTRO, TEORIA_TOPICS } from './data-teoria.js';
import { PRACTICA_TOPICS } from './data-practica.js';
import {
  SIMULACRO_1,
  SIMULACRO_2,
  TEST_QUESTIONS,
  PREGUNTAS_DIFICILES,
  PREGUNTAS_DESARROLLO,
  FRASES_CLAVE,
  FLASHCARDS,
  CHECKLIST_ITEMS
} from './data-examenes.js';

const STORAGE_KEYS = {
  checklist: 'lengua1eso_checklist_v1',
  fontScale: 'lengua1eso_font_v1'
};

function loadChecklist() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.checklist);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveChecklist(map) {
  try {
    localStorage.setItem(STORAGE_KEYS.checklist, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

function loadFontScale() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.fontScale);
    if (saved === 'sm' || saved === 'md' || saved === 'lg') return saved;
  } catch {
    // ignore
  }
  return 'md';
}

const state = {
  tab: 'teoria', // 'teoria' | 'practica' | 'examenes' | 'test' | 'repaso'
  teoriaId: TEORIA_TOPICS[0].id,
  practicaId: PRACTICA_TOPICS[0].id,
  examenSubtab: 'sim-1', // 'sim-1' | 'sim-2'
  testSubtab: 'quiz', // 'quiz' | 'dificiles' | 'desarrollo' | 'frases'
  repasoSubtab: 'tarjetas', // 'tarjetas' | 'checklist'
  searchQuery: '',
  showAllHy: false,
  fontScale: loadFontScale(),
  openAnswers: new Set(),
  examScores: {
    'sim-1': {},
    'sim-2': {}
  },
  quiz: {
    index: 0,
    answers: {}, // { [index]: selectedOptionIndex }
    peeked: new Set()
  },
  cards: {
    order: FLASHCARDS.map((_, idx) => idx),
    pos: 0,
    showAnswer: false
  },
  checklist: loadChecklist()
};

document.documentElement.setAttribute('data-font-scale', state.fontScale);

function esc(text) {
  if (text == null) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderTrBlock(es, hy, extraClass = '') {
  if (!hy) {
    return `<div class="${extraClass}">${esc(es)}</div>`;
  }
  return `
    <div class="tr-block ${extraClass}" data-tr="1" role="button" tabindex="0" aria-expanded="false">
      <span class="tr-es">${esc(es)}</span>
      <span class="tr-hint-tag" aria-hidden="true">HY</span>
      <div class="hy-reveal">${esc(hy)}</div>
    </div>
  `;
}

function renderCell(cell) {
  if (typeof cell === 'string') {
    return `<td>${esc(cell)}</td>`;
  }
  if (!cell.hy) {
    return `<td>${esc(cell.es)}</td>`;
  }
  return `
    <td class="tr-cell" data-tr-cell="1" role="button" tabindex="0" aria-expanded="false">
      <span class="tr-es">${esc(cell.es)}</span>
      <div class="tr-cell-hy">${esc(cell.hy)}</div>
    </td>
  `;
}

function renderTable(block) {
  const ths = block.headers
    .map((h) => {
      if (typeof h === 'string' || !h.hy) return `<th>${esc(typeof h === 'string' ? h : h.es)}</th>`;
      return `
        <th class="tr-cell" data-tr-cell="1" role="button" tabindex="0" aria-expanded="false">
          <span class="tr-es">${esc(h.es)}</span>
          <div class="tr-cell-hy">${esc(h.hy)}</div>
        </th>
      `;
    })
    .join('');

  const trs = block.rows
    .map((row) => `<tr>${row.map(renderCell).join('')}</tr>`)
    .join('');

  return `
    <div class="table-wrap">
      <table class="study-table">
        <thead><tr>${ths}</tr></thead>
        <tbody>${trs}</tbody>
      </table>
    </div>
  `;
}

function renderMorpheme(block) {
  const tiles = block.parts
    .map((part, idx) => {
      const plus = idx > 0 ? `<span class="morpheme-plus" aria-hidden="true">+</span>` : '';
      return `
        ${plus}
        <div class="morpheme-tile type-${esc(part.kind || 'lex')}">
          <span class="morpheme-part">${esc(part.text)}</span>
          <span class="morpheme-tag">${esc(part.tag)}</span>
        </div>
      `;
    })
    .join('');

  const partsExplainHtml = block.parts.some((p) => p.descEs)
    ? `<div style="margin-top:0.85rem; padding-top:0.75rem; border-top:1px solid var(--border-subtle); display:flex; flex-direction:column; gap:0.2rem;">
        ${block.parts
          .filter((p) => p.descEs)
          .map((p) => renderTrBlock(`${p.text} (${p.tag}): ${p.descEs}`, p.descHy))
          .join('')}
      </div>`
    : '';

  const subtitleHtml = block.subtitleEs
    ? `<div style="margin-top:0.75rem">${renderTrBlock(block.subtitleEs, block.subtitleHy)}</div>`
    : '';

  const metaHtml = block.meta
    ? `<div style="margin-top:0.6rem">${block.meta.map((m) => renderTrBlock(m.es, m.hy)).join('')}</div>`
    : '';

  return `
    <div class="morpheme-box">
      <div class="morpheme-word-title">
        ${renderTrBlock(block.word, block.hy)}
      </div>
      <div class="morpheme-row">${tiles}</div>
      ${partsExplainHtml}
      ${subtitleHtml}
      ${metaHtml}
    </div>
  `;
}

function renderBlock(block) {
  switch (block.type) {
    case 'p':
      return renderTrBlock(block.es, block.hy);
    case 'sub':
      return `
        <div class="subsection">
          <h3 class="sub-title">${renderTrBlock(block.es, block.hy)}</h3>
        </div>
      `;
    case 'note':
      return `
        <div class="study-note">
          <div class="study-note-label">${renderTrBlock(block.labelEs, block.labelHy)}</div>
          ${renderTrBlock(block.es, block.hy)}
        </div>
      `;
    case 'list':
      return `
        <div style="margin:0.5rem 0 1rem; display:flex; flex-direction:column; gap:0.2rem;">
          ${block.items.map((item) => renderTrBlock('• ' + item.es, item.hy)).join('')}
        </div>
      `;
    case 'table':
      return renderTable(block);
    case 'morpheme':
      return renderMorpheme(block);
    case 'grammarLegend':
      return `
        <div class="study-note">
          ${renderTrBlock(block.es, block.hy)}
          <div style="margin-top:0.85rem; display:flex; flex-wrap:wrap; gap:1rem; align-items:center; font-size:0.95rem;">
            <span><span class="mark-det">Determinante</span> (rodear)</span>
            <span><span class="mark-pron">Pronombre</span> (subrayar)</span>
            <span><span class="mark-adv">Adverbio</span> (encuadrar)</span>
          </div>
          <div style="margin-top:0.95rem; font-size:1.12rem; line-height:2;">
            Ejemplo: ${block.exampleHtml}
          </div>
        </div>
      `;
    case 'qa': {
      const isOpen = state.openAnswers.has(block.id);
      return `
        <div class="question-block">
          <div class="question-number">${esc(block.labelEs)}</div>
          <div class="question-prompt">${renderTrBlock(block.qEs, block.qHy)}</div>
          <div class="question-actions">
            <button
              type="button"
              class="answer-toggle-btn ${isOpen ? 'is-shown' : ''}"
              data-toggle-answer="${esc(block.id)}"
              aria-expanded="${isOpen ? 'true' : 'false'}"
            >
              ${isOpen ? 'Ocultar respuesta' : 'Ver respuesta'}
            </button>
          </div>
          <div class="answer-panel ${isOpen ? 'is-open' : ''}">
            <div class="answer-panel-title">Respuesta modelo</div>
            ${block.answerBlocks.map(renderBlock).join('')}
          </div>
        </div>
      `;
    }
    default:
      return '';
  }
}

function topicMatchesQuery(topic, query) {
  if (!query) return true;
  const q = query.toLowerCase();
  if (topic.es.toLowerCase().includes(q) || (topic.hy && topic.hy.toLowerCase().includes(q))) {
    return true;
  }
  return JSON.stringify(topic.blocks).toLowerCase().includes(q);
}

function getGradeLabel(score) {
  if (score >= 9) return 'Sobresaliente';
  if (score >= 7) return 'Notable';
  if (score >= 6) return 'Bien';
  if (score >= 5) return 'Suficiente';
  return 'Insuficiente';
}

function computeExamTotal(exam) {
  const scores = state.examScores[exam.id] || {};
  return exam.parts.reduce((sum, part) => {
    const val = parseFloat(scores[part.id]);
    return sum + (Number.isFinite(val) ? val : 0);
  }, 0);
}

function renderTeoriaView() {
  const filtered = TEORIA_TOPICS.filter((t) => topicMatchesQuery(t, state.searchQuery));

  const sidebarItems = filtered.length
    ? filtered
        .map(
          (t) => `
        <li>
          <button
            type="button"
            class="topic-item-btn ${t.id === state.teoriaId ? 'is-active' : ''}"
            data-select-teoria="${esc(t.id)}"
          >
            ${esc(t.es)}
          </button>
        </li>
      `
        )
        .join('')
    : `<li style="padding:0.6rem; color:var(--ink-soft); font-size:0.9rem;">No se encontraron temas.</li>`;

  const allTopicsHtml = filtered.length
    ? filtered
        .map(
          (topic) => `
        <section class="topic-article" id="${esc(topic.id)}">
          <div class="section-header">
            <div class="section-meta">Teoría · 1.º ESO · Tema ${esc(topic.num)} de ${TEORIA_TOPICS.length}</div>
            <h2 class="section-title">${renderTrBlock(topic.es, topic.hy)}</h2>
          </div>
          ${topic.blocks.map(renderBlock).join('')}
        </section>
      `
        )
        .join('')
    : `<div style="padding:1.5rem 0; color:var(--ink-muted);">No se encontraron temas que coincidan con tu búsqueda.</div>`;

  return `
    <div class="study-layout">
      <aside class="topic-sidebar" aria-label="Índice de temas de teoría">
        <h2 class="sidebar-heading">Índice de teoría (1–16)</h2>
        <ul class="topic-list">${sidebarItems}</ul>
      </aside>
      <article class="content-sheet">
        <div class="study-note" style="margin-top:0; margin-bottom:2rem;">
          <div class="study-note-label">${renderTrBlock('Parte 1 · Teoría completa (16 temas en una sola hoja)', 'Մաս 1 · Ամբողջական տեսություն (բոլոր 16 թեմաները մեկ էջում)')}</div>
          ${renderTrBlock(TEORIA_INTRO.es, TEORIA_INTRO.hy)}
        </div>
        ${allTopicsHtml}
      </article>
    </div>
  `;
}

function renderPracticaView() {
  const filtered = PRACTICA_TOPICS.filter((t) => topicMatchesQuery(t, state.searchQuery));

  const sidebarItems = filtered.length
    ? filtered
        .map(
          (t) => `
        <li>
          <button
            type="button"
            class="topic-item-btn ${t.id === state.practicaId ? 'is-active' : ''}"
            data-select-practica="${esc(t.id)}"
          >
            ${esc(t.es)}
          </button>
        </li>
      `
        )
        .join('')
    : `<li style="padding:0.6rem; color:var(--ink-soft); font-size:0.9rem;">No se encontraron ejercicios.</li>`;

  const allTopicsHtml = filtered.length
    ? filtered
        .map(
          (topic) => `
        <section class="topic-article" id="${esc(topic.id)}">
          <div class="section-header">
            <div class="section-meta">Práctica avanzada · Bloque ${esc(topic.num)} de ${PRACTICA_TOPICS.length}</div>
            <h2 class="section-title">${renderTrBlock(topic.es, topic.hy)}</h2>
          </div>
          ${topic.blocks.map(renderBlock).join('')}
        </section>
      `
        )
        .join('')
    : `<div style="padding:1.5rem 0; color:var(--ink-muted);">No se encontraron ejercicios que coincidan con tu búsqueda.</div>`;

  return `
    <div class="study-layout">
      <aside class="topic-sidebar" aria-label="Índice de bloques de práctica">
        <h2 class="sidebar-heading">Práctica guiada (1–11)</h2>
        <ul class="topic-list">${sidebarItems}</ul>
      </aside>
      <article class="content-sheet">
        ${allTopicsHtml}
      </article>
    </div>
  `;
}

function renderExamView() {
  const exam = state.examenSubtab === 'sim-2' ? SIMULACRO_2 : SIMULACRO_1;
  const scores = state.examScores[exam.id] || {};
  const total = computeExamTotal(exam);
  const grade = getGradeLabel(total);

  const readingHtml = exam.readingParagraphs
    ? `
      <div class="study-note" style="margin-bottom:1.75rem;">
        <div class="study-note-label">${renderTrBlock('Texto para el examen: ' + exam.readingTitleEs, exam.readingTitleHy)}</div>
        <div style="display:flex; flex-direction:column; gap:0.45rem; margin-top:0.4rem;">
          ${exam.readingParagraphs.map((p) => renderTrBlock(p.es, p.hy)).join('')}
        </div>
      </div>
    `
    : '';

  const partsHtml = exam.parts
    .map((part) => {
      const isOpen = state.openAnswers.has(part.id);
      const currentVal = scores[part.id] !== undefined ? scores[part.id] : '';
      return `
        <section class="question-block">
          <div class="question-number">Bloque ${esc(part.code)} · ${part.maxPoints} ${part.maxPoints === 1 ? 'punto' : 'puntos'}</div>
          <h3 class="sub-title" style="margin-bottom:0.4rem;">${renderTrBlock(part.titleEs, part.titleHy)}</h3>
          <div style="margin-bottom:0.75rem; color:var(--ink-muted);">${renderTrBlock(part.promptEs, part.promptHy)}</div>
          ${
            part.questions.length
              ? `<div style="display:flex; flex-direction:column; gap:0.2rem; margin-bottom:0.75rem;">
                  ${part.questions.map((q) => renderTrBlock(q.es, q.hy)).join('')}
                </div>`
              : ''
          }
          <div class="exam-score-bar">
            <button
              type="button"
              class="answer-toggle-btn ${isOpen ? 'is-shown' : ''}"
              data-toggle-answer="${esc(part.id)}"
              aria-expanded="${isOpen ? 'true' : 'false'}"
            >
              ${isOpen ? 'Ocultar respuesta' : 'Ver respuesta'}
            </button>
            <label class="score-input-wrap">
              <span>Puntuación obtenida:</span>
              <input
                type="number"
                class="score-input"
                min="0"
                max="${part.maxPoints}"
                step="0.25"
                value="${esc(currentVal)}"
                placeholder="0.00"
                data-exam-score="${esc(exam.id)}::${esc(part.id)}::${part.maxPoints}"
              />
              <span style="font-family:var(--font-mono);">/ ${part.maxPoints}</span>
            </label>
          </div>
          <div class="answer-panel ${isOpen ? 'is-open' : ''}">
            <div class="answer-panel-title">Respuestas y explicaciones</div>
            <div style="display:flex; flex-direction:column; gap:0.35rem;">
              ${part.answers.map((a) => renderTrBlock(a.es, a.hy)).join('')}
            </div>
          </div>
        </section>
      `;
    })
    .join('');

  return `
    <div class="study-layout is-single">
      <article class="content-sheet">
        <div class="subtabs-bar" role="tablist">
          <button type="button" class="subtab-btn ${state.examenSubtab === 'sim-1' ? 'is-active' : ''}" data-exam-subtab="sim-1">
            Simulacro 1 (Bloques A–G)
          </button>
          <button type="button" class="subtab-btn ${state.examenSubtab === 'sim-2' ? 'is-active' : ''}" data-exam-subtab="sim-2">
            Examen Completo: «Una mañana en el aeropuerto»
          </button>
        </div>

        <div class="section-header">
          <div class="section-meta">Lengua Castellana y Literatura · 1.º ESO · 10 puntos</div>
          <h2 class="section-title">${renderTrBlock(exam.titleEs, exam.titleHy)}</h2>
          <div style="margin-top:0.5rem; color:var(--ink-muted);">${renderTrBlock(exam.introEs, exam.introHy)}</div>
        </div>

        ${readingHtml}
        ${partsHtml}

        <div class="final-grade-panel">
          <div>
            <div style="font-size:0.86rem; opacity:0.85;">Nota final calculada</div>
            <div class="final-grade-score" id="exam-total-score">${total.toFixed(2)} / 10</div>
            <div class="final-grade-label" id="exam-grade-label">${esc(grade)}</div>
          </div>
          <button type="button" class="header-cta" data-reset-exam="${esc(exam.id)}">
            Reiniciar examen
          </button>
        </div>
      </article>
    </div>
  `;
}

function renderTestView() {
  let inner = '';

  if (state.testSubtab === 'quiz') {
    const q = TEST_QUESTIONS[state.quiz.index];
    const selected = state.quiz.answers[state.quiz.index];
    const isAnswered = selected !== undefined;
    const isPeeked = state.quiz.peeked.has(state.quiz.index);
    const answeredCount = Object.keys(state.quiz.answers).length;
    const correctCount = Object.entries(state.quiz.answers).reduce((acc, [idx, opt]) => {
      return acc + (TEST_QUESTIONS[Number(idx)].correct === opt ? 1 : 0);
    }, 0);
    const pct = Math.round((answeredCount / TEST_QUESTIONS.length) * 100);
    const letters = ['A', 'B', 'C', 'D'];

    const optionsHtml = q.options
      .map((opt, idx) => {
        let cls = 'quiz-option-btn';
        if (isAnswered) {
          if (idx === q.correct) cls += ' is-correct';
          else if (idx === selected) cls += ' is-wrong';
        }
        return `
          <button
            type="button"
            class="${cls}"
            data-quiz-option="${idx}"
            ${isAnswered ? 'disabled' : ''}
          >
            <span class="quiz-letter">${letters[idx]}.</span>
            <span>${esc(opt)}</span>
          </button>
        `;
      })
      .join('');

    const showFeedback = isAnswered || isPeeked;
    const statusText = isAnswered
      ? selected === q.correct
        ? 'Correcto'
        : `Incorrecto · La respuesta correcta es ${letters[q.correct]} (${q.options[q.correct]})`
      : `Respuesta correcta: ${letters[q.correct]} (${q.options[q.correct]})`;

    inner = `
      <div class="section-header">
        <div class="section-meta">Test de examen · Pregunta ${state.quiz.index + 1} de ${TEST_QUESTIONS.length} · Aciertos: ${correctCount} / ${answeredCount}</div>
        <h2 class="section-title">${renderTrBlock('Test interactivo de Lengua Castellana (20 preguntas)', 'Իսպաներենի քննական ինտերակտիվ թեստ (20 հարց)')}</h2>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>

      <div style="margin-bottom:1.1rem; font-size:1.2rem; font-weight:700;">
        ${renderTrBlock(q.qEs, q.qHy)}
      </div>

      <div style="display:grid; gap:0.75rem; margin-bottom:1.25rem;">
        ${optionsHtml}
      </div>

      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem; margin-top:1.1rem;">
        <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
          <button type="button" class="tool-btn" data-quiz-nav="prev" ${state.quiz.index === 0 ? 'disabled' : ''}>← Anterior</button>
          <button type="button" class="tool-btn" data-quiz-nav="next" ${state.quiz.index === TEST_QUESTIONS.length - 1 ? 'disabled' : ''}>Siguiente →</button>
        </div>
        <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
          ${
            !isAnswered
              ? `<button type="button" class="answer-toggle-btn ${isPeeked ? 'is-shown' : ''}" data-quiz-peek="1">
                  ${isPeeked ? 'Ocultar respuesta' : 'Ver respuesta'}
                </button>`
              : ''
          }
          <button type="button" class="tool-btn" data-quiz-reset="1">Reiniciar test</button>
        </div>
      </div>

      ${
        showFeedback
          ? `
        <div class="answer-panel is-open" style="margin-top:1.25rem;">
          <div class="answer-panel-title">${esc(statusText)}</div>
          ${renderTrBlock(q.expEs, q.expHy)}
        </div>
      `
          : ''
      }
    `;
  } else if (state.testSubtab === 'dificiles') {
    inner = `
      <div class="section-header">
        <div class="section-meta">Teoría avanzada · 15 preguntas clave</div>
        <h2 class="section-title">${renderTrBlock('Preguntas difíciles de teoría', 'Տեսական բարդ հարցեր (15 հարց)')}</h2>
      </div>
      ${PREGUNTAS_DIFICILES.map((item, idx) => {
        const isOpen = state.openAnswers.has(item.id);
        return `
          <div class="question-block">
            <div class="question-number">Pregunta ${idx + 1}</div>
            <div class="question-prompt">${renderTrBlock(item.qEs, item.qHy)}</div>
            <div class="question-actions">
              <button type="button" class="answer-toggle-btn ${isOpen ? 'is-shown' : ''}" data-toggle-answer="${esc(item.id)}">
                ${isOpen ? 'Ocultar respuesta' : 'Ver respuesta'}
              </button>
            </div>
            <div class="answer-panel ${isOpen ? 'is-open' : ''}">
              <div class="answer-panel-title">Respuesta</div>
              ${renderTrBlock(item.aEs, item.aHy)}
            </div>
          </div>
        `;
      }).join('')}
    `;
  } else if (state.testSubtab === 'desarrollo') {
    inner = `
      <div class="section-header">
        <div class="section-meta">Examen escrito · 10 preguntas abiertas</div>
        <h2 class="section-title">${renderTrBlock('Preguntas de desarrollo', 'Բաց հարցեր գրավոր քննության համար (10 հարց)')}</h2>
      </div>
      ${PREGUNTAS_DESARROLLO.map((item) => {
        const isOpen = state.openAnswers.has(item.id);
        return `
          <div class="question-block">
            <div class="question-prompt">${renderTrBlock(item.qEs, item.qHy)}</div>
            <div class="question-actions">
              <button type="button" class="answer-toggle-btn ${isOpen ? 'is-shown' : ''}" data-toggle-answer="${esc(item.id)}">
                ${isOpen ? 'Ocultar respuesta' : 'Ver respuesta'}
              </button>
            </div>
            <div class="answer-panel ${isOpen ? 'is-open' : ''}">
              <div class="answer-panel-title">Respuesta modelo</div>
              ${renderTrBlock(item.aEs, item.aHy)}
            </div>
          </div>
        `;
      }).join('')}
    `;
  } else {
    inner = `
      <div class="section-header">
        <div class="section-meta">Expresión escrita · Justificaciones de examen</div>
        <h2 class="section-title">${renderTrBlock('Frases clave para responder en el examen', 'Ամենակարևոր արտահայտությունները քննության ժամանակ պատասխանելու համար')}</h2>
      </div>
      <div class="study-note">
        <div class="study-note-label">${renderTrBlock('Regla de oro del examen', 'Քննության ոսկե կանոնը')}</div>
        ${renderTrBlock(
          'La palabra más importante en el examen es «porque». Siempre debes justificar por qué una palabra, oración o texto pertenece a ese tipo.',
          'Քննության ժամանակ ամենակարևոր բառը «porque»-ն է։ Աշակերտը պետք է կարողանա յուրաքանչյուր պատասխան հիմնավորել՝ բացատրելով, թե ինչու է տվյալ բառը, նախադասությունը կամ տեքստը պատկանում հենց այդ տեսակին։'
        )}
      </div>
      <div class="table-wrap">
        <table class="study-table">
          <thead>
            <tr>
              <th>Expresión útil en español (haz clic para ver en armenio)</th>
            </tr>
          </thead>
          <tbody>
            ${FRASES_CLAVE.map(
              (f) => `
              <tr>
                <td class="tr-cell" data-tr-cell="1" role="button" tabindex="0" aria-expanded="false">
                  <span class="tr-es">${esc(f.es)}</span>
                  <div class="tr-cell-hy">${esc(f.hy)}</div>
                </td>
              </tr>
            `
            ).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  return `
    <div class="study-layout is-single">
      <article class="content-sheet">
        <div class="subtabs-bar" role="tablist">
          <button type="button" class="subtab-btn ${state.testSubtab === 'quiz' ? 'is-active' : ''}" data-test-subtab="quiz">Test (20 preguntas)</button>
          <button type="button" class="subtab-btn ${state.testSubtab === 'dificiles' ? 'is-active' : ''}" data-test-subtab="dificiles">Teoría difícil (15)</button>
          <button type="button" class="subtab-btn ${state.testSubtab === 'desarrollo' ? 'is-active' : ''}" data-test-subtab="desarrollo">Desarrollo (10)</button>
          <button type="button" class="subtab-btn ${state.testSubtab === 'frases' ? 'is-active' : ''}" data-test-subtab="frases">Frases clave (15)</button>
        </div>
        ${inner}
      </article>
    </div>
  `;
}

function renderRepasoView() {
  let inner = '';

  if (state.repasoSubtab === 'tarjetas') {
    const cardIdx = state.cards.order[state.cards.pos];
    const card = FLASHCARDS[cardIdx];
    const total = FLASHCARDS.length;

    inner = `
      <div class="section-header">
        <div class="section-meta">Repaso oral · Tarjeta ${state.cards.pos + 1} de ${total}</div>
        <h2 class="section-title">${renderTrBlock('Tarjetas de estudio (24 tarjetas)', 'Ուսումնական քարտեր բանավոր կրկնության համար (24 քարտ)')}</h2>
      </div>

      <div class="flashcard-stage">
        <div class="flashcard-surface ${state.cards.showAnswer ? 'is-answer' : ''}">
          <div>
            <div class="question-number" style="margin-bottom:0.65rem;">
              ${state.cards.showAnswer ? 'Respuesta modelo · ' + (state.cards.pos + 1) + ' / ' + total : 'Pregunta · ' + (state.cards.pos + 1) + ' / ' + total}
            </div>
            ${
              state.cards.showAnswer
                ? `
                  <div style="margin-bottom:0.85rem; color:var(--ink-muted); font-weight:600;">${renderTrBlock(card.qEs, card.qHy)}</div>
                  <div class="flashcard-answer">${renderTrBlock(card.aEs, card.aHy)}</div>
                `
                : `<div class="flashcard-question">${renderTrBlock(card.qEs, card.qHy)}</div>`
            }
          </div>

          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem; padding-top:1rem; border-top:1px solid var(--border-subtle);">
            <button type="button" class="answer-toggle-btn ${state.cards.showAnswer ? 'is-shown' : ''}" data-card-action="flip">
              ${state.cards.showAnswer ? 'Ocultar respuesta' : 'Ver respuesta'}
            </button>
            <div style="display:flex; gap:0.55rem; flex-wrap:wrap;">
              <button type="button" class="tool-btn" data-card-action="prev" ${state.cards.pos === 0 ? 'disabled' : ''}>← Anterior</button>
              <button type="button" class="tool-btn" data-card-action="next" ${state.cards.pos === total - 1 ? 'disabled' : ''}>Siguiente →</button>
              <button type="button" class="tool-btn" data-card-action="shuffle">Mezclar</button>
              <button type="button" class="tool-btn" data-card-action="reset">Volver a empezar</button>
            </div>
          </div>
        </div>
      </div>
    `;
  } else {
    const doneCount = CHECKLIST_ITEMS.filter((item) => state.checklist[item.id]).length;
    const pct = Math.round((doneCount / CHECKLIST_ITEMS.length) * 100);

    inner = `
      <div class="section-header">
        <div class="section-meta">Autoevaluación · Temas repasados: ${doneCount} / ${CHECKLIST_ITEMS.length} · ${pct}%</div>
        <h2 class="section-title">${renderTrBlock('Lista de control antes del examen', 'Քննությունից առաջ գիտելիքների ստուգման ցանկ')}</h2>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>

      <div style="margin-bottom:1.25rem;">
        ${CHECKLIST_ITEMS.map((item) => {
          const checked = Boolean(state.checklist[item.id]);
          return `
            <div class="checklist-row ${checked ? 'is-checked' : ''}">
              <input
                type="checkbox"
                class="checklist-checkbox"
                data-check-item="${esc(item.id)}"
                ${checked ? 'checked' : ''}
                aria-label="${esc(item.es)}"
              />
              <div style="flex:1; min-width:0;">
                ${renderTrBlock(item.es, item.hy)}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; margin-bottom:1.5rem;">
        <div style="font-weight:700; color:var(--burnt-header);">Progreso: ${doneCount} / ${CHECKLIST_ITEMS.length} (${pct}%)</div>
        <button type="button" class="tool-btn" data-reset-checklist="1">Reiniciar lista</button>
      </div>

      <div class="study-note">
        <div class="study-note-label">${renderTrBlock('Prioridades para el examen', 'Առաջնահերթ թեմաներ քննության համար')}</div>
        ${renderTrBlock(
          'Presta especial atención al análisis completo del verbo, a la diferencia entre aspecto perfectivo e imperfectivo, a la división en LEX, MDP, MDS y MF, y a la ortografía y tildes.',
          'Առաջնահերթ ուշադրություն դարձրեք բայերի ամբողջական վերլուծությանը, perfectivo և imperfectivo տարբերությանը, բառերի բաժանմանը LEX, MDP, MDS, MF մասերի և ուղղագրությանը։ Հենց այս հատվածներում են ուղարկված քննության լուսանկարում առավել նկատելի ուղղումները։'
        )}
      </div>
    `;
  }

  return `
    <div class="study-layout is-single">
      <article class="content-sheet">
        <div class="subtabs-bar" role="tablist">
          <button type="button" class="subtab-btn ${state.repasoSubtab === 'tarjetas' ? 'is-active' : ''}" data-repaso-subtab="tarjetas">Tarjetas de estudio (24)</button>
          <button type="button" class="subtab-btn ${state.repasoSubtab === 'checklist' ? 'is-active' : ''}" data-repaso-subtab="checklist">Lista de repaso (15 temas)</button>
        </div>
        ${inner}
      </article>
    </div>
  `;
}

function renderApp() {
  document.body.classList.toggle('show-all-hy', state.showAllHy);

  let mainContent = '';
  if (state.tab === 'teoria') mainContent = renderTeoriaView();
  else if (state.tab === 'practica') mainContent = renderPracticaView();
  else if (state.tab === 'examenes') mainContent = renderExamView();
  else if (state.tab === 'test') mainContent = renderTestView();
  else mainContent = renderRepasoView();

  const showSearch = state.tab === 'teoria' || state.tab === 'practica';

  const html = `
    <header class="site-header">
      <div class="header-inner">
        <button type="button" class="brand-mark" data-nav-tab="teoria">Lengua 1.º ESO</button>
        <nav class="main-nav" aria-label="Navegación principal">
          <button type="button" class="nav-link ${state.tab === 'teoria' ? 'is-active' : ''}" data-nav-tab="teoria">Teoría</button>
          <button type="button" class="nav-link ${state.tab === 'practica' ? 'is-active' : ''}" data-nav-tab="practica">Práctica</button>
          <button type="button" class="nav-link ${state.tab === 'examenes' ? 'is-active' : ''}" data-nav-tab="examenes">Exámenes</button>
          <button type="button" class="nav-link ${state.tab === 'test' ? 'is-active' : ''}" data-nav-tab="test">Test</button>
          <button type="button" class="nav-link ${state.tab === 'repaso' ? 'is-active' : ''}" data-nav-tab="repaso">Repaso</button>
        </nav>
        <button type="button" class="header-cta" data-jump-exam="1">Examen completo</button>
      </div>
    </header>

    <main class="app-shell">
      <section class="hero-sheet">
        <div class="hero-kicker">
          <span>Lengua Castellana y Literatura</span>
          <span aria-hidden="true">·</span>
          <span>1.º ESO</span>
          <span aria-hidden="true">·</span>
          <span>Preparación para el examen</span>
        </div>
        <h1 class="hero-title">${renderTrBlock('Guía interactiva de preparación para el examen', 'Քննության նախապատրաստության ինտերակտիվ ուղեցույց')}</h1>
        <div class="hero-lead">
          ${renderTrBlock(
            'Haz clic en cualquier frase o palabra en español para ver su traducción al armenio. En cada pregunta pulsa «Ver respuesta» para comprobar la solución.',
            'Սեղմի՛ր իսպաներեն ցանկացած նախադասության կամ բառի վրա՝ հայերեն թարգմանությունը տեսնելու համար։ Յուրաքանչյուր հարցի տակ սեղմի՛ր «Ver respuesta»՝ պատասխանը ստուգելու համար։'
          )}
        </div>

        <div class="workspace-toolbar">
          <div class="toolbar-group">
            ${
              showSearch
                ? `<input
                    type="search"
                    class="search-input"
                    id="topic-search"
                    placeholder="Buscar tema o palabra..."
                    value="${esc(state.searchQuery)}"
                    aria-label="Buscar tema o palabra"
                  />`
                : ''
            }
            <button type="button" class="tool-btn ${state.showAllHy ? 'is-active' : ''}" data-toggle-all-hy="1">
              ${state.showAllHy ? 'Ocultar traducciones (HY)' : 'Mostrar todo en armenio (HY)'}
            </button>
          </div>

          <div class="toolbar-group">
            <span style="font-size:0.86rem; font-weight:600; color:var(--ink-muted);">Tamaño de letra:</span>
            <div class="font-switcher" role="group" aria-label="Tamaño de letra">
              <button type="button" class="font-btn ${state.fontScale === 'sm' ? 'is-active' : ''}" data-font="sm">A-</button>
              <button type="button" class="font-btn ${state.fontScale === 'md' ? 'is-active' : ''}" data-font="md">A</button>
              <button type="button" class="font-btn ${state.fontScale === 'lg' ? 'is-active' : ''}" data-font="lg">A+</button>
            </div>
          </div>
        </div>
      </section>

      ${mainContent}
    </main>
  `;

  const appRoot = document.getElementById('app');
  if (appRoot) {
    appRoot.innerHTML = html;
  }
}

function toggleTranslationElement(el) {
  const open = el.classList.toggle('is-open');
  el.setAttribute('aria-expanded', open ? 'true' : 'false');
}

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  // 1. Navigation tabs
  const navBtn = target.closest('[data-nav-tab]');
  if (navBtn) {
    state.tab = navBtn.getAttribute('data-nav-tab') || 'teoria';
    state.searchQuery = '';
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  // 2. Primary CTA jump to full exam
  if (target.closest('[data-jump-exam]')) {
    state.tab = 'examenes';
    state.examenSubtab = 'sim-2';
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  // 3. Global show/hide all Armenian translations
  if (target.closest('[data-toggle-all-hy]')) {
    state.showAllHy = !state.showAllHy;
    renderApp();
    return;
  }

  // 4. Font size switcher
  const fontBtn = target.closest('[data-font]');
  if (fontBtn) {
    const scale = fontBtn.getAttribute('data-font');
    if (scale === 'sm' || scale === 'md' || scale === 'lg') {
      state.fontScale = scale;
      document.documentElement.setAttribute('data-font-scale', scale);
      try {
        localStorage.setItem(STORAGE_KEYS.fontScale, scale);
      } catch {
        // ignore
      }
      renderApp();
    }
    return;
  }

  // 5. Jump to Theory topic on the continuous sheet
  const teoriaBtn = target.closest('[data-select-teoria]');
  if (teoriaBtn) {
    const id = teoriaBtn.getAttribute('data-select-teoria') || TEORIA_TOPICS[0].id;
    state.teoriaId = id;
    document.querySelectorAll('[data-select-teoria]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-select-teoria') === id);
    });
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  // 6. Jump to Practice topic on the continuous sheet
  const pracBtn = target.closest('[data-select-practica]');
  if (pracBtn) {
    const id = pracBtn.getAttribute('data-select-practica') || PRACTICA_TOPICS[0].id;
    state.practicaId = id;
    document.querySelectorAll('[data-select-practica]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-select-practica') === id);
    });
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  // 7. Exam subtabs
  const examSubBtn = target.closest('[data-exam-subtab]');
  if (examSubBtn) {
    state.examenSubtab = examSubBtn.getAttribute('data-exam-subtab') || 'sim-1';
    renderApp();
    return;
  }

  // 8. Test subtabs
  const testSubBtn = target.closest('[data-test-subtab]');
  if (testSubBtn) {
    state.testSubtab = testSubBtn.getAttribute('data-test-subtab') || 'quiz';
    renderApp();
    return;
  }

  // 9. Repaso subtabs
  const repasoSubBtn = target.closest('[data-repaso-subtab]');
  if (repasoSubBtn) {
    state.repasoSubtab = repasoSubBtn.getAttribute('data-repaso-subtab') || 'tarjetas';
    renderApp();
    return;
  }

  // 10. Dedicated "Ver respuesta" button (toggle in-place to preserve scroll and open translations)
  const ansBtn = target.closest('[data-toggle-answer]');
  if (ansBtn) {
    const id = ansBtn.getAttribute('data-toggle-answer');
    if (id) {
      const willOpen = !state.openAnswers.has(id);
      if (willOpen) state.openAnswers.add(id);
      else state.openAnswers.delete(id);

      ansBtn.classList.toggle('is-shown', willOpen);
      ansBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      ansBtn.textContent = willOpen ? 'Ocultar respuesta' : 'Ver respuesta';

      const container = ansBtn.closest('.question-block');
      const panel = container ? container.querySelector('.answer-panel') : null;
      if (panel) panel.classList.toggle('is-open', willOpen);
    }
    return;
  }

  // 11. Reset Exam
  const resetExamBtn = target.closest('[data-reset-exam]');
  if (resetExamBtn) {
    const examId = resetExamBtn.getAttribute('data-reset-exam');
    if (examId) {
      state.examScores[examId] = {};
      const exam = examId === 'sim-2' ? SIMULACRO_2 : SIMULACRO_1;
      exam.parts.forEach((p) => state.openAnswers.delete(p.id));
      renderApp();
    }
    return;
  }

  // 12. Quiz option click
  const quizOpt = target.closest('[data-quiz-option]');
  if (quizOpt) {
    const optIdx = Number(quizOpt.getAttribute('data-quiz-option'));
    if (state.quiz.answers[state.quiz.index] === undefined) {
      state.quiz.answers[state.quiz.index] = optIdx;
      renderApp();
    }
    return;
  }

  // 13. Quiz peek ("Ver respuesta")
  if (target.closest('[data-quiz-peek]')) {
    if (state.quiz.peeked.has(state.quiz.index)) state.quiz.peeked.delete(state.quiz.index);
    else state.quiz.peeked.add(state.quiz.index);
    renderApp();
    return;
  }

  // 14. Quiz navigation
  const quizNav = target.closest('[data-quiz-nav]');
  if (quizNav) {
    const dir = quizNav.getAttribute('data-quiz-nav');
    if (dir === 'prev' && state.quiz.index > 0) state.quiz.index -= 1;
    if (dir === 'next' && state.quiz.index < TEST_QUESTIONS.length - 1) state.quiz.index += 1;
    renderApp();
    return;
  }

  // 15. Quiz reset
  if (target.closest('[data-quiz-reset]')) {
    state.quiz = { index: 0, answers: {}, peeked: new Set() };
    renderApp();
    return;
  }

  // 16. Flashcard controls
  const cardBtn = target.closest('[data-card-action]');
  if (cardBtn) {
    const act = cardBtn.getAttribute('data-card-action');
    if (act === 'flip') {
      state.cards.showAnswer = !state.cards.showAnswer;
    } else if (act === 'prev' && state.cards.pos > 0) {
      state.cards.pos -= 1;
      state.cards.showAnswer = false;
    } else if (act === 'next' && state.cards.pos < state.cards.order.length - 1) {
      state.cards.pos += 1;
      state.cards.showAnswer = false;
    } else if (act === 'shuffle') {
      const arr = [...state.cards.order];
      for (let i = arr.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      state.cards.order = arr;
      state.cards.pos = 0;
      state.cards.showAnswer = false;
    } else if (act === 'reset') {
      state.cards.order = FLASHCARDS.map((_, idx) => idx);
      state.cards.pos = 0;
      state.cards.showAnswer = false;
    }
    renderApp();
    return;
  }

  // 17. Reset checklist
  if (target.closest('[data-reset-checklist]')) {
    state.checklist = {};
    saveChecklist(state.checklist);
    renderApp();
    return;
  }

  // 18. Click-to-translate Spanish block or table cell (without re-rendering whole page!)
  const trBlock = target.closest('[data-tr]');
  if (trBlock) {
    toggleTranslationElement(trBlock);
    return;
  }

  const trCell = target.closest('[data-tr-cell]');
  if (trCell) {
    toggleTranslationElement(trCell);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (target.matches('[data-tr], [data-tr-cell]')) {
    event.preventDefault();
    toggleTranslationElement(target);
  }
});

document.addEventListener('input', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) return;

  if (target.id === 'topic-search') {
    const caret = target.selectionStart;
    state.searchQuery = target.value;
    renderApp();
    const restored = document.getElementById('topic-search');
    if (restored instanceof HTMLInputElement) {
      restored.focus();
      if (caret !== null) restored.setSelectionRange(caret, caret);
    }
    return;
  }

  const scoreAttr = target.getAttribute('data-exam-score');
  if (scoreAttr) {
    const [examId, partId, maxStr] = scoreAttr.split('::');
    const maxVal = parseFloat(maxStr);
    let num = parseFloat(target.value);
    if (!Number.isFinite(num)) {
      delete state.examScores[examId][partId];
    } else {
      if (num < 0) num = 0;
      if (num > maxVal) num = maxVal;
      state.examScores[examId][partId] = num;
    }
    const exam = examId === 'sim-2' ? SIMULACRO_2 : SIMULACRO_1;
    const total = computeExamTotal(exam);
    const totalEl = document.getElementById('exam-total-score');
    const gradeEl = document.getElementById('exam-grade-label');
    if (totalEl) totalEl.textContent = `${total.toFixed(2)} / 10`;
    if (gradeEl) gradeEl.textContent = getGradeLabel(total);
  }
});

document.addEventListener('change', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) return;
  const checkId = target.getAttribute('data-check-item');
  if (checkId) {
    state.checklist[checkId] = target.checked;
    saveChecklist(state.checklist);
    renderApp();
  }
});

renderApp();
