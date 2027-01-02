import './regions.css';
import * as THREE from 'three';

const REGION_PRESETS = [
  {
    id: 'all',
    label: '🧍 Tüm Vücut',
    sub: 'Tam görünüm'
  },
  {
    id: 'head',
    label: '🧠 Baş & Beyin',
    sub: 'Kafatası + Sinir',
    bounds: { xMin: -0.32, xMax: 0.32, yMin: 0.81, yMax: 1.03 },
    layers: ['skeleton', 'nervous'],
    skeletonXray: true,
    viewDir: [0.22, 0.08, 1],
    zoom: 1.42
  },
  {
    id: 'thorax',
    label: '🫀 Toraks & Kalp',
    sub: 'Göğüs + Dolaşım',
    bounds: { xMin: -0.27, xMax: 0.27, yMin: 0.64, yMax: 0.84 },
    layers: ['skeleton', 'cardio', 'organs'],
    skeletonXray: true,
    viewDir: [0.16, 0.08, 1],
    zoom: 1.38
  },
  {
    id: 'abdomen',
    label: '🩻 Karın & Pelvis',
    sub: 'Organlar + Leğen',
    bounds: { xMin: -0.28, xMax: 0.28, yMin: 0.43, yMax: 0.68 },
    layers: ['skeleton', 'organs'],
    skeletonXray: false,
    viewDir: [0.14, 0.06, 1],
    zoom: 1.42
  },
  {
    id: 'shoulder',
    label: '🦴 Omuz Eklemi',
    sub: 'Sol omuz + Bağlar',
    bounds: { xMin: 0.13, xMax: 0.44, yMin: 0.72, yMax: 0.87 },
    layers: ['skeleton', 'joints'],
    skeletonXray: false,
    viewDir: [0.45, 0.14, 0.9],
    zoom: 1.65
  },
  {
    id: 'knee',
    label: '🦵 Diz Eklemi',
    sub: 'Sol diz + Menisküs',
    bounds: { xMin: 0.01, xMax: 0.28, yMin: 0.21, yMax: 0.34 },
    layers: ['skeleton', 'joints'],
    skeletonXray: false,
    viewDir: [0.42, 0.1, 0.92],
    zoom: 1.7
  },
  {
    id: 'hand',
    label: '✋ El & Bilek',
    sub: 'Sol el kemik & bağ',
    bounds: { xMin: 0.29, xMax: 0.56, yMin: 0.38, yMax: 0.54 },
    layers: ['skeleton', 'joints'],
    skeletonXray: false,
    viewDir: [0.32, 0.12, 0.95],
    zoom: 1.6
  },
  {
    id: 'foot',
    label: '🦶 Ayak & Bilek',
    sub: 'Sol ayak + Bağlar',
    bounds: { xMin: 0.0, xMax: 0.28, yMin: -0.02, yMax: 0.11 },
    layers: ['skeleton', 'joints'],
    skeletonXray: false,
    viewDir: [0.48, 0.22, 0.86],
    zoom: 1.7
  }
];

export function initRegionalPresets({
  anatomyRoot,
  skeletonGroup,
  clickableParts,
  getLayerMap,
  getSkeletonXray,
  setSkeletonXray,
  camera,
  flyTo,
  resetCamera,
  onBeforeRegionChange,
  isInspecting,
  isQuizActive
}) {
  let activeRegionId = 'all';
  let savedPreRegionState = null;
  let lastFilteredCount = -1;
  let lastWidgetHidden = null;

  // --- UI OLUŞTURMA ---
  const widget = document.createElement('div');
  widget.id = 'regions-widget';
  widget.innerHTML = `
    <div id="regions-popover" role="menu" aria-label="Bölgesel Hazır Sahneler">
      <div class="regions-title-row">
        <span>📍 Bölgesel Hazır Sahneler</span>
      </div>
      <div class="regions-grid">
        ${REGION_PRESETS.map(
          (r) => `
          <button type="button" class="region-item-btn${r.id === 'all' ? ' active' : ''}" data-region="${r.id}">
            <span>${r.label}</span>
            <small>${r.sub}</small>
          </button>`
        ).join('')}
      </div>
      <div class="regions-hint">
        Bölge seçiliyken sol panelden Kas, Damar veya Sinir açarsan yalnızca o bölgedeki yapılar gelir.
      </div>
    </div>
    <button type="button" id="btn-regions-toggle" aria-expanded="false">📍 Bölgeler ▴</button>
  `;
  document.body.appendChild(widget);

  const btnToggle = widget.querySelector('#btn-regions-toggle');
  const popover = widget.querySelector('#regions-popover');
  const itemBtns = Array.from(widget.querySelectorAll('.region-item-btn'));

  function setMenuOpen(open) {
    popover.classList.toggle('open', open);
    btnToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function syncButtonUI() {
    const preset = REGION_PRESETS.find((r) => r.id === activeRegionId) || REGION_PRESETS[0];
    const isFiltered = activeRegionId !== 'all';

    btnToggle.classList.toggle('has-region', isFiltered);
    btnToggle.innerText = isFiltered ? `${preset.label} ▾` : '📍 Bölgeler ▴';

    itemBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.region === activeRegionId);
    });
  }

  function getBodyBounds() {
    if (!anatomyRoot) return null;
    anatomyRoot.updateMatrixWorld(true);
    const ref = skeletonGroup && skeletonGroup.children.length > 0 ? skeletonGroup : anatomyRoot;
    const box = new THREE.Box3().setFromObject(ref);
    if (box.isEmpty()) return null;
    return {
      box,
      size: box.getSize(new THREE.Vector3()),
      center: box.getCenter(new THREE.Vector3())
    };
  }

  function buildRegionBox(preset, body) {
    const { box, size, center } = body;
    const b = preset.bounds;
    const min = new THREE.Vector3(
      center.x + b.xMin * size.x,
      box.min.y + b.yMin * size.y,
      box.min.z - 0.5
    );
    const max = new THREE.Vector3(
      center.x + b.xMax * size.x,
      box.min.y + b.yMax * size.y,
      box.max.z + 0.5
    );
    return new THREE.Box3(min, max);
  }

  function filterMeshesForPreset(preset, body) {
    const regionBox = buildRegionBox(preset, body);
    const meshBox = new THREE.Box3();

    for (const mesh of clickableParts) {
      if (mesh.userData.isCovering || mesh.userData.organOriginallyHidden) continue;
      if (!mesh.geometry) continue;
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      if (!mesh.geometry.boundingBox) continue;

      meshBox.copy(mesh.geometry.boundingBox).applyMatrix4(mesh.matrixWorld);
      if (!Number.isFinite(meshBox.min.x)) continue;

      mesh.visible = regionBox.intersectsBox(meshBox);
    }

    lastFilteredCount = clickableParts.length;
    return regionBox;
  }

  function focusOnRegionBox(regionBox, preset) {
    if (!camera || !flyTo) return;

    const center = regionBox.getCenter(new THREE.Vector3());
    // Z merkezini gövde merkezine hizala (geniş Z marjını kırp)
    const size = regionBox.getSize(new THREE.Vector3());
    const effectiveMax = Math.max(size.x, size.y, 0.22);

    const vFov = THREE.MathUtils.degToRad(camera.fov || 60);
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
    const minFov = Math.min(vFov, hFov);
    const dist = ((effectiveMax / 2) / Math.tan(minFov / 2)) * (preset.zoom || 1.5);

    const dir = new THREE.Vector3(...(preset.viewDir || [0.15, 0.08, 1])).normalize();
    const destPos = center.clone().addScaledVector(dir, dist);
    flyTo(destPos, center, 620);
  }

  function applyLayersForPreset(preset) {
    const layerMap = getLayerMap ? getLayerMap() : {};
    const wanted = new Set(preset.layers || ['skeleton']);

    Object.entries(layerMap).forEach(([key, entry]) => {
      if (!entry || !entry.group) return;
      const on = wanted.has(key);
      entry.group.visible = on;
      if (entry.btn) entry.btn.classList.toggle('active', on);
    });

    if (setSkeletonXray && typeof preset.skeletonXray === 'boolean') {
      setSkeletonXray(preset.skeletonXray);
    }
  }

  function resetRegion(restoreState = true) {
    const wasFiltered = activeRegionId !== 'all';
    activeRegionId = 'all';
    lastFilteredCount = -1;

    if (onBeforeRegionChange && wasFiltered) onBeforeRegionChange();

    for (const mesh of clickableParts) {
      if (mesh.userData.isCovering || mesh.userData.organOriginallyHidden) continue;
      mesh.visible = true;
    }

    if (restoreState && savedPreRegionState) {
      const layerMap = getLayerMap ? getLayerMap() : {};
      Object.entries(savedPreRegionState.layers).forEach(([key, wasVisible]) => {
        const entry = layerMap[key];
        if (!entry || !entry.group) return;
        entry.group.visible = wasVisible;
        if (entry.btn) entry.btn.classList.toggle('active', wasVisible);
      });
      if (setSkeletonXray) {
        setSkeletonXray(savedPreRegionState.xray);
      }
      savedPreRegionState = null;
    }

    if (restoreState && resetCamera) {
      resetCamera();
    }

    syncButtonUI();
    setMenuOpen(false);
  }

  function applyRegion(regionId) {
    if (regionId === 'all') {
      resetRegion(true);
      return;
    }

    const preset = REGION_PRESETS.find((r) => r.id === regionId);
    if (!preset) return;

    const body = getBodyBounds();
    if (!body) return;

    if (onBeforeRegionChange) onBeforeRegionChange();

    // İlk kez bölgeye girilirken kullanıcının mevcut katman ve X-Ray durumunu yedekle
    if (activeRegionId === 'all' && !savedPreRegionState) {
      const layerMap = getLayerMap ? getLayerMap() : {};
      const layers = {};
      Object.entries(layerMap).forEach(([key, entry]) => {
        layers[key] = Boolean(entry?.group?.visible);
      });
      savedPreRegionState = {
        layers,
        xray: getSkeletonXray ? Boolean(getSkeletonXray()) : false
      };
    }

    activeRegionId = regionId;
    applyLayersForPreset(preset);
    const regionBox = filterMeshesForPreset(preset, body);
    focusOnRegionBox(regionBox, preset);

    syncButtonUI();
    setMenuOpen(false);
  }

  // --- OLAY DİNLEYİCİLERİ ---
  btnToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    setMenuOpen(!popover.classList.contains('open'));
  });

  itemBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      applyRegion(btn.dataset.region);
    });
  });

  window.addEventListener('click', (e) => {
    if (!widget.contains(e.target)) {
      setMenuOpen(false);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popover.classList.contains('open')) {
      setMenuOpen(false);
    }
  });

  // Geç yüklenen GLB katmanlarını ve Özel İncele / Quiz gizlemelerini senkronla
  (function tickRegions() {
    requestAnimationFrame(tickRegions);

    const hideWidget = Boolean(
      (isInspecting && isInspecting()) || (isQuizActive && isQuizActive())
    );
    if (hideWidget !== lastWidgetHidden) {
      lastWidgetHidden = hideWidget;
      widget.classList.toggle('hidden', hideWidget);
      if (hideWidget) setMenuOpen(false);
    }

    if (activeRegionId !== 'all' && clickableParts.length !== lastFilteredCount) {
      const preset = REGION_PRESETS.find((r) => r.id === activeRegionId);
      const body = getBodyBounds();
      if (preset && body) filterMeshesForPreset(preset, body);
    }
  })();

  syncButtonUI();

  return {
    applyRegion,
    resetRegion,
    getActiveRegion: () => activeRegionId
  };
}
