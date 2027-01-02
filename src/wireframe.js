// src/wireframe.js — Özel İncele Tel Kafes (Wireframe) Modülü

export function initWireframeMode({ getInspectTarget, isInspecting }) {
  const btnStudioWireframe = document.getElementById('btn-studio-wireframe');
  let isWireframeActive = false;
  let wireframeTarget = null;
  const savedWireframeMats = new Map();

  function clearStudioWireframe() {
    savedWireframeMats.forEach((origWireframe, mat) => {
      mat.wireframe = origWireframe;
      mat.needsUpdate = true;
    });
    savedWireframeMats.clear();
    isWireframeActive = false;
    wireframeTarget = null;
    if (btnStudioWireframe) btnStudioWireframe.classList.remove('active');
  }

  function applyStudioWireframe(target) {
    if (!target) return;
    clearStudioWireframe();

    target.traverse((obj) => {
      if (!obj.isMesh || !obj.material) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((mat) => {
        if (!savedWireframeMats.has(mat)) {
          savedWireframeMats.set(mat, Boolean(mat.wireframe));
        }
        mat.wireframe = true;
        mat.needsUpdate = true;
      });
    });

    isWireframeActive = true;
    wireframeTarget = target;
    if (btnStudioWireframe) btnStudioWireframe.classList.add('active');
  }

  if (btnStudioWireframe) {
    btnStudioWireframe.addEventListener('click', () => {
      const target = getInspectTarget();
      if (!target) return;
      if (isWireframeActive) clearStudioWireframe();
      else applyStudioWireframe(target);
    });
  }

  (function tickStudioWireframe() {
    requestAnimationFrame(tickStudioWireframe);
    if (!isWireframeActive) return;

    const inspectingNow = Boolean(isInspecting());
    const currentTarget = inspectingNow ? getInspectTarget() : null;
    if (!inspectingNow || currentTarget !== wireframeTarget) {
      clearStudioWireframe();
    }
  })();

  return { clearStudioWireframe };
}
