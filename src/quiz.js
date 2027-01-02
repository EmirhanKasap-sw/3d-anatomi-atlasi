// src/quiz.js — Etkileşimli Quiz (Test) Modülü
import * as THREE from 'three';

export function initQuizMode({
  anatomyRoot,
  clickableParts,
  getInfoForMesh,
  focusOnMesh,
  getLayerMap,
  onBeforeStart,
  onAfterStop,
  onQuizActiveChange
}) {
  const btnQuiz = document.getElementById('btn-quiz');
  const quizPanel = document.getElementById('quiz-panel');
  const quizCategory = document.getElementById('quiz-category');
  const quizOptionsEl = document.getElementById('quiz-options');
  const quizFeedback = document.getElementById('quiz-feedback');
  const quizScoreEl = document.getElementById('quiz-score');
  const quizStreakEl = document.getElementById('quiz-streak');
  const btnQuizNext = document.getElementById('btn-quiz-next');
  const btnQuizExit = document.getElementById('btn-quiz-exit');
  const infoPanelEl = document.getElementById('info-panel');

  let isQuizActive = false;
  let quizScore = 0;
  let quizStreak = 0;
  let quizTargetMesh = null;
  let quizAnswered = false;
  let savedQuizLayerState = null;

  function setQuizActive(val) {
    isQuizActive = Boolean(val);
    if (typeof onQuizActiveChange === 'function') {
      onQuizActiveChange(isQuizActive);
    }
  }

  function clearQuizHighlight() {
    if (quizTargetMesh && quizTargetMesh.material && quizTargetMesh.material.emissive) {
      quizTargetMesh.material.emissive.setHex(0x000000);
    }
    quizTargetMesh = null;
  }

  function getMeshWorldCenter(mesh) {
    return new THREE.Box3().setFromObject(mesh).getCenter(new THREE.Vector3());
  }

  function getQuizPool(category) {
    const seen = new Set();
    const pool = [];

    for (const mesh of clickableParts) {
      if (mesh.userData.organOriginallyHidden) continue;
      if (category !== 'all' && mesh.userData.layer !== category) continue;
      const info = getInfoForMesh(mesh);
      if (!info || !info.title || seen.has(info.title)) continue;
      seen.add(info.title);
      pool.push({ mesh, info });
    }
    return pool;
  }

  function isolateLayerForQuiz(activeLayer) {
    const map = getLayerMap();
    Object.entries(map).forEach(([key, entry]) => {
      const isTargetLayer = key === activeLayer;
      entry.group.visible = isTargetLayer;
      if (entry.btn) entry.btn.classList.toggle('active', isTargetLayer);
    });
  }

  function pickMediumDistractors(target, pool) {
    anatomyRoot.updateMatrixWorld(true);
    const targetLayer = target.mesh.userData.layer;
    const targetCenter = getMeshWorldCenter(target.mesh);

    const sameLayerCandidates = pool
      .filter((item) => item.info.title !== target.info.title && item.mesh.userData.layer === targetLayer)
      .map((item) => ({
        item,
        dist: getMeshWorldCenter(item.mesh).distanceTo(targetCenter)
      }))
      .sort((a, b) => a.dist - b.dist);

    const nearSlice = sameLayerCandidates.slice(0, 9).map((x) => x.item);
    nearSlice.sort(() => Math.random() - 0.5);
    const distractors = nearSlice.slice(0, 3);

    if (distractors.length < 3) {
      const fallback = pool
        .filter((item) => item.info.title !== target.info.title && !distractors.includes(item))
        .sort(() => Math.random() - 0.5);
      while (distractors.length < 3 && fallback.length > 0) {
        distractors.push(fallback.pop());
      }
    }

    return distractors;
  }

  function loadNextQuizQuestion() {
    clearQuizHighlight();
    quizAnswered = false;
    if (btnQuizNext) btnQuizNext.style.display = 'none';
    if (quizOptionsEl) quizOptionsEl.innerHTML = '';

    const cat = quizCategory ? quizCategory.value : 'skeleton';
    const pool = getQuizPool(cat);

    if (pool.length < 4) {
      if (quizFeedback) {
        quizFeedback.innerText = 'Bu katman henüz yüklenmedi, birkaç saniye bekle veya başka kategori seç.';
      }
      return;
    }

    const target = pool[Math.floor(Math.random() * pool.length)];
    quizTargetMesh = target.mesh;

    isolateLayerForQuiz(quizTargetMesh.userData.layer);
    quizTargetMesh.visible = true;
    if (quizTargetMesh.material && quizTargetMesh.material.emissive) {
      quizTargetMesh.material.emissive.setHex(0xf59e0b);
    }
    focusOnMesh(quizTargetMesh);

    const distractors = pickMediumDistractors(target, pool);
    const choices = [target, ...distractors].sort(() => Math.random() - 0.5);

    if (quizFeedback) quizFeedback.innerText = 'Parlayan yapıyı tahmin et...';

    choices.forEach((choice) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt-btn';
      btn.innerText = choice.info.title;

      btn.addEventListener('click', () => {
        if (quizAnswered) return;
        quizAnswered = true;

        const allBtns = quizOptionsEl.querySelectorAll('.quiz-opt-btn');
        allBtns.forEach((b) => (b.disabled = true));

        if (choice.info.title === target.info.title) {
          btn.classList.add('correct');
          quizScore += 10;
          quizStreak += 1;
          if (quizFeedback) quizFeedback.innerText = `✅ Doğru! (${target.info.latin})`;
        } else {
          btn.classList.add('wrong');
          quizStreak = 0;
          allBtns.forEach((b) => {
            if (b.innerText === target.info.title) b.classList.add('correct');
          });
          if (quizFeedback) {
            quizFeedback.innerText = `❌ Yanlış! Doğrusu: ${target.info.title} (${target.info.latin})`;
          }
        }

        if (quizScoreEl) quizScoreEl.innerText = `🏆 Skor: ${quizScore}`;
        if (quizStreakEl) quizStreakEl.innerText = `🔥 Seri: ${quizStreak}`;
        if (btnQuizNext) btnQuizNext.style.display = 'inline-block';
      });

      quizOptionsEl.appendChild(btn);
    });
  }

  function startQuizMode() {
    if (typeof onBeforeStart === 'function') onBeforeStart();

    const map = getLayerMap();
    savedQuizLayerState = {};
    Object.entries(map).forEach(([key, entry]) => {
      savedQuizLayerState[key] = entry.group.visible;
    });

    setQuizActive(true);
    if (infoPanelEl) infoPanelEl.style.display = 'none';
    if (btnQuiz) btnQuiz.classList.add('active');
    if (quizPanel) quizPanel.classList.add('open');

    loadNextQuizQuestion();
  }

  function stopQuizMode() {
    setQuizActive(false);
    clearQuizHighlight();

    if (savedQuizLayerState) {
      const map = getLayerMap();
      Object.entries(map).forEach(([key, entry]) => {
        const wasVisible = Boolean(savedQuizLayerState[key]);
        entry.group.visible = wasVisible;
        if (entry.btn) entry.btn.classList.toggle('active', wasVisible);
      });
      savedQuizLayerState = null;
    }

    if (typeof onAfterStop === 'function') onAfterStop();
    if (infoPanelEl) infoPanelEl.style.display = '';
    if (btnQuiz) btnQuiz.classList.remove('active');
    if (quizPanel) quizPanel.classList.remove('open');
  }

  (function keepQuizHighlight() {
    requestAnimationFrame(keepQuizHighlight);
    if (isQuizActive && quizTargetMesh && quizTargetMesh.material && quizTargetMesh.material.emissive) {
      quizTargetMesh.material.emissive.setHex(0xf59e0b);
    }
  })();

  if (btnQuiz) {
    btnQuiz.addEventListener('click', () => {
      if (isQuizActive) stopQuizMode();
      else startQuizMode();
    });
  }
  if (btnQuizNext) btnQuizNext.addEventListener('click', loadNextQuizQuestion);
  if (btnQuizExit) btnQuizExit.addEventListener('click', stopQuizMode);
  if (quizCategory) {
    quizCategory.addEventListener('change', () => {
      if (isQuizActive) loadNextQuizQuestion();
    });
  }

  return { startQuizMode, stopQuizMode };
}
