// src/dissection.js
// Sanal Diseksiyon Araç Çubuğu: Sürekli Soyma, Soluklaştır, Diğerlerini Soluklaştır, Ctrl+Z Geri Al

export function initDissectionTools({
  getSelectedPart,
  getVisibleMeshes,
  onClearSelection,
  isInspecting,
  isQuizActive
}) {
  const historyStack = [];
  const fadedStates = new Map(); // mesh -> [{ transparent, opacity, depthWrite }]
  const hiddenByDissection = new Set();

  let isPeelMode = false;
  let lastSelected = undefined;
  let lastBarHidden = null;

  // --- YARDIMCI MATERYAL FONKSİYONLARI ---
  function getMaterials(mesh) {
    if (!mesh || !mesh.material) return [];
    return Array.isArray(mesh.material) ? mesh.material : [mesh.material];
  }

  function applyFade(mesh, fade, opacity = 0.14) {
    if (!mesh || !mesh.material) return;
    const mats = getMaterials(mesh);

    if (fade) {
      if (!fadedStates.has(mesh)) {
        fadedStates.set(
          mesh,
          mats.map((m) => ({
            transparent: m.transparent,
            opacity: m.opacity,
            depthWrite: m.depthWrite
          }))
        );
      }
      mats.forEach((m) => {
        m.transparent = true;
        m.opacity = opacity;
        m.depthWrite = false;
        m.needsUpdate = true;
      });
    } else if (fadedStates.has(mesh)) {
      const saved = fadedStates.get(mesh);
      mats.forEach((m, idx) => {
        const orig = saved[idx];
        if (!orig) return;
        m.transparent = orig.transparent;
        m.opacity = orig.opacity;
        m.depthWrite = orig.depthWrite;
        m.needsUpdate = true;
      });
      fadedStates.delete(mesh);
    }
  }

  function snapshotMesh(mesh) {
    return {
      mesh,
      prevVisible: mesh.visible,
      prevFaded: fadedStates.has(mesh)
    };
  }

  // --- DİSEKSİYON İŞLEMLERİ ---
  function hideMesh(mesh) {
    if (!mesh || !mesh.visible) return false;

    historyStack.push([snapshotMesh(mesh)]);
    mesh.visible = false;
    hiddenByDissection.add(mesh);

    if (mesh.material && mesh.material.emissive) {
      mesh.material.emissive.setHex(0x000000);
    }
    if (getSelectedPart && getSelectedPart() === mesh && onClearSelection) {
      onClearSelection();
    }

    syncUI();
    return true;
  }

  function toggleFadeSelected() {
    const target = getSelectedPart ? getSelectedPart() : null;
    if (!target) return;

    const willFade = !fadedStates.has(target);
    historyStack.push([snapshotMesh(target)]);
    applyFade(target, willFade, 0.16);
    syncUI();
  }

  function toggleFadeOthers() {
    const target = getSelectedPart ? getSelectedPart() : null;
    if (!target || !getVisibleMeshes) return;

    const visibleMeshes = getVisibleMeshes();
    const others = visibleMeshes.filter((m) => m !== target);
    if (others.length === 0) return;

    // Diğerlerinin tamamı zaten soluksa geri aç, değilse hepsini soluklaştır
    const allOthersFaded = others.every((m) => fadedStates.has(m));
    const snapshot = [];

    if (!allOthersFaded) {
      if (fadedStates.has(target)) {
        snapshot.push(snapshotMesh(target));
        applyFade(target, false);
      }
      others.forEach((m) => {
        if (!fadedStates.has(m)) {
          snapshot.push(snapshotMesh(m));
          applyFade(m, true, 0.14);
        }
      });
    } else {
      others.forEach((m) => {
        if (fadedStates.has(m)) {
          snapshot.push(snapshotMesh(m));
          applyFade(m, false);
        }
      });
    }

    if (snapshot.length > 0) {
      historyStack.push(snapshot);
      syncUI();
    }
  }

  function undo() {
    if (historyStack.length === 0) return false;
    const action = historyStack.pop();

    action.forEach(({ mesh, prevVisible, prevFaded }) => {
      mesh.visible = prevVisible;
      if (prevVisible) hiddenByDissection.delete(mesh);
      else hiddenByDissection.add(mesh);

      applyFade(mesh, prevFaded, 0.15);
    });

    syncUI();
    return true;
  }

  function resetAll() {
    hiddenByDissection.forEach((mesh) => {
      mesh.visible = true;
    });
    hiddenByDissection.clear();

    Array.from(fadedStates.keys()).forEach((mesh) => {
      applyFade(mesh, false);
    });
    fadedStates.clear();

    historyStack.length = 0;
    setPeelMode(false);
    syncUI();
  }

  function setPeelMode(enabled) {
    isPeelMode = Boolean(enabled);
    document.body.classList.toggle('dissection-peel-active', isPeelMode);
    if (btnPeel) {
      btnPeel.classList.toggle('active', isPeelMode);
      btnPeel.innerText = isPeelMode ? '🔪 Soyma: Açık' : '🔪 Soyma Modu';
    }
  }

  function handleMeshClick(mesh) {
    if (!isPeelMode) return false;
    if ((isInspecting && isInspecting()) || (isQuizActive && isQuizActive())) return false;
    return hideMesh(mesh);
  }

  // --- YÜZEN ARAÇ ÇUBUĞU (UI) ---
  const bar = document.createElement('div');
  bar.id = 'dissection-bar';
  bar.setAttribute('aria-label', 'Diseksiyon Araçları');
  bar.innerHTML = `
    <button type="button" id="btn-dissect-peel" class="dissect-btn" title="Aktifken tıkladığın parçayı anında gizler (ESC ile çık)">🔪 Soyma Modu</button>
    <span class="dissect-sep"></span>
    <button type="button" id="btn-dissect-fade" class="dissect-btn" title="Seçili parçayı yarı şeffaf yap / geri aç" disabled>👻 Soluklaştır</button>
    <button type="button" id="btn-dissect-fade-others" class="dissect-btn" title="Seçili parça hariç diğerlerini şeffaf yap" disabled>🎯 Diğerlerini Soluklaştır</button>
    <span class="dissect-sep"></span>
    <button type="button" id="btn-dissect-undo" class="dissect-btn" title="Son işlemi geri al (Ctrl+Z)" disabled>↩️ Geri Al</button>
    <button type="button" id="btn-dissect-reset" class="dissect-btn" title="Tüm gizleme ve soluklaştırmaları temizle" disabled>🔄 Sıfırla</button>
  `;
  document.body.appendChild(bar);

  const btnPeel = bar.querySelector('#btn-dissect-peel');
  const btnFade = bar.querySelector('#btn-dissect-fade');
  const btnFadeOthers = bar.querySelector('#btn-dissect-fade-others');
  const btnUndo = bar.querySelector('#btn-dissect-undo');
  const btnReset = bar.querySelector('#btn-dissect-reset');

  btnPeel.addEventListener('click', () => setPeelMode(!isPeelMode));
  btnFade.addEventListener('click', toggleFadeSelected);
  btnFadeOthers.addEventListener('click', toggleFadeOthers);
  btnUndo.addEventListener('click', undo);
  btnReset.addEventListener('click', resetAll);

  // Kısayollar: Ctrl+Z (Geri Al) ve ESC (Soyma Modundan Çık)
  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    const blocked = (isInspecting && isInspecting()) || (isQuizActive && isQuizActive());
    if (blocked) return;

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) {
      if (historyStack.length > 0) {
        e.preventDefault();
        undo();
      }
    } else if (e.key === 'Escape' && isPeelMode) {
      setPeelMode(false);
    }
  });

  function syncUI() {
    const selected = getSelectedPart ? getSelectedPart() : null;
    const hasHistory = historyStack.length > 0;
    const hasAnyState = hasHistory || fadedStates.size > 0 || hiddenByDissection.size > 0;

    btnFade.disabled = !selected;
    btnFadeOthers.disabled = !selected;

    const isSelectedFaded = Boolean(selected && fadedStates.has(selected));
    btnFade.classList.toggle('active', isSelectedFaded);
    btnFade.innerText = isSelectedFaded ? '👁️ Netleştir' : '👻 Soluklaştır';

    btnUndo.disabled = !hasHistory;
    btnUndo.innerText = hasHistory ? `↩️ Geri Al (${historyStack.length})` : '↩️ Geri Al';

    btnReset.disabled = !hasAnyState;
  }

  // Özel İncele / Quiz durumları ve parça seçimi değiştiğinde barı senkronla
  (function tickDissectionBar() {
    requestAnimationFrame(tickDissectionBar);

    const hideBar = Boolean(
      (isInspecting && isInspecting()) || (isQuizActive && isQuizActive())
    );
    if (hideBar !== lastBarHidden) {
      lastBarHidden = hideBar;
      bar.classList.toggle('hidden', hideBar);
      if (hideBar && isPeelMode) setPeelMode(false);
    }

    const currentSelected = getSelectedPart ? getSelectedPart() : null;
    if (currentSelected !== lastSelected) {
      lastSelected = currentSelected;
      syncUI();
    }
  })();

  syncUI();

  return {
    handleMeshClick,
    hideMesh,
    undo,
    resetAll,
    setPeelMode,
    syncUI
  };
}
