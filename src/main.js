import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { getSkeletonInfo } from './skeletonData.js';
import { getMuscleInfo } from './muscleData.js';
import { getCardioInfo } from './cardiovascularData.js';
import { getNervousInfo } from './nervousData.js';
import { getOrganInfo } from './organsData.js';
import { getInspectDetails } from './inspectDetailsData.js';
import { getJointInfo } from './jointsData.js';


// 1. SAHNE, KAMERA VE RENDERER
const scene = new THREE.Scene();
scene.background = null;

const defaultCamPos = new THREE.Vector3(0, 1.2, 4.5);
const defaultTarget = new THREE.Vector3(0, 0, 0);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.05, 1000);
camera.position.copy(defaultCamPos);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setClearColor(0x000000, 0);
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

renderer.localClippingEnabled = true;
document.body.appendChild(renderer.domElement);


renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enablePan = true;
controls.panSpeed = 1.2;
controls.zoomToCursor = true;
controls.screenSpacePanning = true;

// 2. IŞIKLANDIRMA (3 noktalı stüdyo ışığı)
scene.add(new THREE.AmbientLight(0xffffff, 0.32));

const hemiLight = new THREE.HemisphereLight(0xfff5f0, 0x1e293b, 0.5);
scene.add(hemiLight);

const frontLight = new THREE.DirectionalLight(0xffffff, 1.8);
frontLight.position.set(4, 8, 6);
scene.add(frontLight);

const sideLight = new THREE.DirectionalLight(0xffeedd, 1.1);
sideLight.position.set(-6, 3, 2);
scene.add(sideLight);

const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.9);
rimLight.position.set(0, 4, -7);
scene.add(rimLight);

// 3. DRACO ÇÖZÜCÜLÜ GLTF LOADER
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');

// YÜKLEME EKRANI YÖNETİCİSİ (PRELOADER)
const loaderScreen = document.getElementById('loader-screen');
const loaderBar = document.getElementById('loader-bar');
const loaderPercent = document.getElementById('loader-percent');
const loaderStatus = document.getElementById('loader-status');

let maxLoadPercent = 0;

function getLoadingLabel(url) {
  const lower = (url || '').toLowerCase();
    if (lower.includes('joint')) return 'Eklemler ve bağlar yükleniyor...';
  if (lower.includes('skeleton')) return 'İskelet sistemi hazırlanıyor...';
  if (lower.includes('muscle')) return 'Kas sistemi yükleniyor...';
  if (lower.includes('cardio') || lower.includes('vascular')) return 'Dolaşım sistemi bağlanıyor...';
  if (lower.includes('nervous') || lower.includes('brain')) return 'Sinir sistemi haritalanıyor...';
  if (lower.includes('organ')) return 'İç organlar yerleştiriliyor...';
  if (lower.includes('draco')) return '3D model çözücü başlatılıyor...';
  return 'Anatomik katmanlar yükleniyor...';
}

function updateLoaderUI(percent, statusText) {
  if (loaderBar) loaderBar.style.width = `${percent}%`;
  if (loaderPercent) loaderPercent.innerText = `%${percent}`;
  if (loaderStatus && statusText) loaderStatus.innerText = statusText;
}

function hideLoaderScreen() {
  if (!loaderScreen || loaderScreen.classList.contains('hidden')) return;
  updateLoaderUI(100, 'Atlas hazır!');
  setTimeout(() => {
    loaderScreen.classList.add('hidden');
    setTimeout(() => {
      loaderScreen.style.display = 'none';
    }, 600);
  }, 300);
}

const loadingManager = new THREE.LoadingManager();

loadingManager.onProgress = (url, itemsLoaded, itemsTotal) => {
  if (itemsTotal <= 0) return;
  const rawPercent = Math.round((itemsLoaded / itemsTotal) * 100);
  // Yüzde çubuğunun geri zıplamasını önle ve bitene kadar %98'de tut
  maxLoadPercent = Math.max(maxLoadPercent, Math.min(rawPercent, 98));
  updateLoaderUI(maxLoadPercent, getLoadingLabel(url));
};

loadingManager.onLoad = () => {
  hideLoaderScreen();
};

loadingManager.onError = (url) => {
  console.warn('Yükleme hatası:', url);
  // Tek bir dosya hata verse bile kullanıcı ekranda kilitli kalmasın
  setTimeout(hideLoaderScreen, 1500);
};

const loader = new GLTFLoader(loadingManager);

loader.setDRACOLoader(dracoLoader);
const lazyLoader = new GLTFLoader();
lazyLoader.setDRACOLoader(dracoLoader);


// Z-ANATOMY ORTAK KÖK GRUBU (Tüm sistemler milimetrik hizalanır)
const anatomyRoot = new THREE.Group();
scene.add(anatomyRoot);

const skeletonGroup = new THREE.Group();
const muscleGroup = new THREE.Group();
const cardioGroup = new THREE.Group();
const nervousGroup = new THREE.Group();
const organsGroup = new THREE.Group();
const jointsGroup = new THREE.Group();
jointsGroup.visible = false;
cardioGroup.visible = false;
nervousGroup.visible = false;
organsGroup.visible = false;
jointsGroup.visible = false;
 // Başlangıçta kapalı gelsin


anatomyRoot.add(skeletonGroup);
anatomyRoot.add(muscleGroup);
anatomyRoot.add(cardioGroup);
anatomyRoot.add(nervousGroup);
anatomyRoot.add(organsGroup);
anatomyRoot.add(jointsGroup);



const clickableParts = [];
const skeletonMeshes = [];
const muscleMeshes = [];
const cardioMeshes = [];
const nervousMeshes = [];
const organsMeshes = [];
const jointsMeshes = [];


// KALP ATIŞI PİVOTLARI (Kulakçık ve Karıncık ayrı fazlarda kasılır)
const heartPivot = new THREE.Group();
const atriaPivot = new THREE.Group();
const ventriclePivot = new THREE.Group();
heartPivot.add(atriaPivot, ventriclePivot);
cardioGroup.add(heartPivot);
let heartReady = false;

// NEFES ANİMASYONU PİVOT GRUPLARI
const skeletonChestPivot = new THREE.Group();
const skeletonShoulderPivot = new THREE.Group();
const muscleChestPivot = new THREE.Group();
const muscleShoulderPivot = new THREE.Group();
const muscleAbdomenPivot = new THREE.Group();
const muscleDiaphragmPivot = new THREE.Group();
const organsLungPivot = new THREE.Group();
const cardioChestPivot = new THREE.Group();
const nervousChestPivot = new THREE.Group();
const jointsChestPivot = new THREE.Group();
const jointsShoulderPivot = new THREE.Group();


skeletonGroup.add(skeletonChestPivot, skeletonShoulderPivot);
muscleGroup.add(muscleChestPivot, muscleShoulderPivot, muscleAbdomenPivot, muscleDiaphragmPivot);
organsGroup.add(organsLungPivot);
cardioGroup.add(cardioChestPivot);
nervousGroup.add(nervousChestPivot);
jointsGroup.add(jointsChestPivot, jointsShoulderPivot);


let breathingReady = false;
let bodyHeight = 1;
const chestPivotPos = new THREE.Vector3();
const abdomenPivotPos = new THREE.Vector3();
const diaphragmPivotPos = new THREE.Vector3();

// FİZİKSEL YÜRÜME / KOŞMA EKLEM PİVOTLARI (4 sistemle senkronize)
function createLimbRig(parentGroup) {
  const rig = {
    leftHip: new THREE.Group(),
    leftKnee: new THREE.Group(),
    rightHip: new THREE.Group(),
    rightKnee: new THREE.Group(),
    leftShoulder: new THREE.Group(),
    leftElbow: new THREE.Group(),
    rightShoulder: new THREE.Group(),
    rightElbow: new THREE.Group(),
    attached: false
  };
  rig.leftHip.add(rig.leftKnee);
  rig.rightHip.add(rig.rightKnee);
  rig.leftShoulder.add(rig.leftElbow);
  rig.rightShoulder.add(rig.rightElbow);
  parentGroup.add(rig.leftHip, rig.rightHip, rig.leftShoulder, rig.rightShoulder);
  return rig;
}

const limbRigs = {
  skeleton: createLimbRig(skeletonGroup),
  muscle: createLimbRig(muscleGroup),
  cardio: createLimbRig(cardioGroup),
  nervous: createLimbRig(nervousGroup),
  joints: createLimbRig(jointsGroup)
};

let bodyCenter = new THREE.Vector3();
let bodyMinY = 0;
let baseRootPos = new THREE.Vector3();
let isLocomotionEnabled = false;

function setupRigPositions(rig) {
  const h = bodyHeight;
  const hipY = bodyMinY + h * 0.51;
  const kneeY = bodyMinY + h * 0.27;
  const shoulderY = bodyMinY + h * 0.81;
  const elbowY = bodyMinY + h * 0.63;
  const hipX = h * 0.055;
  const shoulderX = h * 0.11;

  rig.leftHip.position.set(bodyCenter.x + hipX, hipY, bodyCenter.z);
  rig.leftKnee.position.set(0, kneeY - hipY, 0);

  rig.rightHip.position.set(bodyCenter.x - hipX, hipY, bodyCenter.z);
  rig.rightKnee.position.set(0, kneeY - hipY, 0);

  rig.leftShoulder.position.set(bodyCenter.x + shoulderX, shoulderY, bodyCenter.z);
  rig.leftElbow.position.set(0, elbowY - shoulderY, 0);

  rig.rightShoulder.position.set(bodyCenter.x - shoulderX, shoulderY, bodyCenter.z);
  rig.rightElbow.position.set(0, elbowY - shoulderY, 0);
}

function attachLimbsForLayer(layerKey, meshes) {
  if (!skeletonLoaded) return;
  const rig = limbRigs[layerKey];
  if (!rig || rig.attached || meshes.length === 0) return;

  anatomyRoot.updateMatrixWorld(true);
  setupRigPositions(rig);
  anatomyRoot.updateMatrixWorld(true);

  const h = bodyHeight;
  meshes.forEach((mesh) => {
        if (
      mesh.parent === skeletonChestPivot ||
      mesh.parent === muscleChestPivot ||
      mesh.parent === muscleAbdomenPivot ||
      mesh.parent === muscleDiaphragmPivot ||
      mesh.parent === jointsChestPivot ||
      mesh.parent === jointsShoulderPivot
    ) return;


    const b = new THREE.Box3().setFromObject(mesh);
    const worldCenter = b.getCenter(new THREE.Vector3());
    const localCenter = anatomyRoot.worldToLocal(worldCenter);

    const dx = localCenter.x - bodyCenter.x;
    const relY = (localCenter.y - bodyMinY) / h;

    if (Math.abs(dx) > h * 0.115 && relY > 0.35 && relY < 0.84) {
      if (dx > 0) {
        (relY >= 0.63 ? rig.leftShoulder : rig.leftElbow).attach(mesh);
      } else {
        (relY >= 0.63 ? rig.rightShoulder : rig.rightElbow).attach(mesh);
      }
    } else if (relY < 0.48 && Math.abs(dx) <= h * 0.115) {
      if (dx >= 0) {
        (relY >= 0.27 ? rig.leftHip : rig.leftKnee).attach(mesh);
      } else {
        (relY >= 0.27 ? rig.rightHip : rig.rightKnee).attach(mesh);
      }
    }
  });

  rig.attached = true;
}

function resetLimbRigs() {
  Object.values(limbRigs).forEach((rig) => {
    rig.leftHip.rotation.set(0, 0, 0);
    rig.leftKnee.rotation.set(0, 0, 0);
    rig.rightHip.rotation.set(0, 0, 0);
    rig.rightKnee.rotation.set(0, 0, 0);
    rig.leftShoulder.rotation.set(0, 0, 0);
    rig.leftElbow.rotation.set(0, 0, 0);
    rig.rightShoulder.rotation.set(0, 0, 0);
    rig.rightElbow.rotation.set(0, 0, 0);
  });
  if (skeletonLoaded) {
    anatomyRoot.position.copy(baseRootPos);
    anatomyRoot.rotation.set(0, 0, 0);
  }
}

let skeletonLoaded = false;
let musclesLoaded = false;
let organsLoaded = false;
let cardioLoaded = false;
let nervousLoaded = false;
let jointsLoaded = false;


function attachBreathingParts() {
  if (!skeletonLoaded) return;

  anatomyRoot.updateMatrixWorld(true);

  if (!skeletonChestPivot.userData.attached) {
    skeletonChestPivot.position.copy(chestPivotPos);
    skeletonShoulderPivot.position.copy(chestPivotPos);
    skeletonGroup.updateMatrixWorld(true);

    skeletonMeshes.forEach((mesh) => {
      const n = mesh.name.toLowerCase();
      if (n.includes('rib') || n.includes('sternum') || n.includes('xiphoid')) {
        skeletonChestPivot.attach(mesh);
      } else if (n.includes('clavicle')) {
        skeletonShoulderPivot.attach(mesh);
      }
    });
    skeletonChestPivot.userData.attached = true;
  }

  if (musclesLoaded && !muscleChestPivot.userData.attached) {
    muscleChestPivot.position.copy(chestPivotPos);
    muscleShoulderPivot.position.copy(chestPivotPos);
    muscleAbdomenPivot.position.copy(abdomenPivotPos);
    muscleDiaphragmPivot.position.copy(diaphragmPivotPos);
    muscleGroup.updateMatrixWorld(true);

    muscleMeshes.forEach((mesh) => {
      const n = mesh.name.toLowerCase();
      if (n.includes('diaphragm')) {
        muscleDiaphragmPivot.attach(mesh);
      } else if (
        n.includes('pectoralis') ||
        n.includes('intercostal') ||
        n.includes('serratus_anterior') ||
        n.includes('transversus_thoracis') ||
        n.includes('subclavius')
      ) {
        muscleChestPivot.attach(mesh);
      } else if (
        n.includes('rectus_abdominis') ||
        n.includes('abdominal_oblique') ||
        n.includes('transversus_abdominis') ||
        n.includes('linea_alba')
      ) {
        muscleAbdomenPivot.attach(mesh);
      } else if (n.includes('descending_part_of_trapezius')) {
        muscleShoulderPivot.attach(mesh);
      }
    });
    muscleChestPivot.userData.attached = true;
  }

  if (organsLoaded && !organsLungPivot.userData.attached) {
    organsLungPivot.position.copy(chestPivotPos);
    organsGroup.updateMatrixWorld(true);

    organsMeshes.forEach((mesh) => {
      const n = mesh.name.toLowerCase();
      if (n.includes('lung') || n.includes('pulmo') || n.includes('lobe_of_')) {
        organsLungPivot.attach(mesh);
      }
    });
    organsLungPivot.userData.attached = true;
  }

    if (cardioLoaded && !cardioChestPivot.userData.attached) {
    cardioChestPivot.position.copy(chestPivotPos);
    cardioGroup.updateMatrixWorld(true);

    cardioMeshes.forEach((mesh) => {
      if (mesh.parent === atriaPivot || mesh.parent === ventriclePivot) return;
      const b = new THREE.Box3().setFromObject(mesh);
      const localMin = anatomyRoot.worldToLocal(b.min.clone());
      const localMax = anatomyRoot.worldToLocal(b.max.clone());

      const minRelY = (localMin.y - bodyMinY) / bodyHeight;
      const maxRelY = (localMax.y - bodyMinY) / bodyHeight;
      const maxDx = Math.max(
        Math.abs(localMin.x - bodyCenter.x),
        Math.abs(localMax.x - bodyCenter.x)
      );

      // Sadece TAMAMI göğüs kafesi içinde kalan damarlar
      if (minRelY > 0.62 && maxRelY < 0.81 && maxDx < bodyHeight * 0.115) {
        cardioChestPivot.attach(mesh);
      }
    });
    cardioChestPivot.userData.attached = true;
  }

  if (nervousLoaded && !nervousChestPivot.userData.attached) {
    nervousChestPivot.position.copy(chestPivotPos);
    nervousGroup.updateMatrixWorld(true);

    nervousMeshes.forEach((mesh) => {
      const b = new THREE.Box3().setFromObject(mesh);
      const localMin = anatomyRoot.worldToLocal(b.min.clone());
      const localMax = anatomyRoot.worldToLocal(b.max.clone());

      const minRelY = (localMin.y - bodyMinY) / bodyHeight;
      const maxRelY = (localMax.y - bodyMinY) / bodyHeight;
      const maxDx = Math.max(
        Math.abs(localMin.x - bodyCenter.x),
        Math.abs(localMax.x - bodyCenter.x)
      );

      // Sadece TAMAMI göğüs kafesi içinde kalan sinirler
      if (minRelY > 0.62 && maxRelY < 0.81 && maxDx < bodyHeight * 0.115) {
        nervousChestPivot.attach(mesh);
      }
    });
    nervousChestPivot.userData.attached = true;
  }

  if (jointsLoaded && !jointsChestPivot.userData.attached) {
    jointsChestPivot.position.copy(chestPivotPos);
    jointsShoulderPivot.position.copy(chestPivotPos);
    jointsGroup.updateMatrixWorld(true);

    jointsMeshes.forEach((mesh) => {
      const n = mesh.name.toLowerCase();
      if (
        n.includes('sternocostal') ||
        n.includes('costovertebral') ||
        n.includes('costotransverse') ||
        n.includes('costochondral') ||
        n.includes('interchondral') ||
        n.includes('manubriosternal') ||
        n.includes('xiphisternal') ||
        n.includes('costal') ||
        n.includes('rib') ||
        n.includes('sternum')
      ) {
        jointsChestPivot.attach(mesh);
      } else if (
        n.includes('sternoclavicular') ||
        n.includes('costoclavicular') ||
        n.includes('interclavicular') ||
        n.includes('acromioclavicular') ||
        n.includes('coracoclavicular')
      ) {
        jointsShoulderPivot.attach(mesh);
      }
    });
    jointsChestPivot.userData.attached = true;
  }

  breathingReady = true;
}

function resetBreathingPivots() {
  if (!breathingReady) return;
  skeletonChestPivot.scale.set(1, 1, 1);
  skeletonChestPivot.position.copy(chestPivotPos);
  skeletonChestPivot.rotation.set(0, 0, 0);
  skeletonShoulderPivot.position.copy(chestPivotPos);

  muscleChestPivot.scale.set(1, 1, 1);
  muscleChestPivot.position.copy(chestPivotPos);
  muscleChestPivot.rotation.set(0, 0, 0);
  muscleShoulderPivot.position.copy(chestPivotPos);

  muscleAbdomenPivot.scale.set(1, 1, 1);
  muscleAbdomenPivot.position.copy(abdomenPivotPos);

  muscleDiaphragmPivot.scale.set(1, 1, 1);
  muscleDiaphragmPivot.position.copy(diaphragmPivotPos);

  organsLungPivot.scale.set(1, 1, 1);
  organsLungPivot.position.copy(chestPivotPos);

  cardioChestPivot.scale.set(1, 1, 1);
  cardioChestPivot.position.copy(chestPivotPos);
  cardioChestPivot.rotation.set(0, 0, 0);

  nervousChestPivot.scale.set(1, 1, 1);
  nervousChestPivot.position.copy(chestPivotPos);
  nervousChestPivot.rotation.set(0, 0, 0);

  jointsChestPivot.scale.set(1, 1, 1);
  jointsChestPivot.position.copy(chestPivotPos);
  jointsChestPivot.rotation.set(0, 0, 0);
  jointsShoulderPivot.position.copy(chestPivotPos);

}

// 4. Z-ANATOMY İSKELET YÜKLEME
loader.load(
  '/skeleton.glb',
  (gltf) => {
    const model = gltf.scene;

    const box = new THREE.Box3().setFromObject(model);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const scale = 3.5 / Math.max(size.x, size.y, size.z);

    anatomyRoot.scale.setScalar(scale);
    anatomyRoot.position.copy(center).multiplyScalar(-scale);

    bodyHeight = size.y;
    bodyCenter.copy(center);
    bodyMinY = box.min.y;
    baseRootPos.copy(anatomyRoot.position);

    chestPivotPos.set(center.x, box.min.y + size.y * 0.72, center.z - size.z * 0.12);
    abdomenPivotPos.set(center.x, box.min.y + size.y * 0.58, center.z - size.z * 0.12);
    diaphragmPivotPos.set(center.x, box.min.y + size.y * 0.65, center.z);

    model.traverse((child) => {
      if (child.isMesh) {
        child.material = child.material.clone();
        if (child.material.emissive) {
          child.material.emissive.setHex(0x000000);
        }

        const isCartilage = child.name.toLowerCase().includes('cartilage');
        if (isCartilage) {
          child.material.color.setHex(0xb8d8e8);
          child.material.transparent = true;
          child.material.opacity = 0.62;
        } else {
          child.material.color.setHex(0xe8e2d5);
        }

        child.userData.layer = 'skeleton';
        child.userData.origOpacity = child.material.opacity;
        child.userData.origTransparent = child.material.transparent;
        clickableParts.push(child);
        skeletonMeshes.push(child);
      }
    });

    skeletonGroup.add(model);
    skeletonLoaded = true;
    attachBreathingParts();
    attachLimbsForLayer('skeleton', skeletonMeshes);
    attachLimbsForLayer('muscle', muscleMeshes);
    attachLimbsForLayer('cardio', cardioMeshes);
    attachLimbsForLayer('nervous', nervousMeshes);
    attachLimbsForLayer('joints', jointsMeshes);

  },
  undefined,
  (err) => console.error("İskelet yükleme hatası:", err)
);

// 5. Z-ANATOMY KAS SİSTEMİ YÜKLEME (Lifli Doku + Gerçekçi PBR Materyal)
function createMuscleFiberMaps() {
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 256;
  bumpCanvas.height = 256;
  const bCtx = bumpCanvas.getContext('2d');

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, 256, 256);

  // Kas fasiküllerini (lif demetlerini) taklit eden sık paralel çizgiler
  for (let i = 0; i < 650; i++) {
    const x = Math.random() * 256;
    const isDark = Math.random() > 0.45;
    const shade = isDark ? Math.floor(Math.random() * 45 + 45) : Math.floor(Math.random() * 55 + 165);
    bCtx.strokeStyle = `rgba(${shade}, ${shade}, ${shade}, 0.32)`;
    bCtx.lineWidth = Math.random() * 1.4 + 0.4;
    bCtx.beginPath();
    bCtx.moveTo(x, 0);
    bCtx.bezierCurveTo(
      x + (Math.random() - 0.5) * 10, 85,
      x + (Math.random() - 0.5) * 10, 170,
      x + (Math.random() - 0.5) * 4, 256
    );
    bCtx.stroke();
  }

  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.RepeatWrapping;
  bumpTex.repeat.set(5, 5);
  return bumpTex;
}

const muscleFiberBumpMap = createMuscleFiberMaps();

loader.load(
  '/muscles.glb',
  (gltf) => {
    const model = gltf.scene;

    model.traverse((child) => {
      if (child.isMesh) {
        const lowerName = child.name.toLowerCase();

        const isCoveringLayer =
          lowerName.includes('fascia') ||
          lowerName.includes('bursa') ||
          lowerName.includes('septum') ||
          lowerName.includes('sheath');

        if (isCoveringLayer) {
          child.visible = false;
          child.userData.isCovering = true;
          return;
        }

        const isTendon =
          lowerName.includes('tendon') ||
          lowerName.includes('aponeurosis') ||
          lowerName.includes('retinaculum') ||
          lowerName.includes('ligament') ||
          lowerName.includes('linea_alba') ||
          lowerName.includes('tract');

        if (isTendon) {
          // Tendon & Aponevroz: Sedefli, lifli gümüş-fildişi
          child.material = new THREE.MeshPhysicalMaterial({
            color: 0xe6e1d8,
            roughness: 0.38,
            metalness: 0.03,
            clearcoat: 0.35,
            clearcoatRoughness: 0.28,
            bumpMap: muscleFiberBumpMap,
            bumpScale: 0.0025,
            sheen: 0.55,
            sheenRoughness: 0.45,
            sheenColor: new THREE.Color(0xf8fafc),
            side: THREE.DoubleSide
          });
        } else {
          // Her kas grubuna hafif doğal ton farkı (komşu kaslar birbirinden net ayrılır)
          let hash = 0;
          for (let i = 0; i < child.name.length; i++) {
            hash = child.name.charCodeAt(i) + ((hash << 5) - hash);
          }
          const shade = (Math.abs(hash) % 10) / 10;
          const muscleColor = new THREE.Color().setHSL(
            0.992,                 // Hafif koyu anatomik kırmızı-bordo tonu
            0.54 + shade * 0.12,   // Doğal doygunluk farkı
            0.27 + shade * 0.08    // Derinlikli ışık-gölge kontrastı
          );

          child.material = new THREE.MeshPhysicalMaterial({
            color: muscleColor,
            roughness: 0.42,
            metalness: 0.02,
            clearcoat: 0.42,
            clearcoatRoughness: 0.28,
            bumpMap: muscleFiberBumpMap,
            bumpScale: 0.0045,
            sheen: 0.48,
            sheenRoughness: 0.5,
            sheenColor: new THREE.Color(0xff9e9e),
            ior: 1.4,
            side: THREE.DoubleSide
          });
        }

        if (child.material.emissive) {
          child.material.emissive.setHex(0x000000);
        }

        child.userData.layer = 'muscle';
        clickableParts.push(child);
        muscleMeshes.push(child);
      }
    });

    muscleGroup.add(model);
    musclesLoaded = true;
    attachBreathingParts();
    attachLimbsForLayer('muscle', muscleMeshes);
  },
  undefined,
  (err) => console.error("Kas sistemi yükleme hatası:", err)
);


// 6. Z-ANATOMY DOLAŞIM SİSTEMİ YÜKLEME
lazyLoader.load(
  '/cardiovascular.glb',
  (gltf) => {
    const model = gltf.scene;
    const atriaParts = [];
    const ventricleParts = [];

    model.traverse((child) => {
      if (child.isMesh) {
        const lowerName = child.name.toLowerCase();

        if (lowerName.includes('pericardium')) {
          child.material = new THREE.MeshPhysicalMaterial({
            color: 0xf1f5f9,
            transparent: true,
            opacity: 0.14,
            roughness: 0.2,
            depthWrite: false
          });
          child.userData.layer = 'cardio';
          cardioMeshes.push(child);
          clickableParts.push(child);
          return;
        }

        const isAtrium = lowerName.includes('atrium') || lowerName.includes('auricle') || lowerName.includes('interatrial');
        const isVentricle = lowerName.includes('ventricle') || lowerName.includes('interventricular') || lowerName.includes('papillary') || lowerName.includes('myocardium') || lowerName.includes('heart');
        const isValve = lowerName.includes('valve') || lowerName.includes('leaflet') || lowerName.includes('chordae');
        const isCoronary = lowerName.includes('coronary') || lowerName.includes('cardiac_vein') || lowerName.includes('interventricular_artery') || lowerName.includes('circumflex_artery_of_heart');

        const isVein =
          lowerName.includes('vein') || lowerName.includes('vena') || lowerName.includes('venous') ||
          lowerName.includes('sinus') || lowerName.includes('azygos') || lowerName.includes('jugular') ||
          lowerName.includes('saphenous') || lowerName.includes('cephalic') || lowerName.includes('basilic') ||
          lowerName.includes('portal');

        const isArtery =
          lowerName.includes('artery') || lowerName.includes('arterial') || lowerName.includes('aorta') ||
          lowerName.includes('aortic') || lowerName.includes('carotid') || lowerName.includes('pulmonary_trunk');

        if (isValve) {
          child.material = new THREE.MeshPhysicalMaterial({
            color: 0xe7dfd5,
            roughness: 0.35,
            clearcoat: 0.4,
            clearcoatRoughness: 0.3
          });
          ventricleParts.push(child);
        } else if (isAtrium) {
          child.material = new THREE.MeshPhysicalMaterial({
            color: 0x7a1c2e,
            roughness: 0.32,
            metalness: 0.04,
            clearcoat: 0.65,
            clearcoatRoughness: 0.22
          });
          atriaParts.push(child);
        } else if (isVentricle && !isCoronary) {
          child.material = new THREE.MeshPhysicalMaterial({
            color: 0x9e1b24,
            roughness: 0.34,
            metalness: 0.05,
            clearcoat: 0.6,
            clearcoatRoughness: 0.25
          });
          ventricleParts.push(child);
        } else if (isCoronary) {
          child.material = new THREE.MeshPhysicalMaterial({
            color: isVein && !isArtery ? 0x2b5597 : 0xb91c1c,
            roughness: 0.35,
            clearcoat: 0.35
          });
          ventricleParts.push(child);
        } else if (isVein && !isArtery) {
          child.material = new THREE.MeshPhysicalMaterial({
            color: 0x2b5597,
            roughness: 0.52,
            metalness: 0.02,
            clearcoat: 0.15,
            clearcoatRoughness: 0.45,
            side: THREE.DoubleSide
          });
        } else {
          child.material = new THREE.MeshPhysicalMaterial({
            color: 0x8f1d24,
            roughness: 0.50,
            metalness: 0.02,
            clearcoat: 0.15,
            clearcoatRoughness: 0.45,
            side: THREE.DoubleSide
          });
        }

        if (child.material.emissive) {
          child.material.emissive.setHex(0x000000);
        }

        child.userData.layer = 'cardio';
        clickableParts.push(child);
        cardioMeshes.push(child);
      }
    });

    cardioGroup.add(model);

    const allHeartParts = [...atriaParts, ...ventricleParts];
    if (allHeartParts.length > 0) {
      anatomyRoot.updateMatrixWorld(true);
      const heartBox = new THREE.Box3();
      allHeartParts.forEach((p) => heartBox.expandByObject(p));
      const worldCenter = heartBox.getCenter(new THREE.Vector3());
      const localCenter = cardioGroup.worldToLocal(worldCenter.clone());

      heartPivot.position.copy(localCenter);
      heartPivot.updateMatrixWorld(true);

      atriaParts.forEach((p) => atriaPivot.attach(p));
      ventricleParts.forEach((p) => ventriclePivot.attach(p));
      heartReady = true;
      attachLimbsForLayer('cardio', cardioMeshes);
      cardioLoaded = true;
      attachBreathingParts();
    }
  },
  undefined,
  (err) => console.error("Dolaşım sistemi yükleme hatası:", err)
);

// 7. Z-ANATOMY SİNİR SİSTEMİ YÜKLEME
let nervousMinY = 0;
let nervousMaxY = 1;
let nervousAnimReady = false;

lazyLoader.load(
  '/nervous.glb',
  (gltf) => {
    const model = gltf.scene;

    model.traverse((child) => {
      if (child.isMesh) {
        const lowerName = child.name.toLowerCase();

        const isMeninges =
          lowerName.includes('dura_mater') ||
          lowerName.includes('arachnoid') ||
          lowerName.includes('pia_mater') ||
          lowerName.includes('meninges') ||
          lowerName.includes('tentorium') ||
          lowerName.includes('falx') ||
          lowerName.includes('spinal_dura');

        if (isMeninges) {
          child.visible = false;
          child.userData.isCovering = true;
          return;
        }

        if (lowerName.includes('sclera')) {
          child.material = new THREE.MeshPhysicalMaterial({ color: 0xf1f5f9, roughness: 0.2, clearcoat: 0.8 });
          child.userData.nerveRole = 'sensory';
        } else if (lowerName.includes('iris')) {
          child.material = new THREE.MeshPhysicalMaterial({ color: 0x3b6e8c, roughness: 0.3, clearcoat: 0.6 });
          child.userData.nerveRole = 'sensory';
        } else if (
          lowerName.includes('cornea') || lowerName.includes('lens') ||
          lowerName.includes('vitreous') || lowerName.includes('chamber_of_eyeball') ||
          lowerName.includes('segment_of_eyeball')
        ) {
          child.material = new THREE.MeshPhysicalMaterial({
            color: 0xe0f2fe, transparent: true, opacity: 0.32,
            roughness: 0.06, clearcoat: 1.0, depthWrite: false
          });
          child.userData.nerveRole = 'sensory';
        } else if (lowerName.includes('retina')) {
          child.material = new THREE.MeshPhysicalMaterial({ color: 0xc2593f, roughness: 0.4 });
          child.userData.nerveRole = 'sensory';
        } else if (lowerName.includes('lacrimal') || lowerName.includes('nasolacrimal')) {
          child.material = new THREE.MeshPhysicalMaterial({ color: 0xd88c8c, roughness: 0.45 });
          child.userData.nerveRole = 'sensory';
        } else if (
          lowerName.includes('cochlea') || lowerName.includes('vestibule') ||
          lowerName.includes('tympanic') || lowerName.includes('auditory_tube')
        ) {
          child.material = new THREE.MeshPhysicalMaterial({ color: 0xe2dcd0, roughness: 0.35, clearcoat: 0.2 });
          child.userData.nerveRole = 'sensory';
        } else if (
          (lowerName.includes('cerebell') || lowerName.includes('vermis') ||
           lowerName.includes('flocculus') || lowerName.includes('culmen') ||
           lowerName.includes('declive') || lowerName.includes('lobule')) &&
          !lowerName.includes('parietal')
        ) {
          child.material = new THREE.MeshPhysicalMaterial({
            color: 0xc99689, roughness: 0.42, clearcoat: 0.25, clearcoatRoughness: 0.35
          });
          child.userData.nerveRole = 'brain';
        } else if (
          lowerName.includes('medulla') || lowerName.includes('pons') ||
          lowerName.includes('midbrain') || lowerName.includes('spinal_cord') ||
          lowerName.includes('cauda_equina') || lowerName.includes('tract') ||
          lowerName.includes('fasciculus') || lowerName.includes('peduncle')
        ) {
          child.material = new THREE.MeshPhysicalMaterial({
            color: 0xe8dfc8, roughness: 0.44, clearcoat: 0.18
          });
          child.userData.nerveRole = 'nerve';
        } else if (
          lowerName.includes('brain') || lowerName.includes('cerebr') ||
          lowerName.includes('cortex') || lowerName.includes('lobe') ||
          lowerName.includes('gyrus') || lowerName.includes('gyri') ||
          lowerName.includes('sulcus') || lowerName.includes('sulci') ||
          lowerName.includes('fis-') || lowerName.includes('thalamus') ||
          lowerName.includes('hippocamp') || lowerName.includes('amygdal') ||
          lowerName.includes('corpus_callosum') || lowerName.includes('ventricle') ||
          lowerName.includes('fornix') || lowerName.includes('insula') ||
          lowerName.includes('caudate') || lowerName.includes('putamen') ||
          lowerName.includes('globus') || lowerName.includes('cuneus') ||
          lowerName.includes('pole') || lowerName.includes('commissure') ||
          lowerName.includes('telencephalon') || lowerName.includes('parietal')
        ) {
          child.material = new THREE.MeshPhysicalMaterial({
            color: 0xdcb4a6, roughness: 0.44, metalness: 0.02,
            clearcoat: 0.22, clearcoatRoughness: 0.35
          });
          child.userData.nerveRole = 'brain';
        } else {
          child.material = new THREE.MeshPhysicalMaterial({
            color: 0xd4b254, roughness: 0.48, metalness: 0.02,
            clearcoat: 0.12, clearcoatRoughness: 0.45, side: THREE.DoubleSide
          });
          child.userData.nerveRole = 'nerve';
        }

        if (child.material.emissive) {
          child.material.emissive.setHex(0x000000);
        }

        child.userData.layer = 'nervous';
        clickableParts.push(child);
        nervousMeshes.push(child);
      }
    });

    nervousGroup.add(model);

    model.updateMatrixWorld(true);
    const fullBox = new THREE.Box3().setFromObject(model);
    nervousMinY = fullBox.min.y;
    nervousMaxY = fullBox.max.y;

    nervousMeshes.forEach((mesh) => {
      const b = new THREE.Box3().setFromObject(mesh);
      mesh.userData.nerveY = b.getCenter(new THREE.Vector3()).y;
    });
    nervousAnimReady = true;
    attachLimbsForLayer('nervous', nervousMeshes);
    nervousLoaded = true;
    attachBreathingParts();
  },
  undefined,
  (err) => console.error("Sinir sistemi yükleme hatası:", err)
);

// 7.5. Z-ANATOMY İÇ ORGANLAR YÜKLEME (Prosedürel Organik Doku + Islak Materyal)
function createOrganicBumpMap() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);

  // Organik hücresel / damarsı mikro pürüz
  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = Math.random() * 5 + 1;
    const shade = Math.floor(Math.random() * 70 + 95);
    ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, 0.18)`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

const organBumpMap = createOrganicBumpMap();

lazyLoader.load(
  '/organs.glb',
  (gltf) => {
    const model = gltf.scene;

    model.traverse((child) => {
      if (child.isMesh) {
        const lowerName = child.name.toLowerCase();

        if (lowerName.includes('pleura') || lowerName.includes('peritoneum') || lowerName.includes('omentum')) {
          child.visible = false;
          child.userData.isCovering = true;
          return;
        }

        // Varsayılan ıslak organ dokusu
        let colorHex = 0xc26e68;
        let roughness = 0.36;
        let clearcoat = 0.65;
        let clearcoatRoughness = 0.2;
        let bumpScale = 0.0025;
        let sheenColor = 0xffb4a2;

        if (lowerName.includes('lung') || lowerName.includes('pulmo')) {
          // Akciğer: Süngerimsi, daha mat ve hafif dokulu
          colorHex = 0xc98286;
          roughness = 0.64;
          clearcoat = 0.14;
          clearcoatRoughness = 0.5;
          bumpScale = 0.0045;
          sheenColor = 0xffcfd2;
        } else if (lowerName.includes('liver') || lowerName.includes('hepar')) {
          // Karaciğer: Koyu bordo-kahve, çok parlak ıslak kapsül
          colorHex = 0x5c1a1b;
          roughness = 0.22;
          clearcoat = 0.88;
          clearcoatRoughness = 0.12;
          bumpScale = 0.0015;
          sheenColor = 0xa83232;
        } else if (lowerName.includes('gallbladder') || lowerName.includes('bile')) {
          // Safra kesesi: Parlak koyu zeytin yeşili
          colorHex = 0x3e6b2c;
          roughness = 0.24;
          clearcoat = 0.8;
          clearcoatRoughness = 0.15;
          sheenColor = 0x80b918;
        } else if (lowerName.includes('spleen') || lowerName.includes('splen')) {
          // Dalak: Koyu mor-bordo, parlak
          colorHex = 0x541b2e;
          roughness = 0.26;
          clearcoat = 0.78;
          sheenColor = 0x9d4edd;
        } else if (lowerName.includes('stomach') || lowerName.includes('gaster') || lowerName.includes('esophagus') || lowerName.includes('oesophagus')) {
          // Mide ve yemek borusu: Canlı pembe-mercan, ıslak
          colorHex = 0xb85d56;
          roughness = 0.3;
          clearcoat = 0.72;
          clearcoatRoughness = 0.18;
          bumpScale = 0.003;
        } else if (lowerName.includes('kidney') || lowerName.includes('ren')) {
          // Böbrek: Koyu kızıl-kahve, parlak kapsül
          colorHex = 0x6b2622;
          roughness = 0.25;
          clearcoat = 0.8;
          clearcoatRoughness = 0.15;
        } else if (lowerName.includes('pancreas')) {
          // Pankreas: Lobüllü sarımsı-krem, daha mat
          colorHex = 0xd4a96a;
          roughness = 0.52;
          clearcoat = 0.28;
          bumpScale = 0.004;
          sheenColor = 0xffe5b4;
        } else if (lowerName.includes('trachea') || lowerName.includes('bronch') || lowerName.includes('larynx') || lowerName.includes('epiglottis')) {
          // Soluk borusu & bronşlar: Kıkırdaksı fildişi-pembe
          colorHex = 0xd8cfc4;
          roughness = 0.46;
          clearcoat = 0.22;
          bumpScale = 0.002;
          sheenColor = 0xf8f9fa;
        } else if (lowerName.includes('colon') || lowerName.includes('caecum') || lowerName.includes('rectum') || lowerName.includes('appendix')) {
          // Kalın bağırsak: Hafif koyu et pembesi, ıslak
          colorHex = 0xb87466;
          roughness = 0.32;
          clearcoat = 0.68;
          bumpScale = 0.003;
        } else if (lowerName.includes('jejunum') || lowerName.includes('ileum') || lowerName.includes('duodenum') || lowerName.includes('intestin')) {
          // İnce bağırsak: Daha açık sıcak pembe, ıslak
          colorHex = 0xce8a7a;
          roughness = 0.30;
          clearcoat = 0.72;
          bumpScale = 0.0028;
        } else if (lowerName.includes('thyroid') || lowerName.includes('gland')) {
          // Bezler (tiroid, tükürük vb.): Damarsı kırmızımsı pembe
          colorHex = 0xa8484b;
          roughness = 0.38;
          clearcoat = 0.5;
        }

        // Her parçaya çok hafif doğal ton farkı ver (yapay tekdüzelik kırılır)
        const baseColor = new THREE.Color(colorHex);
        let hash = 0;
        for (let i = 0; i < child.name.length; i++) {
          hash = child.name.charCodeAt(i) + ((hash << 5) - hash);
        }
        const offset = ((Math.abs(hash) % 10) - 5) * 0.008;
        baseColor.offsetHSL(0, offset, offset);

        child.material = new THREE.MeshPhysicalMaterial({
          color: baseColor,
          roughness,
          metalness: 0.02,
          clearcoat,
          clearcoatRoughness,
          bumpMap: organBumpMap,
          bumpScale,
          sheen: 0.45,
          sheenRoughness: 0.55,
          sheenColor: new THREE.Color(sheenColor),
          ior: 1.42,
          side: THREE.DoubleSide
        });

        if (child.material.emissive) {
          child.material.emissive.setHex(0x000000);
        }

        child.userData.layer = 'organs';
        clickableParts.push(child);
        organsMeshes.push(child);
      }
    });

    organsGroup.add(model);
    organsLoaded = true;
    attachBreathingParts();
  },
  undefined,
  (err) => console.error("İç organlar yükleme hatası:", err)
);
// 7.6. Z-ANATOMY EKLEMLER VE BAĞLAR YÜKLEME (Lifli Doku + Anatomik PBR Materyal)
function createFibrousBumpMap() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);

  // Kolajen liflerini taklit eden ince paralel çizgiler
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * 256;
    const shade = Math.floor(Math.random() * 75 + 95);
    ctx.strokeStyle = `rgba(${shade}, ${shade}, ${shade}, 0.28)`;
    ctx.lineWidth = Math.random() * 1.6 + 0.4;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(
      x + (Math.random() - 0.5) * 14, 85,
      x + (Math.random() - 0.5) * 14, 170,
      x + (Math.random() - 0.5) * 6, 256
    );
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

const fibrousBumpMap = createFibrousBumpMap();

lazyLoader.load(
  '/joints.glb',
  (gltf) => {
    const model = gltf.scene;

    model.traverse((child) => {
      if (child.isMesh) {
        const lowerName = child.name.toLowerCase();

        const isCartilageOrDisc =
          lowerName.includes('disc') ||
          lowerName.includes('disk') ||
          lowerName.includes('meniscus') ||
          lowerName.includes('cartilage') ||
          lowerName.includes('labrum') ||
          lowerName.includes('symphysis');

        const isCapsule = lowerName.includes('capsule');
        const isMembrane = lowerName.includes('membrane') || lowerName.includes('retinaculum');
        const isFlavum = lowerName.includes('flavum');

        // Her parçaya çok hafif doğal ton farkı (üst üste binen bağlar ayrışsın)
        let hash = 0;
        for (let i = 0; i < child.name.length; i++) {
          hash = child.name.charCodeAt(i) + ((hash << 5) - hash);
        }
        const offset = ((Math.abs(hash) % 10) - 5) * 0.007;

        if (isCartilageOrDisc) {
          // Kıkırdak / Omurga Diski / Menisküs: Parlak, yarı saydam inci-buz mavisi
          const col = new THREE.Color(0x9bd3eb).offsetHSL(0, offset, offset);
          child.material = new THREE.MeshPhysicalMaterial({
            color: col,
            roughness: 0.22,
            metalness: 0.02,
            clearcoat: 0.78,
            clearcoatRoughness: 0.16,
            sheen: 0.4,
            sheenColor: new THREE.Color(0xe0f2fe),
            transparent: true,
            opacity: 0.86,
            ior: 1.44,
            side: THREE.DoubleSide
          });
        } else if (isCapsule) {
          // Eklem Kapsülü: İnce, yarı saydam zar (içindeki bağlar görünür)
          child.material = new THREE.MeshPhysicalMaterial({
            color: 0xd8e0e8,
            roughness: 0.36,
            clearcoat: 0.35,
            bumpMap: fibrousBumpMap,
            bumpScale: 0.0018,
            transparent: true,
            opacity: 0.42,
            depthWrite: false,
            side: THREE.DoubleSide
          });
        } else if (isMembrane) {
          // Kemikler Arası Zarlar: İnce lifli gümüş-bej zar
          const col = new THREE.Color(0xd5cfc2).offsetHSL(0, offset, offset);
          child.material = new THREE.MeshPhysicalMaterial({
            color: col,
            roughness: 0.46,
            clearcoat: 0.2,
            bumpMap: fibrousBumpMap,
            bumpScale: 0.003,
            transparent: true,
            opacity: 0.68,
            side: THREE.DoubleSide
          });
        } else if (isFlavum) {
          // Sarı Bağ (Ligamentum flavum): Elastin zengini sıcak sarımsı-krem
          const col = new THREE.Color(0xdfd08a).offsetHSL(0, offset, offset);
          child.material = new THREE.MeshPhysicalMaterial({
            color: col,
            roughness: 0.38,
            clearcoat: 0.28,
            bumpMap: fibrousBumpMap,
            bumpScale: 0.0035,
            sheen: 0.35,
            sheenColor: new THREE.Color(0xfef3c7),
            side: THREE.DoubleSide
          });
        } else {
          // Ana Bağlar (Ligamentler): Sedefli, lifli kolajen dokusu
          const col = new THREE.Color(0xdce2e8).offsetHSL(0, offset, offset);
          child.material = new THREE.MeshPhysicalMaterial({
            color: col,
            roughness: 0.36,
            metalness: 0.04,
            clearcoat: 0.32,
            clearcoatRoughness: 0.28,
            bumpMap: fibrousBumpMap,
            bumpScale: 0.0035,
            sheen: 0.55,
            sheenRoughness: 0.45,
            sheenColor: new THREE.Color(0xf8fafc),
            side: THREE.DoubleSide
          });
        }

        if (child.material.emissive) {
          child.material.emissive.setHex(0x000000);
        }

        child.userData.layer = 'joints';
        clickableParts.push(child);
        jointsMeshes.push(child);
      }
    });

    jointsGroup.add(model);
    jointsLoaded = true;
    attachBreathingParts();
    attachLimbsForLayer('joints', jointsMeshes);
  },
  undefined,
  (err) => console.error('Eklemler yükleme hatası:', err)
);



// 8. OTOMATİK KAMERA ODAKLANMA VE SIFIRLAMA
let isFocusing = false;
const targetCamPos = new THREE.Vector3();
const targetLookAt = new THREE.Vector3();

controls.addEventListener('start', () => {
  isFocusing = false;
});

function focusOnMesh(mesh) {
  const box = new THREE.Box3().setFromObject(mesh);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z);

  const distance = Math.max(maxDim * 2.8, 0.45);
  const direction = new THREE.Vector3()
    .subVectors(camera.position, controls.target)
    .normalize();

  targetLookAt.copy(center);
  targetCamPos.copy(center).addScaledVector(direction, distance);
  isFocusing = true;
}

function resetCamera() {
  targetCamPos.copy(defaultCamPos);
  targetLookAt.copy(defaultTarget);
  isFocusing = true;
}

// 9. SEÇİM VE BİLGİ KARTI GÜNCELLEME
let selectedPart = null;

function getInfoForMesh(mesh) {
  if (mesh.userData.layer === 'skeleton') return getSkeletonInfo(mesh.name);
  if (mesh.userData.layer === 'muscle') return getMuscleInfo(mesh.name);
  if (mesh.userData.layer === 'cardio') return getCardioInfo(mesh.name);
  if (mesh.userData.layer === 'nervous') return getNervousInfo(mesh.name);
  if (mesh.userData.layer === 'organs') return getOrganInfo(mesh.name);
  if (mesh.userData.layer === 'joints') return getJointInfo(mesh.name);

  return null;
}

function highlightAndShowInfo(mesh, customInfo = null) {
  if (selectedPart && selectedPart.material.emissive) {
    selectedPart.material.emissive.setHex(0x000000);
  }

  selectedPart = mesh;
  if (selectedPart && selectedPart.material.emissive) {
    selectedPart.material.emissive.setHex(0x0284c7);
  }

  const info = customInfo || getInfoForMesh(mesh);
  const colBox = document.getElementById('part-colloquial');

  if (info) {
    document.getElementById('part-title').innerText = info.title;
    if (isInspectMode && selectedPart !== inspectCandidate) exitInspectMode();
setInspectCandidate(selectedPart);

    document.getElementById('part-latin').innerText = info.latin;
    document.getElementById('part-desc').innerText = info.desc;
    if (info.colloquial) {
      colBox.style.display = 'block';
      colBox.innerHTML = `<strong>Halk Dilinde:</strong> ${info.colloquial}`;
    } else {
      colBox.style.display = 'none';
    }
  } else {
    const partName = mesh.name || "İsimsiz Parça";
    document.getElementById('part-title').innerText = partName.replace(/_/g, ' ');
    if (isInspectMode && selectedPart !== inspectCandidate) exitInspectMode();
setInspectCandidate(selectedPart);

    document.getElementById('part-latin').innerText =
      mesh.userData.layer === 'nervous' ? "Sinir Sistemi (Z-Anatomy)" : "Z-Anatomy Parçası";
    colBox.style.display = 'none';
    document.getElementById('part-desc').innerText = `Model ID: "${partName}". Türkçe açıklaması birazdan eklenecek.`;
  }
}

// 10. TIKLAMA (RAYCASTING)
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
let pointerDownPos = { x: 0, y: 0 };

window.addEventListener('pointerdown', (e) => {
  pointerDownPos = { x: e.clientX, y: e.clientY };
});

window.addEventListener('pointerup', (event) => {
  if (event.button !== 0) return;
  if (event.target !== renderer.domElement) return;
  if (Math.hypot(event.clientX - pointerDownPos.x, event.clientY - pointerDownPos.y) > 5) return;

  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);

  const visibleParts = clickableParts.filter((p) => {
    const layer = p.userData.layer;
    const groupVisible =
      layer === 'skeleton' ? skeletonGroup.visible :
      layer === 'muscle' ? muscleGroup.visible :
      layer === 'cardio' ? cardioGroup.visible :
      layer === 'organs' ? organsGroup.visible :
      layer === 'joints' ? jointsGroup.visible :

      nervousGroup.visible;
    return p.visible && groupVisible;
  });

    const rawIntersects = raycaster.intersectObjects(visibleParts);
  const intersects = isClipEnabled
    ? rawIntersects.filter((hit) => clipPlane.distanceToPoint(hit.point) >= 0)
    : rawIntersects;


    if (intersects.length > 0) {
    const clickedMesh = intersects[0].object;
    highlightAndShowInfo(clickedMesh);
    focusOnMesh(clickedMesh);
  } else if (selectedPart) {
    if (selectedPart.material && selectedPart.material.emissive) {
      selectedPart.material.emissive.setHex(0x000000);
    }
    selectedPart = null;

    if (!isInspectMode) {
      setInspectCandidate(null);
      document.getElementById('part-title').innerText = 'Bir Parçaya Tıkla';
      document.getElementById('part-latin').innerText = 'Etkileşimli 3D Atlas';
      document.getElementById('part-colloquial').style.display = 'none';
      document.getElementById('part-desc').innerText =
        'Üstteki arama çubuğundan yapı arayabilir veya modele tıklayabilirsin.';
      resetCamera();
    }
  }

});

// 11. ARAMA ÇUBUĞU
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

searchInput.addEventListener('input', (e) => {
  const query = e.target.value.toLocaleLowerCase('tr').trim();
  searchResults.innerHTML = '';

  if (!query) {
    searchResults.style.display = 'none';
    return;
  }

  const seenTitles = new Set();
  const matches = [];

  for (const mesh of clickableParts) {
    const info = getInfoForMesh(mesh);
    if (!info || seenTitles.has(info.title)) continue;

    const text = `${info.title} ${info.latin} ${info.colloquial || ''}`.toLocaleLowerCase('tr');
    if (text.includes(query)) {
      seenTitles.add(info.title);
      matches.push({ mesh, info });
      if (matches.length >= 8) break;
    }
  }

  if (matches.length === 0) {
    searchResults.style.display = 'none';
    return;
  }

  matches.forEach(({ mesh, info }) => {
    const div = document.createElement('div');
    div.className = 'search-item';
    div.innerHTML = `<div style="font-size:13px; font-weight:bold; color:#38bdf8;">${info.title}</div>
                     <div style="font-size:11px; color:#94a3b8; font-style:italic;">${info.latin}${info.colloquial ? ' • ' + info.colloquial : ''}</div>`;
    div.addEventListener('click', () => {
      mesh.visible = true;
      if (mesh.userData.layer === 'nervous') {
        nervousGroup.visible = true;
        if (btnNervous) btnNervous.classList.add('active');
      } else if (mesh.userData.layer === 'cardio') {
        cardioGroup.visible = true;
        if (btnCardio) btnCardio.classList.add('active');
      } else if (mesh.userData.layer === 'muscle') {
        muscleGroup.visible = true;
        if (btnMuscle) btnMuscle.classList.add('active');
      } else if (mesh.userData.layer === 'organs') {
        organsGroup.visible = true;
        if (btnOrgans) btnOrgans.classList.add('active');
      } else if (mesh.userData.layer === 'joints') {
        jointsGroup.visible = true;
        if (btnJoints) btnJoints.classList.add('active');

      } else {
        skeletonGroup.visible = true;
        btnSkeleton.classList.add('active');
      }
      highlightAndShowInfo(mesh, info);
      focusOnMesh(mesh);
      searchInput.value = info.title;
      searchResults.style.display = 'none';
    });
    searchResults.appendChild(div);
  });

  searchResults.style.display = 'block';
});

// 12. KONTROL PANELİ BUTONLARI VE KISAYOLLAR
const btnSkeleton = document.getElementById('layer-skeleton');
btnSkeleton.addEventListener('click', () => {
  skeletonGroup.visible = !skeletonGroup.visible;
  btnSkeleton.classList.toggle('active', skeletonGroup.visible);
});
const btnJoints = document.getElementById('layer-joints');
if (btnJoints) {
  btnJoints.addEventListener('click', () => {
    jointsGroup.visible = !jointsGroup.visible;
    btnJoints.classList.toggle('active', jointsGroup.visible);
  });
}

const btnMuscle = document.getElementById('layer-muscle');
if (btnMuscle) {
  btnMuscle.addEventListener('click', () => {
    muscleGroup.visible = !muscleGroup.visible;
    btnMuscle.classList.toggle('active', muscleGroup.visible);
  });
}

const btnCardio = document.getElementById('layer-cardio') || document.getElementById('layer-organ');
if (btnCardio) {
  
  btnCardio.addEventListener('click', () => {
    cardioGroup.visible = !cardioGroup.visible;
    btnCardio.classList.toggle('active', cardioGroup.visible);
  });
}

const btnNervous = document.getElementById('layer-nervous');
if (btnNervous) {
  
  btnNervous.addEventListener('click', () => {
    nervousGroup.visible = !nervousGroup.visible;
    btnNervous.classList.toggle('active', nervousGroup.visible);
  });
}

const btnOrgans = document.getElementById('btn-organs');
if (btnOrgans) {
 
  btnOrgans.addEventListener('click', () => {
    organsGroup.visible = !organsGroup.visible;
    btnOrgans.classList.toggle('active', organsGroup.visible);
  });
}

const btnLocomotion = document.getElementById('btn-locomotion');
if (btnLocomotion) {
  btnLocomotion.addEventListener('click', () => {
    isLocomotionEnabled = !isLocomotionEnabled;
    btnLocomotion.innerText = isLocomotionEnabled
      ? "🏃 Fiziksel Hareket: Açık"
      : "🧍 Fiziksel Hareket: Kapalı";
    btnLocomotion.classList.toggle('active', isLocomotionEnabled);
    if (!isLocomotionEnabled) resetLimbRigs();
  });
}

let isAnimating = true;
const btnAnim = document.getElementById('btn-anim');
btnAnim.addEventListener('click', () => {
  isAnimating = !isAnimating;
  btnAnim.innerText = isAnimating ? "💓 Animasyonlar: Açık" : "⏸️ Animasyonlar: Kapalı";
  btnAnim.classList.toggle('active', isAnimating);

  if (!isAnimating) {
    if (heartReady) {
      atriaPivot.scale.set(1, 1, 1);
      ventriclePivot.scale.set(1, 1, 1);
      ventriclePivot.rotation.set(0, 0, 0);
    }
    resetBreathingPivots();
    resetLimbRigs();
    clearMuscleActivityGlow();
    nervousMeshes.forEach((m) => {
      if (m !== selectedPart && m.material.emissive) {
        m.material.emissive.setHex(0x000000);
      }
    });
  }
});

let isXray = false;
const xrayBtn = document.getElementById('btn-xray');
xrayBtn.addEventListener('click', () => {
  isXray = !isXray;
  xrayBtn.innerText = isXray ? "İskelet X-Ray: Açık" : "İskelet X-Ray: Kapalı";
  xrayBtn.classList.toggle('active', isXray);

  skeletonMeshes.forEach((part) => {
    if (isXray) {
      part.material.transparent = true;
      part.material.opacity = 0.2;
      part.material.depthWrite = false;
    } else {
      part.material.transparent = part.userData.origTransparent;
      part.material.opacity = part.userData.origOpacity;
      part.material.depthWrite = true;
    }
    part.material.needsUpdate = true;
  });
});

let isMuscleXray = false;
const muscleXrayBtn = document.getElementById('btn-muscle-xray');
if (muscleXrayBtn) {
  muscleXrayBtn.addEventListener('click', () => {
    isMuscleXray = !isMuscleXray;
    muscleXrayBtn.innerText = isMuscleXray ? "Kas X-Ray: Açık" : "Kas X-Ray: Kapalı";
    muscleXrayBtn.classList.toggle('active', isMuscleXray);

    muscleMeshes.forEach((part) => {
      if (isMuscleXray) {
        part.material.transparent = true;
        part.material.opacity = 0.25;
        part.material.depthWrite = false;
      } else {
        part.material.transparent = false;
        part.material.opacity = 1;
        part.material.depthWrite = true;
      }
      part.material.needsUpdate = true;
    });
  });
}

let isBrainXray = false;

function isBrainCortexMesh(name = '') {
  const n = name.toLowerCase();

  const deepStructures = [
    'thalamus', 'hippocampus', 'amygdala', 'callosum', 'fornix',
    'caudate', 'putamen', 'pallidus', 'striatum', 'ventricle',
    'pituitary', 'hypophysis', 'pineal', 'brainstem', 'pons',
    'medulla', 'midbrain', 'mesencephalon', 'cerebellum', 'vermis',
    'optic', 'olfactory', 'nerve', 'tract', 'peduncle', 'chiasm'
  ];
  if (deepStructures.some((k) => n.includes(k))) return false;

  const cortexKeywords = [
    'cortex', 'cerebr', 'gyrus', 'sulcus', 'lobe', 'lobus',
    'frontal', 'parietal', 'temporal', 'occipital', 'insula',
    'hemisphere', 'telencephalon', 'operculum', 'pole', 'cuneus', 'precuneus'
  ];
  return cortexKeywords.some((k) => n.includes(k));
}

const btnBrainXray = document.getElementById('btn-brain-xray');
if (btnBrainXray) {
  btnBrainXray.addEventListener('click', () => {
    isBrainXray = !isBrainXray;
    btnBrainXray.innerText = isBrainXray
      ? "🧠 Beyin X-Ray: Açık"
      : "🧠 Beyin X-Ray: Kapalı";
    btnBrainXray.classList.toggle('active', isBrainXray);

    nervousMeshes.forEach((mesh) => {
      if (!mesh.material) return;
      if (isBrainCortexMesh(mesh.name)) {
        mesh.material.transparent = isBrainXray;
        mesh.material.opacity = isBrainXray ? 0.16 : 1.0;
        mesh.material.depthWrite = !isBrainXray;
        mesh.material.needsUpdate = true;
      }
    });
  });
}
let isOrgansXray = false;

function isInnerOrganStructure(name = '') {
  const n = name.toLowerCase();
  const innerKeywords = [
    'trachea', 'bronch', 'bile', 'gallbladder',
    'pancreatic duct', 'pancreatic_duct',
    'renal pelvis', 'renal_pelvis', 'ureter'
  ];
  return innerKeywords.some((k) => n.includes(k));
}

const btnOrgansXray = document.getElementById('btn-organs-xray');
if (btnOrgansXray) {
  btnOrgansXray.addEventListener('click', () => {
    isOrgansXray = !isOrgansXray;
    btnOrgansXray.innerText = isOrgansXray
      ? " Organ X-Ray: Açık"
      : " Organ X-Ray: Kapalı";
    btnOrgansXray.classList.toggle('active', isOrgansXray);

    organsMeshes.forEach((mesh) => {
      if (!mesh.material) return;
      if (!isInnerOrganStructure(mesh.name)) {
        mesh.material.transparent = isOrgansXray;
        mesh.material.opacity = isOrgansXray ? 0.18 : 1.0;
        mesh.material.depthWrite = !isOrgansXray;
        mesh.material.needsUpdate = true;
      }
    });
  });
}

document.getElementById('btn-hide').addEventListener('click', () => {
  if (selectedPart) {
    selectedPart.visible = false;
    selectedPart.material.emissive.setHex(0x000000);
    selectedPart = null;
    if (isInspectMode) exitInspectMode();
setInspectCandidate(null);

  }
});

document.getElementById('btn-show-all').addEventListener('click', () => {
  clickableParts.forEach((part) => (part.visible = true));
  skeletonGroup.visible = true;
  btnSkeleton.classList.add('active');
  muscleGroup.visible = true;
  if (btnMuscle) btnMuscle.classList.add('active');
  cardioGroup.visible = true;
  if (btnCardio) btnCardio.classList.add('active');
  nervousGroup.visible = true;
  if (btnNervous) btnNervous.classList.add('active');
  organsGroup.visible = true;
  if (btnOrgans) btnOrgans.classList.add('active');
  jointsGroup.visible = true;
  if (btnJoints) btnJoints.classList.add('active');

});

const btnResetCam = document.getElementById('btn-reset-cam');
if (btnResetCam) {
  btnResetCam.addEventListener('click', resetCamera);
}

window.addEventListener('keydown', (e) => {
  if (document.activeElement === searchInput) return;
  if (e.key === 'r' || e.key === 'R') {
    resetCamera();
  }
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// 13. FİZYOLOJİK ANİMASYON MOTORU (Dinlenme / Yürüme / Koşma)
const activityModes = {
  rest: {
    bpm: 69, resp: 14,
    heartFreq: 1.15, heartPower: 1.0,
    breathFreq: 1.45, breathDepth: 1.0,
    nerveSpeed: 0.42, nervePower: 0.85,
    muscleGlow: 0
  },
  walk: {
    bpm: 105, resp: 22,
    heartFreq: 1.75, heartPower: 1.25,
    breathFreq: 2.30, breathDepth: 1.35,
    nerveSpeed: 0.72, nervePower: 1.0,
    muscleGlow: 0.28
  },
  run: {
    bpm: 165, resp: 36,
    heartFreq: 2.75, heartPower: 1.55,
    breathFreq: 3.80, breathDepth: 1.75,
    nerveSpeed: 1.25, nervePower: 1.25,
    muscleGlow: 0.58
  }
};

let currentMode = 'rest';
const physioStats = document.getElementById('physio-stats');
const modeButtons = {
  rest: document.getElementById('mode-rest'),
  walk: document.getElementById('mode-walk'),
  run: document.getElementById('mode-run')
};

function clearMuscleActivityGlow() {
  muscleMeshes.forEach((m) => {
    if (m !== selectedPart && m.material.emissive) {
      m.material.emissive.setHex(0x000000);
    }
  });
}

function setActivityMode(mode) {
  currentMode = mode;
  Object.entries(modeButtons).forEach(([key, btn]) => {
    if (btn) btn.classList.toggle('active', key === mode);
  });
  if (physioStats) {
    const cfg = activityModes[mode];
    physioStats.innerText = `❤️ ${cfg.bpm} BPM • 🫁 ${cfg.resp}/dk`;
  }
  if (mode === 'rest') {
    clearMuscleActivityGlow();
    resetLimbRigs();
  }
}

Object.entries(modeButtons).forEach(([key, btn]) => {
  if (btn) btn.addEventListener('click', () => setActivityMode(key));
});

let lastFrameTime = performance.now();
let heartPhase = 0;
let breathPhase = 0;
let nervePhase = 0;
let gaitPhase = 0;

function isActiveLocomotorMuscle(name, mode) {
  const n = name.toLowerCase();
  const legMuscles =
    n.includes('quadriceps') || n.includes('rectus_femoris') || n.includes('vastus') ||
    n.includes('biceps_femoris') || n.includes('semitendinosus') || n.includes('semimembranosus') ||
    n.includes('gastrocnemius') || n.includes('soleus') || n.includes('tibialis_anterior') ||
    n.includes('gluteus');

  if (mode === 'run') {
    return legMuscles || n.includes('rectus_abdominis') || n.includes('deltoid') || n.includes('iliopsoas');
  }
  return legMuscles;
}

function updateAnimations() {
  const now = performance.now();
  const dt = Math.min((now - lastFrameTime) * 0.001, 0.05);
  lastFrameTime = now;

  if (!isAnimating) return;

  const cfg = activityModes[currentMode];
  heartPhase = (heartPhase + dt * cfg.heartFreq) % 1;
  breathPhase += dt * cfg.breathFreq;
  nervePhase = (nervePhase + dt * cfg.nerveSpeed) % 1;
  gaitPhase += dt * (currentMode === 'run' ? 7.5 : 5.0);

  // 1. Kalp Atışı
  if (heartReady) {
    let atriaSqueeze = 0;
    if (heartPhase < 0.16) {
      atriaSqueeze = Math.sin((heartPhase / 0.16) * Math.PI) * cfg.heartPower;
    }
    atriaPivot.scale.set(
      1 - atriaSqueeze * 0.045,
      1 - atriaSqueeze * 0.03,
      1 - atriaSqueeze * 0.045
    );

    let ventSqueeze = 0;
    if (heartPhase > 0.14 && heartPhase < 0.42) {
      const t = (heartPhase - 0.14) / 0.28;
      ventSqueeze = Math.sin(t * Math.PI) * cfg.heartPower;
    }
    ventriclePivot.scale.set(
      1 - ventSqueeze * 0.055,
      1 + ventSqueeze * 0.015,
      1 - ventSqueeze * 0.055
    );
    ventriclePivot.rotation.y = ventSqueeze * 0.045;
  }

  // 2. Nefes Alıp Verme (İskelet + Kas + Diyafram + Akciğerler + Damar/Sinir)
  if (breathingReady) {
    const rawWave = (Math.sin(breathPhase - Math.PI / 2) + 1) * 0.5;
    const breath = Math.pow(rawWave, 1.35) * cfg.breathDepth;

    const chestScaleX = 1 + breath * 0.034;
    const chestScaleY = 1 + breath * 0.012;
    const chestScaleZ = 1 + breath * 0.048;
    const chestLift = breath * (bodyHeight * 0.004);
    const chestTilt = -breath * 0.042;

    skeletonChestPivot.scale.set(chestScaleX, chestScaleY, chestScaleZ);
    skeletonChestPivot.position.y = chestPivotPos.y + chestLift;
    skeletonChestPivot.rotation.x = chestTilt;

    muscleChestPivot.scale.set(chestScaleX, chestScaleY, chestScaleZ);
    muscleChestPivot.position.y = chestPivotPos.y + chestLift;
    muscleChestPivot.rotation.x = chestTilt;

    const shoulderLift = breath * (bodyHeight * 0.0045);
    skeletonShoulderPivot.position.y = chestPivotPos.y + shoulderLift;
    muscleShoulderPivot.position.y = chestPivotPos.y + shoulderLift;

    muscleAbdomenPivot.scale.set(1 + breath * 0.016, 1, 1 + breath * 0.038);

    muscleDiaphragmPivot.position.y = diaphragmPivotPos.y - breath * (bodyHeight * 0.013);
    muscleDiaphragmPivot.scale.set(1 + breath * 0.03, 1 - breath * 0.045, 1 + breath * 0.03);

    if (organsLungPivot.userData.attached) {
      organsLungPivot.scale.set(
        1 + breath * 0.048,
        1 + breath * 0.032,
        1 + breath * 0.058
      );
      organsLungPivot.position.y = chestPivotPos.y + chestLift * 0.6;
    }

    if (cardioChestPivot.userData.attached) {
      cardioChestPivot.scale.set(chestScaleX, chestScaleY, chestScaleZ);
      cardioChestPivot.position.y = chestPivotPos.y + chestLift;
      cardioChestPivot.rotation.x = chestTilt;
    }

    if (nervousChestPivot.userData.attached) {
      nervousChestPivot.scale.set(chestScaleX, chestScaleY, chestScaleZ);
      nervousChestPivot.position.y = chestPivotPos.y + chestLift;
      nervousChestPivot.rotation.x = chestTilt;
    }
    
    if (jointsChestPivot.userData.attached) {
      jointsChestPivot.scale.set(chestScaleX, chestScaleY, chestScaleZ);
      jointsChestPivot.position.y = chestPivotPos.y + chestLift;
      jointsChestPivot.rotation.x = chestTilt;
      jointsShoulderPivot.position.y = chestPivotPos.y + shoulderLift;
    }

  }

  // 3. Sinir Sistemi Elektriksel Sinyal Dalgası
  if (nervousAnimReady && nervousGroup.visible) {
    const heightSpan = nervousMaxY - nervousMinY || 1;
    const wavePos = 1 - nervePhase;

    nervousMeshes.forEach((mesh) => {
      if (mesh === selectedPart || !mesh.material.emissive) return;
      const role = mesh.userData.nerveRole;
      if (role === 'sensory') return;

      const normY = (mesh.userData.nerveY - nervousMinY) / heightSpan;

      if (role === 'brain') {
        const glow = (Math.sin(breathPhase * 2 + normY * 12) + 1) * 0.5 * 0.14 * cfg.nervePower;
        mesh.material.emissive.setRGB(glow * 0.4, glow * 0.75, glow);
      } else {
        const dist = Math.abs(normY - wavePos);
        if (dist < 0.14) {
          const intensity = Math.pow(1 - dist / 0.14, 2) * cfg.nervePower;
          mesh.material.emissive.setRGB(intensity * 0.25, intensity * 0.75, intensity);
        } else {
          mesh.material.emissive.setHex(0x000000);
        }
      }
    });
  }

  // 4. Yürüme & Koşma Sırasında Aktif Çalışan Kasların Isı Vurgusu
  if (cfg.muscleGlow > 0 && muscleGroup.visible) {
    const pulse = (Math.sin(gaitPhase) + 1) * 0.5;
    const glow = cfg.muscleGlow * (0.45 + pulse * 0.55);

    muscleMeshes.forEach((mesh) => {
      if (mesh === selectedPart || !mesh.material.emissive) return;
      if (isActiveLocomotorMuscle(mesh.name, currentMode)) {
        mesh.material.emissive.setRGB(glow * 0.9, glow * 0.22, 0.02);
      } else {
        mesh.material.emissive.setHex(0x000000);
      }
    });
  }

  // 5. Fiziksel Yürüme ve Koşma Hareketi
  if (isLocomotionEnabled && currentMode !== 'rest' && skeletonLoaded) {
    const isRun = currentMode === 'run';
    const swing = Math.sin(gaitPhase);

    const hipAmp = isRun ? 0.58 : 0.42;
    const armAmp = isRun ? 0.65 : 0.38;
    const kneeMax = isRun ? 1.05 : 0.65;
    const elbowBase = isRun ? -1.15 : -0.32;

    const leftKneeBend = Math.max(0, Math.cos(gaitPhase)) * kneeMax;
    const rightKneeBend = Math.max(0, -Math.cos(gaitPhase)) * kneeMax;

    Object.values(limbRigs).forEach((rig) => {
      if (!rig.attached) return;

      rig.leftHip.rotation.x = -swing * hipAmp;
      rig.rightHip.rotation.x = swing * hipAmp;

      rig.leftKnee.rotation.x = leftKneeBend;
      rig.rightKnee.rotation.x = rightKneeBend;

      rig.leftShoulder.rotation.x = swing * armAmp;
      rig.rightShoulder.rotation.x = -swing * armAmp;

      rig.leftElbow.rotation.x = elbowBase - Math.max(0, swing) * (isRun ? 0.25 : 0.12);
      rig.rightElbow.rotation.x = elbowBase - Math.max(0, -swing) * (isRun ? 0.25 : 0.12);
    });

    const bounce = Math.abs(Math.sin(gaitPhase)) * (isRun ? 0.08 : 0.025);
    anatomyRoot.position.y = baseRootPos.y + bounce;
    anatomyRoot.rotation.x = isRun ? 0.11 : 0.03;
  }
}
// 13.5. TEMA VE CANLI 3D PARILTI MOTORU
function createSparkleTexture(withCross = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.22, 'rgba(235, 248, 255, 0.9)');
  grad.addColorStop(0.55, 'rgba(147, 197, 253, 0.25)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  if (withCross) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(32, 6);
    ctx.lineTo(32, 58);
    ctx.moveTo(6, 32);
    ctx.lineTo(58, 32);
    ctx.stroke();
  }

  return new THREE.CanvasTexture(canvas);
}

function createSparkleLayer({ count, minR, maxR, size, withCross, palette }) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const color = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const r = minR + Math.random() * (maxR - minR);
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);

    color.setHex(palette[Math.floor(Math.random() * palette.length)]);
    const brightness = 0.55 + Math.random() * 0.45;
    colors[i * 3] = color.r * brightness;
    colors[i * 3 + 1] = color.g * brightness;
    colors[i * 3 + 2] = color.b * brightness;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size,
    map: createSparkleTexture(withCross),
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true
  });

  return new THREE.Points(geo, mat);
}

const sparkleGroup = new THREE.Group();
const sparklePalette = [0xffffff, 0xe0f2fe, 0xbae6fd, 0xfef3c7, 0xf8fafc];

const sparkleDust = createSparkleLayer({
  count: 3600, minR: 7, maxR: 26, size: 0.065, withCross: false, palette: sparklePalette
});
const sparkleGlintA = createSparkleLayer({
  count: 450, minR: 8, maxR: 24, size: 0.16, withCross: true, palette: sparklePalette
});
const sparkleGlintB = createSparkleLayer({
  count: 450, minR: 8, maxR: 24, size: 0.13, withCross: true, palette: sparklePalette
});


sparkleGroup.add(sparkleDust, sparkleGlintA, sparkleGlintB);
scene.add(sparkleGroup);

const themeButtons = {
  sparkle: document.getElementById('theme-sparkle'),
  navy: document.getElementById('theme-navy'),
  cyber: document.getElementById('theme-cyber'),
  clinic: document.getElementById('theme-clinic')
};

function applyTheme(themeKey) {
  document.body.classList.remove('theme-sparkle', 'theme-navy', 'theme-cyber', 'theme-clinic');
  document.body.classList.add(`theme-${themeKey}`);

  Object.entries(themeButtons).forEach(([key, btn]) => {
    if (btn) btn.classList.toggle('active', key === themeKey);
  });

  if (themeKey === 'sparkle') {
    sparkleGroup.visible = true;
    sparkleDust.material.color.setHex(0xffffff);
    sparkleGlintA.material.color.setHex(0xe0f2fe);
    sparkleGlintB.material.color.setHex(0xfef9c3);
    rimLight.color.setHex(0xbae6fd);
    rimLight.intensity = 1.25;
  } else if (themeKey === 'cyber') {
    sparkleGroup.visible = true;
    sparkleDust.material.color.setHex(0x818cf8);
    sparkleGlintA.material.color.setHex(0x22d3ee);
    sparkleGlintB.material.color.setHex(0xe879f9);
    rimLight.color.setHex(0xc084fc);
    rimLight.intensity = 1.45;
  } else if (themeKey === 'clinic') {
    sparkleGroup.visible = false;
    rimLight.color.setHex(0x64748b);
    rimLight.intensity = 0.7;
  } else {
    sparkleGroup.visible = false;
    rimLight.color.setHex(0x93c5fd);
    rimLight.intensity = 0.9;
  }

  localStorage.setItem('atlas-theme', themeKey);
}

Object.entries(themeButtons).forEach(([key, btn]) => {
  if (btn) btn.addEventListener('click', () => applyTheme(key));
});

applyTheme(localStorage.getItem('atlas-theme') || 'sparkle');

function updateThemeEffects() {
  if (!sparkleGroup.visible) return;
  const t = performance.now() * 0.001;
  sparkleGroup.rotation.y += 0.00035;
  sparkleGroup.rotation.x = Math.sin(t * 0.08) * 0.06;

  sparkleDust.material.opacity = 0.74 + Math.sin(t * 1.2) * 0.12;
  sparkleGlintA.material.opacity = 0.52 + Math.sin(t * 2.5) * 0.44;
  sparkleGlintB.material.opacity = 0.52 + Math.cos(t * 3.1 + 1.2) * 0.44;
}
// 13.6. 3D KESİT ALMA (MRI / CROSS-SECTION MOTORU)
const clipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
let clipAxis = 'off';
let clipFlipped = false;
let isClipEnabled = false;

const clipRanges = {
  y: { min: -1.8, max: 1.8, defaultVal: 65 },  // Göğüs kafesi hizasından başlar
  x: { min: -0.95, max: 0.95, defaultVal: 50 }, // Tam orta hat (sagital)
  z: { min: -0.45, max: 0.45, defaultVal: 50 }  // Gövde ortası (koronal)
};

// Kesit yerini gösteren şeffaf 3D lazer düzlemi
const clipHelper = new THREE.Group();
const clipPlaneGeo = new THREE.PlaneGeometry(1, 1);
const clipFillMat = new THREE.MeshBasicMaterial({
  color: 0x38bdf8,
  transparent: true,
  opacity: 0.08,
  side: THREE.DoubleSide,
  depthWrite: false
});
const clipBorderMat = new THREE.LineBasicMaterial({
  color: 0x38bdf8,
  transparent: true,
  opacity: 0.75
});
clipHelper.add(
  new THREE.Mesh(clipPlaneGeo, clipFillMat),
  new THREE.LineSegments(new THREE.EdgesGeometry(clipPlaneGeo), clipBorderMat)
);
clipHelper.visible = false;
scene.add(clipHelper);

const clipButtons = {
  off: document.getElementById('clip-off'),
  y: document.getElementById('clip-y'),
  x: document.getElementById('clip-x'),
  z: document.getElementById('clip-z')
};
const clipControls = document.getElementById('clip-controls');
const clipSlider = document.getElementById('clip-slider');
const clipValue = document.getElementById('clip-value');
const btnClipFlip = document.getElementById('btn-clip-flip');

function syncClippingMaterials() {
  anatomyRoot.traverse((child) => {
    if (!child.isMesh || !child.material) return;

    if (child.userData.origSide === undefined) {
      child.userData.origSide = child.material.side;
    }

    if (isClipEnabled) {
      child.material.clippingPlanes = [clipPlane];
      child.material.side = THREE.DoubleSide;
    } else {
      child.material.clippingPlanes = [];
      child.material.side = child.userData.origSide;
    }
    child.material.needsUpdate = true;
  });
}

function updateClipPlane() {
  if (!isClipEnabled || !clipSlider) return;

  const range = clipRanges[clipAxis];
  const pct = Number(clipSlider.value);
  const worldPos = range.min + (pct / 100) * (range.max - range.min);
  const sign = clipFlipped ? 1 : -1;

  if (clipAxis === 'y') {
    clipPlane.normal.set(0, sign, 0);
    clipHelper.rotation.set(-Math.PI / 2, 0, 0);
    clipHelper.position.set(0, worldPos, 0);
    clipHelper.scale.set(1.8, 1.0, 1);
  } else if (clipAxis === 'x') {
    clipPlane.normal.set(sign, 0, 0);
    clipHelper.rotation.set(0, Math.PI / 2, 0);
    clipHelper.position.set(worldPos, 0, 0);
    clipHelper.scale.set(1.0, 3.8, 1);
  } else if (clipAxis === 'z') {
    clipPlane.normal.set(0, 0, sign);
    clipHelper.rotation.set(0, 0, 0);
    clipHelper.position.set(0, 0, worldPos);
    clipHelper.scale.set(1.8, 3.8, 1);
  }

  clipPlane.constant = -sign * worldPos;

  if (clipValue) {
    clipValue.innerText = `%${Math.round(pct)}`;
  }
}

function setClipAxis(axis) {
  clipAxis = axis;
  isClipEnabled = axis !== 'off';

  Object.entries(clipButtons).forEach(([key, btn]) => {
    if (btn) btn.classList.toggle('active', key === axis);
  });

  if (clipControls) {
    clipControls.style.display = isClipEnabled ? 'block' : 'none';
  }

  clipHelper.visible = isClipEnabled;

  if (isClipEnabled && clipSlider) {
    clipSlider.value = clipRanges[axis].defaultVal;
    updateClipPlane();
  }

  syncClippingMaterials();
}

Object.entries(clipButtons).forEach(([key, btn]) => {
  if (btn) btn.addEventListener('click', () => setClipAxis(key));
});

if (clipSlider) {
  clipSlider.addEventListener('input', updateClipPlane);
}

if (btnClipFlip) {
  btnClipFlip.addEventListener('click', () => {
    clipFlipped = !clipFlipped;
    updateClipPlane();
  });
}
// 13.7. MOBİL ARAYÜZ VE KAMERA AYARLARI
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileBackdrop = document.getElementById('mobile-backdrop');
const controlPanelEl = document.getElementById('control-panel');
const infoCardEl = document.querySelector('.mobile-info-card');
const infoToggleBtn = document.getElementById('btn-info-toggle');

function setMobileMenu(open) {
  if (!controlPanelEl || !mobileMenuBtn || !mobileBackdrop) return;
  controlPanelEl.classList.toggle('mobile-open', open);
  mobileBackdrop.classList.toggle('open', open);
  mobileMenuBtn.innerText = open ? '✕' : '☰';
}

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = controlPanelEl?.classList.contains('mobile-open');
    setMobileMenu(!isOpen);
  });
}

if (mobileBackdrop) {
  mobileBackdrop.addEventListener('click', () => setMobileMenu(false));
}

if (infoToggleBtn && infoCardEl) {
  infoToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const collapsed = infoCardEl.classList.toggle('collapsed');
    infoToggleBtn.innerText = collapsed ? '▴' : '▾';
  });

  // Kart küçültülmüşken üstüne dokunulursa tekrar aç
  infoCardEl.addEventListener('click', () => {
    if (infoCardEl.classList.contains('collapsed')) {
      infoCardEl.classList.remove('collapsed');
      infoToggleBtn.innerText = '▾';
    }
  });
}

// Dikey telefon ekranında tüm vücudun rahat sığması için başlangıç kamerasını ayarla
function adjustCameraForViewport() {
  if (window.innerWidth <= 768) {
    defaultCamPos.set(0, 0.9, 5.5);
  } else {
    defaultCamPos.set(0, 1.2, 4.5);
  }
}

adjustCameraForViewport();
if (window.innerWidth <= 768) {
  camera.position.copy(defaultCamPos);
}
window.addEventListener('resize', adjustCameraForViewport);

// 13.8. ÖZEL İNCELEME (İZOLASYON VE YAKINLAŞTIRMA) MODU
const btnInspect = document.getElementById('btn-inspect');
let inspectCandidate = null;
let isInspectMode = false;
let savedVisibility = new Map();
let savedInspectCam = null;
let inspectAnimFrame = null;

function isTargetOrChild(obj, target) {
  let curr = obj;
  while (curr) {
    if (curr === target) return true;
    curr = curr.parent;
  }
  return false;
}

function cancelInspectCameraAnim() {
  if (inspectAnimFrame) {
    cancelAnimationFrame(inspectAnimFrame);
    inspectAnimFrame = null;
  }
}

// Kullanıcı kamerayı eliyle oynatırsa otomatik geçişi hemen bırak
if (typeof controls !== 'undefined' && controls) {
  controls.addEventListener('start', cancelInspectCameraAnim);
}

function animateCameraTo(destPos, destTarget, duration = 550) {
  cancelInspectCameraAnim();
  const startPos = camera.position.clone();
  const startTarget = controls.target.clone();
  const startTime = performance.now();

  function step(now) {
    const t = Math.min((now - startTime) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 3); // yumuşak yavaşlama (ease-out)
    camera.position.lerpVectors(startPos, destPos, ease);
    controls.target.lerpVectors(startTarget, destTarget, ease);
    controls.update();

    if (t < 1) {
      inspectAnimFrame = requestAnimationFrame(step);
    } else {
      inspectAnimFrame = null;
    }
  }
  inspectAnimFrame = requestAnimationFrame(step);
}

function setInspectCandidate(mesh) {
  inspectCandidate = mesh || null;
  if (!btnInspect) return;

  if (isInspectMode) {
    btnInspect.style.display = 'block';
    return;
  }

  btnInspect.style.display = inspectCandidate ? 'block' : 'none';
  btnInspect.classList.remove('active');
  btnInspect.innerText = '🔍 Özel İncele';
}

function enterInspectMode(target) {
  if (!target) return;

  // Önceki tüm görünürlük ve kamera ayarlarını yedekle
  savedVisibility.clear();
  anatomyRoot.traverse((obj) => {
    savedVisibility.set(obj, obj.visible);
    if (obj.isMesh) {
      obj.visible = isTargetOrChild(obj, target);
    }
  });

  // Hedefin ve üst gruplarının kesin görünür olduğundan emin ol
  let parent = target;
  while (parent) {
    parent.visible = true;
    parent = parent.parent;
  }

  savedInspectCam = {
    pos: camera.position.clone(),
    target: controls.target.clone(),
    minDistance: controls.minDistance,
    near: camera.near
  };

  // Parçanın tam boyutunu ve merkezini hesapla
  const box = new THREE.Box3().setFromObject(target);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z, 0.02);

  const vFov = THREE.MathUtils.degToRad(camera.fov);
  const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
  const minFov = Math.min(vFov, hFov);
  const fitDistance = ((maxDim / 2) / Math.tan(minFov / 2)) * 1.75;

  // Küçük damar/kemiklerde yakınlaşınca kesilme olmasın
  controls.minDistance = Math.max(maxDim * 0.65, 0.03);
  camera.near = Math.min(0.01, fitDistance * 0.05);
  camera.updateProjectionMatrix();

  // Mevcut bakış açısını koruyarak parçaya yumuşakça uç
  const viewDir = camera.position.clone().sub(center);
  if (viewDir.lengthSq() < 0.0001) viewDir.set(0, 0.15, 1);
  viewDir.normalize();
  const destPos = center.clone().addScaledVector(viewDir, fitDistance);

  isInspectMode = true;
  if (btnInspect) {
    btnInspect.style.display = 'block';
    btnInspect.classList.add('active');
    btnInspect.innerText = '✕ İncelemeden Çık (ESC)';
  }

  animateCameraTo(destPos, center, 600);
}

function exitInspectMode() {
  if (!isInspectMode) return;
  isInspectMode = false;

  savedVisibility.forEach((wasVisible, obj) => {
    obj.visible = wasVisible;
  });
  savedVisibility.clear();

  if (savedInspectCam) {
    controls.minDistance = savedInspectCam.minDistance;
    camera.near = savedInspectCam.near;
    camera.updateProjectionMatrix();
    animateCameraTo(savedInspectCam.pos, savedInspectCam.target, 550);
    savedInspectCam = null;
  }

  if (btnInspect) {
    btnInspect.classList.remove('active');
    btnInspect.innerText = '🔍 Özel İncele';
    btnInspect.style.display = inspectCandidate ? 'block' : 'none';
  }
}

if (btnInspect) {
  btnInspect.addEventListener('click', (e) => {
    e.stopPropagation(); // Mobilde kartı yanlışlıkla küçültmesin
    if (isInspectMode) {
      exitInspectMode();
    } else if (inspectCandidate) {
      enterInspectMode(inspectCandidate);
    }
  });
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && isInspectMode) {
    exitInspectMode();
  }
});

// "Tümünü Göster" veya "Görünümü Sıfırla" basılırsa özel incelemeden çık
['btn-show-all', 'btn-reset-cam'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', () => {
    if (isInspectMode) exitInspectMode();
  });
});
// 13.9. GERÇEK ZAMANLI 3D KAN AKIŞI SİMÜLASYONU (PARTİKÜL + ŞEFFAF DAMAR + ÖZEL İNCELE FİLTRESİ)
const btnBloodFlow = document.getElementById('btn-blood-flow');
let isBloodFlowActive = false;
let bloodSystemReady = false;

let bloodPoints = null;
let bloodPositions = null;
let bloodColors = null;
let bloodParticles = [];
const savedVesselMats = new Map();

let smoothBps = 68 / 60;
let smoothSpeed = 0.24;
let bloodBeatPhase = 0;
let lastBloodTick = performance.now();
let lastBloodInspectTarget = null;

function isFiniteVec3(v) {
  return v && Number.isFinite(v.x) && Number.isFinite(v.y) && Number.isFinite(v.z);
}

function isMeshInInspectTarget(mesh, target) {
  if (!mesh || !target) return false;
  let curr = mesh;
  while (curr) {
    if (curr === target) return true;
    curr = curr.parent;
  }
  curr = target;
  while (curr) {
    if (curr === mesh) return true;
    curr = curr.parent;
  }
  return false;
}

function createBloodGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  grad.addColorStop(0.35, 'rgba(255, 255, 255, 0.95)');
  grad.addColorStop(0.7, 'rgba(255, 255, 255, 0.35)');
  grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

function classifyCardioMesh(mesh) {
  const n = (mesh.name || '').toLowerCase();
  if (/heart|cor\b|ventric|atrium|auricl|myocard|pericard|valve|leaflet|chordae|papillary|kalp/.test(n)) {
    return 'heart';
  }
  if (/vein|vena|venous|jugular|saphen|cephalic|basilic|azygos|sinus|toplardamar/.test(n)) {
    return 'vein';
  }
  if (/arter|aort|carotid|subclav|brachi|radial|ulnar|iliac|femor|tibial|coronary|atardamar/.test(n)) {
    return 'artery';
  }
  const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
  if (mat && mat.color) {
    return mat.color.b > mat.color.r + 0.04 ? 'vein' : 'artery';
  }
  return 'artery';
}

function buildVesselPaths(points, heartLocal, maxStep) {
  if (points.length < 6) return [];

  let minD = Infinity;
  let maxD = -Infinity;
  const withDist = [];
  for (const p of points) {
    if (!isFiniteVec3(p)) continue;
    const d = p.distanceTo(heartLocal);
    if (!Number.isFinite(d)) continue;
    if (d < minD) minD = d;
    if (d > maxD) maxD = d;
    withDist.push({ p, d });
  }

  const span = maxD - minD;
  if (!Number.isFinite(span) || span < 0.006) return [];

  const binCount = Math.min(22, Math.max(4, Math.floor(span / 0.025)));
  const sums = Array.from({ length: binCount }, () => new THREE.Vector3());
  const counts = new Array(binCount).fill(0);

  for (const item of withDist) {
    const idx = Math.min(binCount - 1, Math.max(0, Math.floor(((item.d - minD) / span) * binCount)));
    sums[idx].add(item.p);
    counts[idx]++;
  }

  const centers = [];
  for (let i = 0; i < binCount; i++) {
    if (counts[i] > 0) {
      const c = sums[i].divideScalar(counts[i]);
      if (isFiniteVec3(c)) centers.push(c);
    }
  }
  if (centers.length < 2) return [];

  const paths = [];
  let current = [centers[0]];
  for (let i = 1; i < centers.length; i++) {
    if (centers[i].distanceTo(centers[i - 1]) <= maxStep) {
      current.push(centers[i]);
    } else {
      if (current.length >= 2) paths.push(current);
      current = [centers[i]];
    }
  }
  if (current.length >= 2) paths.push(current);
  return paths;
}

function applyBloodVisualState(active) {
  savedVesselMats.forEach((orig, mat) => {
    if (active) {
      mat.transparent = true;
      mat.opacity = orig.isHeart ? 0.42 : 0.28;
      mat.depthWrite = false;
    } else {
      mat.transparent = orig.transparent;
      mat.opacity = orig.opacity;
      mat.depthWrite = orig.depthWrite;
    }
    mat.needsUpdate = true;
  });

  if (bloodPoints) {
    bloodPoints.visible = active;
  }
}

function initBloodFlowSystem() {
  if (bloodSystemReady || typeof cardioGroup === 'undefined' || !cardioGroup || cardioGroup.children.length === 0) {
    return;
  }

  if (typeof anatomyRoot !== 'undefined' && anatomyRoot) {
    anatomyRoot.updateMatrixWorld(true);
  }
  cardioGroup.updateMatrixWorld(true);

  const cardioBox = new THREE.Box3().setFromObject(cardioGroup);
  if (cardioBox.isEmpty() || !isFiniteVec3(cardioBox.min) || !isFiniteVec3(cardioBox.max)) {
    return;
  }

  const cardioSize = cardioBox.getSize(new THREE.Vector3());
  const cardioCenter = cardioBox.getCenter(new THREE.Vector3());
  if (!isFiniteVec3(cardioSize) || cardioSize.y < 0.05) return;

  const cardioInv = cardioGroup.matrixWorld.clone().invert();
  const bodyScale = Math.max(cardioSize.y, 0.5);

  const heartBoxWorld = new THREE.Box3();
  let foundHeart = false;
  const cardioMeshes = [];

  cardioGroup.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry || !obj.geometry.attributes?.position) return;
    if (obj.geometry.attributes.position.count < 3) return;

    const role = classifyCardioMesh(obj);
    cardioMeshes.push({ mesh: obj, role });

    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    mats.forEach((mat) => {
      if (mat && !savedVesselMats.has(mat)) {
        savedVesselMats.set(mat, {
          transparent: mat.transparent,
          opacity: mat.opacity,
          depthWrite: mat.depthWrite,
          isHeart: role === 'heart'
        });
      }
    });

    if (role === 'heart') {
      heartBoxWorld.expandByObject(obj);
      foundHeart = true;
    }
  });

  if (cardioMeshes.length === 0) return;

  const heartWorld = (foundHeart && !heartBoxWorld.isEmpty() && isFiniteVec3(heartBoxWorld.min))
    ? heartBoxWorld.getCenter(new THREE.Vector3())
    : new THREE.Vector3(
        cardioCenter.x + cardioSize.x * 0.04,
        cardioBox.min.y + cardioSize.y * 0.72,
        cardioCenter.z
      );

  const heartLocal = heartWorld.clone().applyMatrix4(cardioInv);
  if (!isFiniteVec3(heartLocal)) return;

  const heartRadius = (foundHeart && !heartBoxWorld.isEmpty())
    ? Math.max(heartBoxWorld.getSize(new THREE.Vector3()).length() * 0.24, bodyScale * 0.03)
    : bodyScale * 0.04;

  const arteryPaths = [];
  const veinPaths = [];
  const heartAnchors = [];
  const maxStep = bodyScale * 0.14;
  const meshToCardio = new THREE.Matrix4();

  for (const { mesh, role } of cardioMeshes) {
    meshToCardio.multiplyMatrices(cardioInv, mesh.matrixWorld);
    const posAttr = mesh.geometry.attributes.position;
    const totalVerts = posAttr.count;
    const stride = Math.max(1, Math.floor(totalVerts / 180));
    const sampled = [];

    for (let i = 0; i < totalVerts; i += stride) {
      const v = new THREE.Vector3().fromBufferAttribute(posAttr, i).applyMatrix4(meshToCardio);
      if (isFiniteVec3(v)) sampled.push(v);
    }

    if (sampled.length < 4) continue;

    if (role === 'heart') {
      const meshCenter = new THREE.Vector3();
      for (const s of sampled) meshCenter.add(s);
      meshCenter.divideScalar(sampled.length);

      for (let i = 0; i < sampled.length; i += Math.max(1, Math.floor(sampled.length / 25))) {
        heartAnchors.push({ pos: sampled[i], mesh, center: meshCenter });
      }
      continue;
    }

    let minX = Infinity, maxX = -Infinity;
    for (const p of sampled) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
    }

    const groups = (minX < heartLocal.x - bodyScale * 0.05 && maxX > heartLocal.x + bodyScale * 0.05)
      ? [
          sampled.filter((p) => p.x < heartLocal.x),
          sampled.filter((p) => p.x >= heartLocal.x)
        ]
      : [sampled];

    for (const grp of groups) {
      const paths = buildVesselPaths(grp, heartLocal, maxStep);
      for (const path of paths) {
        let len = 0;
        for (let i = 1; i < path.length; i++) len += path[i].distanceTo(path[i - 1]);
        if (!Number.isFinite(len) || len < bodyScale * 0.006) continue;

        const entry = { points: path, length: len, mesh };
        if (role === 'vein') veinPaths.push(entry);
        else arteryPaths.push(entry);
      }
    }
  }

  bloodParticles = [];

  function spawnPathParticles(paths, type, maxCount) {
    if (paths.length === 0) return;
    const totalLen = paths.reduce((acc, p) => acc + p.length, 0);
    if (totalLen <= 0) return;
    for (const pathObj of paths) {
      const count = Math.max(2, Math.round((pathObj.length / totalLen) * maxCount));
      for (let i = 0; i < count; i++) {
        bloodParticles.push({
          type,
          mesh: pathObj.mesh,
          path: pathObj.points,
          t: Math.random(),
          speedMul: 0.78 + Math.random() * 0.45,
          jitter: new THREE.Vector3(
            (Math.random() - 0.5) * bodyScale * 0.0015,
            (Math.random() - 0.5) * bodyScale * 0.0015,
            (Math.random() - 0.5) * bodyScale * 0.0015
          )
        });
      }
    }
  }

  spawnPathParticles(arteryPaths, 'artery', 2800);
  spawnPathParticles(veinPaths, 'vein', 2400);

  for (let i = 0; i < 420; i++) {
    const randDir = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5);
    if (randDir.lengthSq() < 0.0001) randDir.set(1, 0, 0);
    randDir.normalize();

    let anchor;
    let anchorMesh = null;
    let anchorCenter = heartLocal.clone();

    if (heartAnchors.length > 0) {
      const pick = heartAnchors[Math.floor(Math.random() * heartAnchors.length)];
      anchorMesh = pick.mesh;
      anchorCenter = pick.center.clone();
      anchor = pick.pos.clone().lerp(anchorCenter, 0.25);
    } else {
      anchor = heartLocal.clone().add(randDir.multiplyScalar(Math.random() * heartRadius));
    }

    if (!isFiniteVec3(anchor)) continue;

    bloodParticles.push({
      type: 'heart',
      mesh: anchorMesh,
      basePos: anchor,
      heartCenter: anchorCenter,
      phaseOffset: Math.random(),
      isOxygenated: Math.random() > 0.35,
      orbitRadius: heartRadius * (0.12 + Math.random() * 0.28)
    });
  }

  const count = bloodParticles.length;
  if (count === 0) return;

  bloodPositions = new Float32Array(count * 3);
  bloodColors = new Float32Array(count * 3);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(bloodPositions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(bloodColors, 3));

  const mat = new THREE.PointsMaterial({
    size: Math.max(bodyScale * 0.0075, 0.009),
    map: createBloodGlowTexture(),
    vertexColors: true,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true
  });

  bloodPoints = new THREE.Points(geo, mat);
  bloodPoints.name = 'blood-flow-particles';
  bloodPoints.raycast = () => {};
  bloodPoints.frustumCulled = false;
  bloodPoints.visible = isBloodFlowActive;
  cardioGroup.add(bloodPoints);

  bloodSystemReady = true;
  console.log(`🩸 Kan akışı hazır: ${count} partikül (${arteryPaths.length} atardamar, ${veinPaths.length} toplardamar yolu)`);
  if (isBloodFlowActive) applyBloodVisualState(true);
}

function getBloodActivityProfile() {
  const modeRun = document.getElementById('mode-run');
  const modeWalk = document.getElementById('mode-walk');

  if (modeRun && modeRun.classList.contains('active')) {
    return { bps: 155 / 60, speed: 0.78, pulsePower: 1.0 };
  }
  if (modeWalk && modeWalk.classList.contains('active')) {
    return { bps: 105 / 60, speed: 0.46, pulsePower: 0.7 };
  }
  return { bps: 68 / 60, speed: 0.24, pulsePower: 0.42 };
}

if (btnBloodFlow) {
  btnBloodFlow.addEventListener('click', () => {
    isBloodFlowActive = !isBloodFlowActive;
    btnBloodFlow.classList.toggle('active', isBloodFlowActive);
    btnBloodFlow.innerText = isBloodFlowActive ? '🩸 Kan Akışı: Açık' : '🩸 Kan Akışı: Kapalı';

    if (!bloodSystemReady) initBloodFlowSystem();

    if (isBloodFlowActive && typeof cardioGroup !== 'undefined' && cardioGroup) {
      cardioGroup.visible = true;
      const layerCardioBtn = document.getElementById('layer-cardio');
      if (layerCardioBtn) layerCardioBtn.classList.add('active');
    }

    applyBloodVisualState(isBloodFlowActive);
  });
}

const _tmpBloodVec = new THREE.Vector3();

(function tickBloodFlow(now) {
  requestAnimationFrame(tickBloodFlow);

  const dt = Math.min(Math.max((now - lastBloodTick) / 1000, 0), 0.1);
  lastBloodTick = now;

  if (!bloodSystemReady) {
    initBloodFlowSystem();
    return;
  }

  if (!bloodPoints) return;

  const isInspecting = typeof isInspectMode !== 'undefined' && Boolean(isInspectMode);
  const activeInspectTarget = isInspecting
    ? ((typeof inspectCandidate !== 'undefined' && inspectCandidate) || (typeof selectedPart !== 'undefined' && selectedPart) || null)
    : null;

  const inspectHidesBlood =
    isInspecting &&
    activeInspectTarget &&
    !isMeshInInspectTarget(activeInspectTarget, cardioGroup);

  bloodPoints.visible = isBloodFlowActive && cardioGroup.visible && !inspectHidesBlood;
  if (!bloodPoints.visible) {
    lastBloodInspectTarget = activeInspectTarget;
    return;
  }

  const firstMat = savedVesselMats.keys().next().value;
  if (firstMat && firstMat.clippingPlanes) {
    bloodPoints.material.clippingPlanes = firstMat.clippingPlanes;
  }

  const btnAnimEl = document.getElementById('btn-anim');
  const animRunning = !btnAnimEl || btnAnimEl.classList.contains('active');
  const inspectTargetChanged = activeInspectTarget !== lastBloodInspectTarget;
  lastBloodInspectTarget = activeInspectTarget;

  // Animasyon duraksa bile Özel İncele hedefi değiştiyse filtreyi 1 kare güncelle
  if (!animRunning && !inspectTargetChanged) return;

  const target = getBloodActivityProfile();
  if (animRunning) {
    const lerpK = Math.min(dt * 4.0, 1.0);
    smoothBps += (target.bps - smoothBps) * lerpK;
    smoothSpeed += (target.speed - smoothSpeed) * lerpK;
    bloodBeatPhase += dt * smoothBps;
  }

  const beatFrac = bloodBeatPhase % 1;
  const systolicSurge = Math.pow(Math.max(0, 1 - beatFrac), 3.0);
  const arteryStep = animRunning ? dt * smoothSpeed * (0.35 + 2.4 * systolicSurge) : 0;
  const veinStep = animRunning ? dt * smoothSpeed * 0.65 : 0;

  for (let i = 0; i < bloodParticles.length; i++) {
    const p = bloodParticles[i];
    const i3 = i * 3;

    // Özel İncele modundaysak sadece seçili damar/kalp parçasının partiküllerini göster
    if (activeInspectTarget && !isMeshInInspectTarget(p.mesh, activeInspectTarget)) {
      bloodPositions[i3] = 0;
      bloodPositions[i3 + 1] = -99999;
      bloodPositions[i3 + 2] = 0;
      bloodColors[i3] = 0;
      bloodColors[i3 + 1] = 0;
      bloodColors[i3 + 2] = 0;
      continue;
    }

    if (p.type === 'heart') {
      const ang = (bloodBeatPhase * 2.2 + p.phaseOffset) * Math.PI * 2;
      const pumpExpand = 0.84 + 0.30 * systolicSurge;
      _tmpBloodVec.copy(p.basePos).sub(p.heartCenter).multiplyScalar(pumpExpand).add(p.heartCenter);
      _tmpBloodVec.x += Math.cos(ang) * p.orbitRadius * 0.28;
      _tmpBloodVec.y += Math.sin(ang) * p.orbitRadius * 0.28 + systolicSurge * 0.008;
      _tmpBloodVec.z += Math.sin(ang * 0.7) * p.orbitRadius * 0.28;

      bloodPositions[i3] = _tmpBloodVec.x;
      bloodPositions[i3 + 1] = _tmpBloodVec.y;
      bloodPositions[i3 + 2] = _tmpBloodVec.z;

      const glow = 0.65 + 0.35 * systolicSurge;
      if (p.isOxygenated) {
        bloodColors[i3] = 0.95;
        bloodColors[i3 + 1] = 0.08 + 0.26 * systolicSurge;
        bloodColors[i3 + 2] = 0.06;
      } else {
        bloodColors[i3] = 0.06 * glow;
        bloodColors[i3 + 1] = 0.56 * glow;
        bloodColors[i3 + 2] = 0.95;
      }
      continue;
    }

    if (p.type === 'artery') {
      p.t = (p.t + arteryStep * p.speedMul) % 1;
    } else {
      p.t = p.t - veinStep * p.speedMul;
      if (p.t < 0) p.t += 1;
    }

    const segMax = p.path.length - 1;
    const scaled = p.t * segMax;
    const idx = Math.min(segMax - 1, Math.max(0, Math.floor(scaled)));
    const localT = scaled - idx;

    _tmpBloodVec.lerpVectors(p.path[idx], p.path[idx + 1], localT).add(p.jitter);
    bloodPositions[i3] = _tmpBloodVec.x;
    bloodPositions[i3 + 1] = _tmpBloodVec.y;
    bloodPositions[i3 + 2] = _tmpBloodVec.z;

    if (p.type === 'artery') {
      const pulse = 0.5 + 0.5 * Math.pow(Math.max(0, Math.sin((bloodBeatPhase - p.t * 1.5) * Math.PI * 2)), 2);
      bloodColors[i3] = 0.95;
      bloodColors[i3 + 1] = 0.06 + 0.22 * pulse * target.pulsePower;
      bloodColors[i3 + 2] = 0.04;
    } else {
      bloodColors[i3] = 0.04;
      bloodColors[i3 + 1] = 0.52;
      bloodColors[i3 + 2] = 0.95;
    }
  }

  bloodPoints.geometry.attributes.position.needsUpdate = true;
  bloodPoints.geometry.attributes.color.needsUpdate = true;
})(performance.now());


// 13.10. ÖZEL İNCELE STÜDYO BARI (KATMAN SENKRONLU KOMŞULAR + AÇILAR + 360° DÖNÜŞ)
const inspectStudioBar = document.getElementById('inspect-studio-bar');
const btnStudioNeighbors = document.getElementById('btn-studio-neighbors');
const btnStudioSpin = document.getElementById('btn-studio-spin');
const studioViewBtns = document.querySelectorAll('.studio-view-btn');

let studioWasInspecting = false;
let studioCurrentTarget = null;
let isNeighborsActive = false;
let isTurntableActive = false;
let sideViewFlip = 1;
let lastStudioLayerMask = '';

const savedNeighborMaterials = new Map(); // mesh -> orijinal materyal(ler)
const shownByNeighbors = new Set();       // komşu olarak geçici açılan mesh/düğümler
const temporarilyHiddenByNeighbors = new Set(); // yeni açılan katmanda gizlenen komşu dışı mesh'ler

let studioCamAnim = null;

function getStudioInspectTarget() {
  if (typeof inspectCandidate !== 'undefined' && inspectCandidate) return inspectCandidate;
  if (typeof selectedPart !== 'undefined' && selectedPart) return selectedPart;
  return null;
}

function getStudioLayerEntries() {
  return [
    { id: 'layer-skeleton', group: typeof skeletonGroup !== 'undefined' ? skeletonGroup : null },
    { id: 'layer-muscle', group: typeof muscleGroup !== 'undefined' ? muscleGroup : null },
    { id: 'layer-cardio', group: typeof cardioGroup !== 'undefined' ? cardioGroup : null },
    { id: 'layer-nervous', group: typeof nervousGroup !== 'undefined' ? nervousGroup : null },
    { id: 'layer-organs', group: typeof organsGroup !== 'undefined' ? organsGroup : null },
    { id: 'layer-joints', group: typeof jointsGroup !== 'undefined' ? jointsGroup : null },

  ].filter((l) => l.group);
}

function isLayerBtnActive(id) {
  const btn = document.getElementById(id);
  return btn ? btn.classList.contains('active') : true;
}

function getLayerActiveMask() {
  return getStudioLayerEntries()
    .map((l) => (isLayerBtnActive(l.id) ? '1' : '0'))
    .join('');
}

function isDescendantOf(node, ancestor) {
  let curr = node;
  while (curr) {
    if (curr === ancestor) return true;
    curr = curr.parent;
  }
  return false;
}

function getOwningLayerEntry(obj) {
  for (const entry of getStudioLayerEntries()) {
    if (isDescendantOf(obj, entry.group)) return entry;
  }
  return null;
}

function isTopLevelLayerGroup(obj) {
  return getStudioLayerEntries().some((entry) => entry.group === obj);
}

function cloneAsGhostMaterial(mat) {
  if (!mat || typeof mat.clone !== 'function') return mat;
  const ghost = mat.clone();
  ghost.transparent = true;
  ghost.opacity = 0.24;
  ghost.depthWrite = false;
  if ('emissive' in ghost && ghost.emissive) {
    ghost.emissive.setHex(0x000000);
  }
  ghost.needsUpdate = true;
  return ghost;
}

function disposeMaterialOrArray(mat) {
  if (!mat) return;
  if (Array.isArray(mat)) {
    mat.forEach((m) => m && typeof m.dispose === 'function' && m.dispose());
  } else if (typeof mat.dispose === 'function') {
    mat.dispose();
  }
}

function clearNeighbors(keepInspectMode, keepToggleState = false) {
  // 1. Hayalet materyalleri temizleyip orijinalleri geri tak
  savedNeighborMaterials.forEach((origMat, mesh) => {
    const currentMat = mesh.material;
    mesh.material = origMat;
    if (currentMat !== origMat) {
      disposeMaterialOrArray(currentMat);
    }
  });
  savedNeighborMaterials.clear();

  const target = getStudioInspectTarget();

  if (keepInspectMode) {
    // Özel İnceleme içindeyken sadece komşu olarak açtığımız düğümleri geri gizle
    shownByNeighbors.forEach((obj) => {
      if (isTopLevelLayerGroup(obj)) return;
      if (target && (isDescendantOf(obj, target) || isDescendantOf(target, obj))) return;
      obj.visible = false;
    });
  } else {
    // Özel İncelemeden çıkıldıysa geçici gizlediğimiz tüm mesh'leri geri aç
    temporarilyHiddenByNeighbors.forEach((obj) => {
      obj.visible = true;
    });
    temporarilyHiddenByNeighbors.clear();

    // Katman gruplarını sol paneldeki aktif butonlara göre senkronla
    getStudioLayerEntries().forEach((entry) => {
      entry.group.visible = isLayerBtnActive(entry.id);
    });
  }

  shownByNeighbors.clear();

  if (!keepToggleState) {
    isNeighborsActive = false;
    if (btnStudioNeighbors) {
      btnStudioNeighbors.classList.remove('active');
      btnStudioNeighbors.innerText = '🧲 Komşular';
    }
  }
}

function showNeighborsForTarget(target) {
  const root = (typeof anatomyRoot !== 'undefined' && anatomyRoot) ? anatomyRoot : scene;
  if (!target || !root) return;

  root.updateMatrixWorld(true);
  const targetBox = new THREE.Box3().setFromObject(target);
  if (targetBox.isEmpty()) return;

  const targetSize = targetBox.getSize(new THREE.Vector3());
  const targetCenter = targetBox.getCenter(new THREE.Vector3());
  const diag = targetSize.length();

  const margin = Math.min(Math.max(diag * 0.22, 0.035), 0.14);
  const searchBox = targetBox.clone().expandByScalar(margin);

  const candidates = [];
  const tempBox = new THREE.Box3();
  const tempCenter = new THREE.Vector3();

  root.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry || obj.name === 'blood-flow-particles') return;
    if (isDescendantOf(obj, target) || isDescendantOf(target, obj)) return;

    // Kapalı katmanlardaki yapıları komşu olarak alma
    const owner = getOwningLayerEntry(obj);
    if (owner && !isLayerBtnActive(owner.id)) return;

    if (!obj.geometry.boundingBox) obj.geometry.computeBoundingBox();
    if (!obj.geometry.boundingBox) return;

    tempBox.copy(obj.geometry.boundingBox).applyMatrix4(obj.matrixWorld);
    if (!Number.isFinite(tempBox.min.x) || !Number.isFinite(tempBox.max.x)) return;

    if (searchBox.intersectsBox(tempBox)) {
      tempBox.getCenter(tempCenter);
      candidates.push({
        mesh: obj,
        dist: tempCenter.distanceTo(targetCenter)
      });
    }
  });

  candidates.sort((a, b) => a.dist - b.dist);
  const neighbors = candidates.slice(0, 32).map((c) => c.mesh);

  const keepVisible = new Set();
  const markAncestors = (node) => {
    let curr = node;
    while (curr && curr !== root) {
      keepVisible.add(curr);
      curr = curr.parent;
    }
  };

  markAncestors(target);
  target.traverse((c) => keepVisible.add(c));
  neighbors.forEach((n) => markAncestors(n));

  // Açık bir katmanda komşu olmayan ama görünür kalmış mesh varsa geçici gizle
  root.traverse((obj) => {
    if (!obj.isMesh || obj.name === 'blood-flow-particles') return;
    if (keepVisible.has(obj)) return;
    const owner = getOwningLayerEntry(obj);
    if (owner && !isLayerBtnActive(owner.id)) return;
    if (obj.visible) {
      temporarilyHiddenByNeighbors.add(obj);
      obj.visible = false;
    }
  });

  // Komşu mesh'leri görünür yap ve yarı şeffaf hayalet materyal uygula
  neighbors.forEach((mesh) => {
    let curr = mesh;
    while (curr && curr !== root) {
      if (!curr.visible && !isTopLevelLayerGroup(curr)) {
        shownByNeighbors.add(curr);
        curr.visible = true;
      }
      curr = curr.parent;
    }

    const origMat = mesh.material;
    savedNeighborMaterials.set(mesh, origMat);
    mesh.material = Array.isArray(origMat)
      ? origMat.map(cloneAsGhostMaterial)
      : cloneAsGhostMaterial(origMat);
  });

  isNeighborsActive = true;
  lastStudioLayerMask = getLayerActiveMask();

  if (btnStudioNeighbors) {
    btnStudioNeighbors.classList.add('active');
    btnStudioNeighbors.innerText = `🧲 Komşular (${neighbors.length})`;
  }
}

function refreshNeighbors() {
  const target = getStudioInspectTarget();
  if (!target || !isNeighborsActive) return;
  clearNeighbors(true, true);
  showNeighborsForTarget(target);
}

function setTurntable(enabled) {
  isTurntableActive = enabled;
  if (typeof controls !== 'undefined' && controls) {
    controls.autoRotate = enabled;
    controls.autoRotateSpeed = 1.0; // Sakin vitrin dönüş hızı (0.7–1.2 arası ayarlanabilir)
  }
  if (btnStudioSpin) {
    btnStudioSpin.classList.toggle('active', enabled);
    btnStudioSpin.innerText = enabled ? '⏸ Durdur' : '🔄 360°';
  }
}

function focusStandardAngle(view) {
  const target = getStudioInspectTarget();
  if (!target || typeof camera === 'undefined' || typeof controls === 'undefined') return;

  if (isTurntableActive) setTurntable(false);

  target.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(target);
  if (box.isEmpty()) return;

  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const radius = Math.max(size.length() * 0.5, 0.05);
  const fovRad = THREE.MathUtils.degToRad(camera.fov || 45);
  const dist = Math.max((radius / Math.sin(fovRad / 2)) * 1.18, radius * 2.25);

  const dir = new THREE.Vector3();
  if (view === 'front') {
    dir.set(0, 0.08, 1);
  } else if (view === 'back') {
    dir.set(0, 0.08, -1);
  } else if (view === 'side') {
    dir.set(sideViewFlip, 0.06, 0);
    sideViewFlip *= -1;
  } else if (view === 'top') {
    dir.set(0, 1, 0.14);
  }
  dir.normalize();

  studioCamAnim = {
    startTime: performance.now(),
    duration: 420,
    startPos: camera.position.clone(),
    endPos: center.clone().addScaledVector(dir, dist),
    startTarget: controls.target.clone(),
    endTarget: center.clone()
  };

  studioViewBtns.forEach((b) => b.classList.toggle('active', b.dataset.view === view));
}

if (typeof controls !== 'undefined' && controls) {
  controls.addEventListener('start', () => {
    studioCamAnim = null;
    studioViewBtns.forEach((b) => b.classList.remove('active'));
  });
}

if (btnStudioNeighbors) {
  btnStudioNeighbors.addEventListener('click', () => {
    const target = getStudioInspectTarget();
    if (!target) return;
    if (isNeighborsActive) {
      clearNeighbors(true, false);
    } else {
      showNeighborsForTarget(target);
    }
  });
}

if (btnStudioSpin) {
  btnStudioSpin.addEventListener('click', () => {
    setTurntable(!isTurntableActive);
  });
}

studioViewBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    focusStandardAngle(btn.dataset.view);
  });
});

(function tickInspectStudio(now) {
  requestAnimationFrame(tickInspectStudio);

  const inspectingNow = typeof isInspectMode !== 'undefined' && Boolean(isInspectMode);
  const currentTarget = inspectingNow ? getStudioInspectTarget() : null;

  if (inspectingNow && !studioWasInspecting) {
    studioWasInspecting = true;
    studioCurrentTarget = currentTarget;
    sideViewFlip = 1;
    lastStudioLayerMask = getLayerActiveMask();
    if (inspectStudioBar) inspectStudioBar.classList.add('visible');
  } else if (!inspectingNow && studioWasInspecting) {
    studioWasInspecting = false;
    studioCurrentTarget = null;
    studioCamAnim = null;
    if (isNeighborsActive || temporarilyHiddenByNeighbors.size > 0) clearNeighbors(false, false);
    if (isTurntableActive) setTurntable(false);
    studioViewBtns.forEach((b) => b.classList.remove('active'));
    if (inspectStudioBar) inspectStudioBar.classList.remove('visible');
  } else if (inspectingNow && currentTarget !== studioCurrentTarget) {
    if (isNeighborsActive) clearNeighbors(true, false);
    studioCurrentTarget = currentTarget;
  } else if (inspectingNow && isNeighborsActive) {
    // Sol panelden herhangi bir katman açılıp kapatılırsa komşuları anında güncelle
    const currentMask = getLayerActiveMask();
    if (currentMask !== lastStudioLayerMask) {
      lastStudioLayerMask = currentMask;
      refreshNeighbors();
    }
  }

  if (studioCamAnim && typeof camera !== 'undefined' && typeof controls !== 'undefined') {
    const t = Math.min((now - studioCamAnim.startTime) / studioCamAnim.duration, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    camera.position.lerpVectors(studioCamAnim.startPos, studioCamAnim.endPos, ease);
    controls.target.lerpVectors(studioCamAnim.startTarget, studioCamAnim.endTarget, ease);
    if (t >= 1) studioCamAnim = null;
  }
})(performance.now());

// 13.11. ÖZEL İNCELE DETAYLI ANLATIM & 3D ANATOMİK PROFİL KARTI
let inspectDetailHost = null;
let inspectDetailCard = null;
let lastDetailedTarget = null;
let wasDetailedInspecting = false;

const SYSTEM_LABELS = {
  skeleton: 'İskelet Sistemi',
  muscle: 'Kas Sistemi',
  cardio: 'Dolaşım Sistemi',
  nervous: 'Sinir Sistemi',
  organs: 'İç Organlar',
  joints: 'Eklemler ve Bağlar',

};

function findInspectInfoCard() {
  if (inspectDetailCard && document.body.contains(inspectDetailCard)) {
    return inspectDetailCard;
  }

  // Mevcut Özel İncele butonundan sağ bilgi kartını otomatik yakala
  const btn =
    document.getElementById('btn-inspect') ||
    Array.from(document.querySelectorAll('button')).find((b) =>
      /özel incele|incelemeden çık|incelemeyi bitir/i.test(b.textContent || '')
    );

  if (btn) {
    let el = btn.parentElement;
    while (el && el !== document.body) {
      const style = window.getComputedStyle(el);
      if (style.position === 'fixed' || style.position === 'absolute' || el.id.toLowerCase().includes('info')) {
        inspectDetailCard = el;
        return el;
      }
      el = el.parentElement;
    }
    inspectDetailCard = btn.parentElement;
    return inspectDetailCard;
  }

  inspectDetailCard =
    document.getElementById('info-panel') ||
    document.getElementById('info-card') ||
    null;
  return inspectDetailCard;
}

function ensureDetailPanelMounted() {
  const card = findInspectInfoCard();
  if (!card) return null;

  if (!inspectDetailHost || !card.contains(inspectDetailHost)) {
    inspectDetailHost = document.createElement('div');
    inspectDetailHost.id = 'inspect-detail-panel';
    card.appendChild(inspectDetailHost);
  }
  return inspectDetailHost;
}

function detectSystemKeyForObj(obj) {
  const checks = [
    { key: 'skeleton', group: typeof skeletonGroup !== 'undefined' ? skeletonGroup : null },
    { key: 'muscle', group: typeof muscleGroup !== 'undefined' ? muscleGroup : null },
    { key: 'cardio', group: typeof cardioGroup !== 'undefined' ? cardioGroup : null },
    { key: 'nervous', group: typeof nervousGroup !== 'undefined' ? nervousGroup : null },
    { key: 'organs', group: typeof organsGroup !== 'undefined' ? organsGroup : null },
    { key: 'joints', group: typeof jointsGroup !== 'undefined' ? jointsGroup : null },

  ];
  let curr = obj;
  while (curr) {
    for (const c of checks) {
      if (c.group && curr === c.group) return c.key;
    }
    curr = curr.parent;
  }
  return 'organs';
}
let cachedMeshNameSet = new Set();
let cachedMeshCount = -1;

function getSceneMeshNameSet(root) {
  let count = 0;
  root.traverse((o) => { if (o.isMesh) count++; });
  if (count !== cachedMeshCount) {
    cachedMeshNameSet = new Set();
    root.traverse((o) => {
      if (!o.isMesh || !o.name) return;
      const norm = o.name.replace(/_/g, ' ').replace(/\s*\d+$/, '').trim().toLowerCase();
      if (norm) cachedMeshNameSet.add(norm);
    });
    cachedMeshCount = count;
  }
  return cachedMeshNameSet;
}

function parseAnatomyMeshName(raw, root) {
  let base = (raw || '').replace(/_/g, ' ').replace(/\s*\d+$/, '').trim();
  if (!base) return { base: '', side: '', formatted: '' };

  const nameSet = getSceneMeshNameSet(root);
  let side = '';

  if (/[\s.-]r$/i.test(base)) {
    base = base.replace(/[\s.-]r$/i, '').trim();
    side = 'Sağ';
  } else if (/[\s.-]l$/i.test(base)) {
    base = base.replace(/[\s.-]l$/i, '').trim();
    side = 'Sol';
  } else {
    const low = base.toLowerCase();
    if (low.length > 3 && low.endsWith('r') && nameSet.has(low.slice(0, -1) + 'l')) {
      base = base.slice(0, -1).trim();
      side = 'Sağ';
    } else if (low.length > 3 && low.endsWith('l') && nameSet.has(low.slice(0, -1) + 'r')) {
      base = base.slice(0, -1).trim();
      side = 'Sol';
    }
  }

  if (base) base = base.charAt(0).toUpperCase() + base.slice(1);
  return { base, side, formatted: side ? `${base} (${side})` : base };
}

function readCurrentCardTexts(card, target) {
  let title = '';
  let latin = '';
  if (card) {
    const h = card.querySelector('h1, h2, h3, #part-name, #info-title, .info-title');
    if (h) title = (h.textContent || '').trim();

    const sub = card.querySelector('#part-latin, #info-latin, .latin-name, em, i, small');
    if (sub) latin = (sub.textContent || '').trim();
  }
  if (!latin && target && target.name) {
    latin = target.name.replace(/_/g, ' ').replace(/\.[lr]$/i, '').trim();
  }
  return { title, latin };
}

function computeAnatomicalProfile(target, title, latin) {
  const root = (typeof anatomyRoot !== 'undefined' && anatomyRoot) ? anatomyRoot : scene;
  const refGroup = (typeof skeletonGroup !== 'undefined' && skeletonGroup && skeletonGroup.children.length > 0)
    ? skeletonGroup
    : root;

  root.updateMatrixWorld(true);
  const bodyBox = new THREE.Box3().setFromObject(refGroup);
  const targetBox = new THREE.Box3().setFromObject(target);

  const bodySize = bodyBox.getSize(new THREE.Vector3());
  const bodyCenter = bodyBox.getCenter(new THREE.Vector3());
  const targetSize = targetBox.getSize(new THREE.Vector3());
  const targetCenter = targetBox.getCenter(new THREE.Vector3());

  const bodyH = Math.max(bodySize.y, 0.5);
  const bodyW = Math.max(bodySize.x, 0.25);

  // Ortalama yetişkin boyu (175 cm) referansıyla gerçekçi cm hesabı
  const cmScale = 175 / bodyH;
  const wCm = Math.max(0.2, targetSize.x * cmScale);
  const hCm = Math.max(0.2, targetSize.y * cmScale);
  const dCm = Math.max(0.2, targetSize.z * cmScale);
  const fmt = (v) => (v >= 10 ? v.toFixed(0) : v.toFixed(1));
  const dimsText = `${fmt(wCm)} × ${fmt(hCm)} × ${fmt(dCm)} cm`;

  // Taraf (Sağ / Sol / Orta Hat)
  const parsedTarget = parseAnatomyMeshName(target.name, root);
const combinedName = `${title} ${latin} ${parsedTarget.base}`.toLowerCase();
let sideText = 'Orta Hat';
if (parsedTarget.side === 'Sol' || /\bsol\b|\bleft\b|sinist/.test(combinedName)) {
  sideText = 'Sol Taraf';
} else if (parsedTarget.side === 'Sağ' || /\bsağ\b|\bright\b|dext/.test(combinedName)) {
  sideText = 'Sağ Taraf';
} else {
  const dx = targetCenter.x - bodyCenter.x;
  if (Math.abs(dx) > bodyW * 0.065) {
    sideText = dx > 0 ? 'Sol Taraf' : 'Sağ Taraf';
  }
}


  // Anatomik Bölge
  const relY = (targetCenter.y - bodyBox.min.y) / bodyH;
  const relX = Math.abs(targetCenter.x - bodyCenter.x) / bodyW;
  let regionText = 'Gövde';
  if (relY >= 0.84) {
    regionText = 'Baş ve Boyun';
  } else if (relY >= 0.65) {
    regionText = relX > 0.26 ? 'Üst Ekstremite (Kol)' : 'Göğüs (Toraks)';
  } else if (relY >= 0.50) {
    regionText = relX > 0.28 ? 'Üst Ekstremite (Ön Kol)' : 'Karın (Abdomen)';
  } else if (relY >= 0.41) {
    regionText = relX > 0.30 ? 'Üst Ekstremite (El)' : 'Pelvis (Leğen)';
  } else {
    regionText = 'Alt Ekstremite (Bacak)';
  }

    // Sahnedeki tüm mesh isimlerinden ikili (Sağ/Sol) haritasını bir kez çıkar
  if (!computeAnatomicalProfile._meshNameSet) {
    const nameSet = new Set();
    root.traverse((o) => {
      if (!o.isMesh || !o.name) return;
      const norm = o.name.replace(/_/g, ' ').replace(/\s*\d+$/, '').trim().toLowerCase();
      if (norm) nameSet.add(norm);
    });
    computeAnatomicalProfile._meshNameSet = nameSet;
  }
  const meshNameSet = computeAnatomicalProfile._meshNameSet;

  const formatNeighborLabel = (raw) => {
    let s = (raw || '').replace(/_/g, ' ').replace(/\s*\d+$/, '').trim();
    if (!s) return '';

    let side = '';
    if (/[\s.-]r$/i.test(s)) {
      s = s.replace(/[\s.-]r$/i, '').trim();
      side = 'Sağ';
    } else if (/[\s.-]l$/i.test(s)) {
      s = s.replace(/[\s.-]l$/i, '').trim();
      side = 'Sol';
    } else {
      const low = s.toLowerCase();
      if (low.length > 3 && low.endsWith('r') && meshNameSet.has(low.slice(0, -1) + 'l')) {
        s = s.slice(0, -1).trim();
        side = 'Sağ';
      } else if (low.length > 3 && low.endsWith('l') && meshNameSet.has(low.slice(0, -1) + 'r')) {
        s = s.slice(0, -1).trim();
        side = 'Sol';
      }
    }

    if (!s) return '';
    s = s.charAt(0).toUpperCase() + s.slice(1);
    return side ? `${s} (${side})` : s;
  };

  // En yakın 4 farklı komşu yapıyı bul
  const diag = targetSize.length();
  const margin = Math.min(Math.max(diag * 0.22, 0.03), 0.12);
  const searchBox = targetBox.clone().expandByScalar(margin);
  const tempBox = new THREE.Box3();
  const tempCenter = new THREE.Vector3();
  const nearbyMap = new Map();

  root.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry || obj.name === 'blood-flow-particles') return;
    if (obj === target || isDescendantOf(obj, target) || isDescendantOf(target, obj)) return;

    if (!obj.geometry.boundingBox) obj.geometry.computeBoundingBox();
    if (!obj.geometry.boundingBox) return;

    tempBox.copy(obj.geometry.boundingBox).applyMatrix4(obj.matrixWorld);
    if (!Number.isFinite(tempBox.min.x) || !searchBox.intersectsBox(tempBox)) return;

    tempBox.getCenter(tempCenter);
    const dist = tempCenter.distanceTo(targetCenter);
    const formatted = parseAnatomyMeshName(obj.name, root).formatted;

    if (!formatted || formatted.length < 3) return;

    const key = formatted.toLowerCase();
    if (!nearbyMap.has(key) || nearbyMap.get(key).dist > dist) {
      nearbyMap.set(key, { label: formatted, dist });
    }
  });

  const nearbyLabels = Array.from(nearbyMap.values())
    .sort((a, b) => a.dist - b.dist)
    .slice(0, 4)
    .map((x) => x.label);

  return { dimsText, sideText, regionText, nearbyLabels };
}

function speakAnatomyTerm(text) {
  if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 0.88;
    window.speechSynthesis.speak(utter);
  } catch (_) {}
}

function escapeHtmlSafe(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderInspectDetails(target) {
  const host = ensureDetailPanelMounted();
  if (!host || !target) return;

  const systemKey = detectSystemKeyForObj(target);
  const { title, latin } = readCurrentCardTexts(inspectDetailCard, target);
  const root = (typeof anatomyRoot !== 'undefined' && anatomyRoot) ? anatomyRoot : scene;
const parsedName = parseAnatomyMeshName(target.name, root);
const details = getInspectDetails({
  title,
  latin,
  meshName: parsedName.base || target.name || '',
  systemKey
});

  const profile = computeAnatomicalProfile(target, title, latin);

  const neighborHtml = profile.nearbyLabels.length > 0
    ? `
      <div class="id-section">
        <div class="id-section-title">📍 Yakın Anatomik Komşuluklar</div>
        <div class="id-neighbors-wrap">
          ${profile.nearbyLabels.map((n) => `<span class="id-neighbor-chip">${escapeHtmlSafe(n)}</span>`).join('')}
        </div>
      </div>`
    : '';

  const speakTarget = latin || title;
  const speakBtnHtml = (speakTarget && 'speechSynthesis' in window)
    ? `<button type="button" class="id-speak-btn" id="btn-id-speak" title="Latince terimi dinle">🔊 Telaffuz</button>`
    : '';

  host.innerHTML = `
    <div class="id-header-row">
      <span class="id-badge-label">🔬 Detaylı İnceleme Profili</span>
      ${speakBtnHtml}
    </div>

    <div class="id-meta-grid">
      <div class="id-meta-box">
        <span class="id-meta-k">Sistem</span>
        <span class="id-meta-v">${escapeHtmlSafe(SYSTEM_LABELS[systemKey] || 'Anatomi')}</span>
      </div>
      <div class="id-meta-box">
        <span class="id-meta-k">Bölge</span>
        <span class="id-meta-v">${escapeHtmlSafe(profile.regionText)}</span>
      </div>
      <div class="id-meta-box">
        <span class="id-meta-k">Konum / Taraf</span>
        <span class="id-meta-v">${escapeHtmlSafe(profile.sideText)}</span>
      </div>
      <div class="id-meta-box">
        <span class="id-meta-k">Yaklaşık Boyut</span>
        <span class="id-meta-v">${escapeHtmlSafe(profile.dimsText)}</span>
      </div>
    </div>

    <div class="id-section">
      <div class="id-section-title">⚙️ Detaylı İşlev ve Mekanizma</div>
      <p>${escapeHtmlSafe(details.mechanism)}</p>
    </div>

    <div class="id-section">
      <div class="id-section-title">🩺 Klinik Önem</div>
      <p>${escapeHtmlSafe(details.clinical)}</p>
    </div>

    <div class="id-tip-box">
      <div class="id-section-title">💡 Akılda Kalıcı Not</div>
      <p>${escapeHtmlSafe(details.tip)}</p>
    </div>

        ${neighborHtml}

    <div class="id-section" id="id-note-wrap">
      <div class="id-note-header">
        <span class="id-section-title" style="margin:0;">📝 Kişisel Çalışma Notum</span>
        <span id="id-note-status" class="id-note-status"></span>
      </div>
      <textarea
        id="id-note-input"
        class="id-note-textarea"
        placeholder="Bu yapı için kendi notunu yaz... (otomatik kaydedilir)"
      ></textarea>
    </div>
  `;

  host.classList.add('visible');
  if (inspectDetailCard) inspectDetailCard.classList.add('inspect-card-expanded');

  const speakBtn = host.querySelector('#btn-id-speak');
  if (speakBtn) {
    speakBtn.addEventListener('click', () => speakAnatomyTerm(speakTarget));
  }

    // Kişisel Çalışma Notu (localStorage)
  const noteKey = `atlas-note:${(target.name || title || 'part').toLowerCase()}`;
  const noteInput = host.querySelector('#id-note-input');
  const noteStatus = host.querySelector('#id-note-status');
  if (noteInput) {
    let savedText = '';
    const rawSaved = localStorage.getItem(noteKey);
    if (rawSaved) {
      try {
        const parsed = JSON.parse(rawSaved);
        savedText = parsed.text || '';
      } catch {
        savedText = rawSaved;
      }
    }
    noteInput.value = savedText;
    if (noteStatus && savedText) noteStatus.innerText = '✓ Kayıtlı';

    noteInput.addEventListener('keydown', (e) => e.stopPropagation());
    noteInput.addEventListener('click', (e) => e.stopPropagation());

    noteInput.addEventListener('input', () => {
      const val = noteInput.value;
      if (val.trim()) {
        localStorage.setItem(noteKey, JSON.stringify({
          text: val,
          title: title || target.name || 'Bilinmeyen Yapı',
          system: SYSTEM_LABELS[systemKey] || 'Anatomi',
          layer: systemKey,
          meshName: target.name || ''
        }));
        if (noteStatus) noteStatus.innerText = '✓ Kaydedildi';
      } else {
        localStorage.removeItem(noteKey);
        if (noteStatus) noteStatus.innerText = '';
      }
      if (typeof renderNotesDrawer === 'function') renderNotesDrawer();
    });
  }

}

function hideInspectDetails() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  if (inspectDetailHost) inspectDetailHost.classList.remove('visible');
  if (inspectDetailCard) inspectDetailCard.classList.remove('inspect-card-expanded');
}

(function tickInspectDetails() {
  requestAnimationFrame(tickInspectDetails);

  const inspectingNow = typeof isInspectMode !== 'undefined' && Boolean(isInspectMode);
  const currentTarget = inspectingNow ? getStudioInspectTarget() : null;

  if (inspectingNow && (!wasDetailedInspecting || currentTarget !== lastDetailedTarget)) {
    wasDetailedInspecting = true;
    lastDetailedTarget = currentTarget;
    // Kart başlıklarının güncellenmesi için tek kare bekleyip detaylı paneli çiz
    requestAnimationFrame(() => {
      if (typeof isInspectMode !== 'undefined' && isInspectMode && currentTarget) {
        renderInspectDetails(currentTarget);
      }
    });
  } else if (!inspectingNow && wasDetailedInspecting) {
    wasDetailedInspecting = false;
    lastDetailedTarget = null;
    hideInspectDetails();
  }
})();
// 13.12. İÇ ORGANLAR ALT SİSTEM FİLTRELERİ (SOLUNUM / SİNDİRİM / BOŞALTIM / ÜREME / DİĞER)
const activeOrganSubs = new Set(['respiratory', 'digestive', 'urinary', 'reproductive', 'other']);
const organSubBuckets = {
  respiratory: [],
  digestive: [],
  urinary: [],
  reproductive: [],
  other: []
};

let organsSubpanel = null;
let organSubBtns = [];
let organsClassifiedCount = -1;
let lastOrgansBtnActive = null;
let organSubWasInspecting = false;

function findOrgansLayerButton() {
  return (
    document.getElementById('layer-organs') ||
    document.getElementById('btn-organs') ||
    document.getElementById('toggle-organs') ||
    Array.from(document.querySelectorAll('button')).find((b) =>
      /iç\s*organlar/i.test((b.textContent || '').trim())
    ) ||
    null
  );
}

function ensureOrgansSubpanel() {
  let panel = document.getElementById('organs-subpanel');
  const layerBtn = findOrgansLayerButton();

  if (!panel && layerBtn) {
    panel = document.createElement('div');
    panel.id = 'organs-subpanel';
    panel.setAttribute('aria-label', 'İç Organ Alt Sistemleri');
    panel.innerHTML = `
      <div class="organs-sub-header">
        <span>Alt Sistemler</span>
        <div class="organs-sub-actions">
          <button type="button" id="organs-sub-all" class="organs-sub-link">Tümü</button>
          <span>·</span>
          <button type="button" id="organs-sub-none" class="organs-sub-link">Temizle</button>
        </div>
      </div>
      <div class="organs-sub-grid">
        <button type="button" class="organ-sub-btn active" data-sub="respiratory">🫁 Solunum</button>
        <button type="button" class="organ-sub-btn active" data-sub="digestive">🍽️ Sindirim</button>
        <button type="button" class="organ-sub-btn active" data-sub="urinary">💧 Boşaltım</button>
        <button type="button" class="organ-sub-btn active" data-sub="reproductive">🧬 Üreme</button>
        <button type="button" class="organ-sub-btn active full-width" data-sub="other">✨ Bezler, Dalak & Diğer</button>
      </div>
    `;
    layerBtn.insertAdjacentElement('afterend', panel);
  }

  return panel;
}

function isVisibleInsideOrgans(mesh) {
  let curr = mesh;
  while (curr && curr !== organsGroup) {
    if (!curr.visible) return false;
    curr = curr.parent;
  }
  return true;
}

function getOrganHierarchyText(mesh) {
  const names = [];
  let curr = mesh;
  while (curr && curr !== organsGroup) {
    if (curr.name) names.push(curr.name);
    curr = curr.parent;
  }
  return names.join(' ').replace(/_/g, ' ').toLowerCase();
}

function classifyOrganSubSystem(mesh) {
  const txt = getOrganHierarchyText(mesh);

  // 1. Endokrin / lenfatik bezler (suprarenal, tiroid, dalak vb.)
  if (/suprarenal|adrenal|thyroid\s*gland|parathyroid|thymus|spleen|lien|pituitary|hypophys|pineal|lymph|tonsil|dalak|tiroid|timus/.test(txt)) {
    return 'other';
  }

  // 2. Safra kesesi ve safra yolları (Boşaltım'daki "bladder" ile çakışmasın diye önce kontrol et)
  if (/gallbladder|biliar|bile|cystic\s*duct|vesica\s*fellea|safra/.test(txt)) {
    return 'digestive';
  }

  // 3. Solunum Sistemi
  if (/lung|pulmo|trachea|bronch|laryn|epiglott|vocal|glottis|pleura|diaphragm|nasal|cricoid|arytenoid|thyroid\s*cartilag|pharyn|akciğer|soluk|bronş|gırtlak|diyafram/.test(txt)) {
    return 'respiratory';
  }

  // 4. Boşaltım Sistemi
  if (/kidney|renal|ureter|\bbladder\b|urinary|vesica\s*urin|urethra|calyx|calyc|böbrek|üreter|mesane|idrar|üretra/.test(txt)) {
    return 'urinary';
  }

  // 5. Üreme Sistemi
  if (/testis|testic|epididym|deferen|spermatic|seminal|ejaculat|prostat|penis|penil|cavernos|spongios|glans|prepuce|scrot|bulbourethral|ovar|uterus|uterin|fallopian|vagin|vulva|clitor|mammary|genital|üreme/.test(txt)) {
    return 'reproductive';
  }

  // 6. Sindirim Sistemi (bağırsak taenia şeritleri ve mezenter dâhil)
  if (/stomach|gaster|gastric|liver|hepar|hepatic|pancrea|esophag|oesophag|intestin|duoden|jejun|ileum|colon|mesocolon|sigmoid|cecum|caecum|appendi|rectum|anal|anus|taenia|tenia|epiploic|haustr|pylor|peritone|omentum|mesenter|tongue|lingua|salivar|parotid|submandibular|sublingual|palat|tooth|teeth|gingiv|mouth|oral|mide|karaciğer|pankreas|bağırsak/.test(txt)) {
    return 'digestive';
  }

  return 'other';
}

function classifyOrganMeshesIfNeeded() {
  if (typeof organsGroup === 'undefined' || !organsGroup) return false;

  let meshCount = 0;
  organsGroup.traverse((o) => { if (o.isMesh) meshCount++; });
  if (meshCount === 0 || meshCount === organsClassifiedCount) return false;

  Object.keys(organSubBuckets).forEach((k) => { organSubBuckets[k] = []; });

  organsGroup.traverse((obj) => {
    if (!obj.isMesh) return;

    // Modelde/yükleyicide baştan gizli bırakılan zarları (omentum, plevra vb.) asla zorla açma
    if (!isVisibleInsideOrgans(obj)) {
      obj.userData.organOriginallyHidden = true;
      return;
    }

    const cat = classifyOrganSubSystem(obj);
    obj.userData.organSubSystem = cat;
    organSubBuckets[cat].push(obj);
  });

  organsClassifiedCount = meshCount;
  console.log('🫀 İç organ alt sistemleri sınıflandırıldı:', {
    
    solunum: organSubBuckets.respiratory.length,
    sindirim: organSubBuckets.digestive.length,
    bosaltim: organSubBuckets.urinary.length,
    ureme: organSubBuckets.reproductive.length,
    diger: organSubBuckets.other.length
  });
  return true;
}

function syncOrganSubButtonsUI() {
  organSubBtns.forEach((btn) => {
    btn.classList.toggle('active', activeOrganSubs.has(btn.dataset.sub));
  });
}

function applyOrganSubVisibility(onlyHideDisabled = false) {
  if (typeof isInspectMode !== 'undefined' && isInspectMode) return;
  classifyOrganMeshesIfNeeded();

  Object.entries(organSubBuckets).forEach(([key, meshes]) => {
    const isEnabled = activeOrganSubs.has(key);
    if (onlyHideDisabled && isEnabled) return;
    meshes.forEach((mesh) => {
      if (mesh.userData.organOriginallyHidden) return;
      mesh.visible = isEnabled;
    });
  });
}

function setSingleOrganSub(subKey, enabled) {
  if (enabled) activeOrganSubs.add(subKey);
  else activeOrganSubs.delete(subKey);

  syncOrganSubButtonsUI();
  classifyOrganMeshesIfNeeded();

  if (typeof isInspectMode === 'undefined' || !isInspectMode) {
    (organSubBuckets[subKey] || []).forEach((mesh) => {
      if (mesh.userData.organOriginallyHidden) return;
      mesh.visible = enabled;
    });
  }
}

function initOrganSubpanelEvents() {
  organsSubpanel = ensureOrgansSubpanel();
  if (!organsSubpanel || organsSubpanel.dataset.bound === '1') return;
  organsSubpanel.dataset.bound = '1';

  organSubBtns = Array.from(organsSubpanel.querySelectorAll('.organ-sub-btn'));
  const btnAll = organsSubpanel.querySelector('#organs-sub-all');
  const btnNone = organsSubpanel.querySelector('#organs-sub-none');

  organSubBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const subKey = btn.dataset.sub;
      setSingleOrganSub(subKey, !activeOrganSubs.has(subKey));
    });
  });

  if (btnAll) {
    btnAll.addEventListener('click', () => {
      Object.keys(organSubBuckets).forEach((k) => activeOrganSubs.add(k));
      syncOrganSubButtonsUI();
      applyOrganSubVisibility(false);
    });
  }

  if (btnNone) {
    btnNone.addEventListener('click', () => {
      activeOrganSubs.clear();
      syncOrganSubButtonsUI();
      applyOrganSubVisibility(false);
    });
  }

  const showAllBtnRef = Array.from(document.querySelectorAll('button')).find((b) =>
    /tümünü göster/i.test(b.textContent || '')
  );
  if (showAllBtnRef) {
    showAllBtnRef.addEventListener('click', () => {
      Object.keys(organSubBuckets).forEach((k) => activeOrganSubs.add(k));
      syncOrganSubButtonsUI();
    });
  }
}

initOrganSubpanelEvents();

(function tickOrganSubSystems() {
  requestAnimationFrame(tickOrganSubSystems);

  if (!organsSubpanel) initOrganSubpanelEvents();

  const newlyClassified = classifyOrganMeshesIfNeeded();
  if (newlyClassified) {
    applyOrganSubVisibility(true);
  }

  const layerOrgansBtn = findOrgansLayerButton();
  const isOrgansOn = layerOrgansBtn
    ? layerOrgansBtn.classList.contains('active')
    : Boolean(typeof organsGroup !== 'undefined' && organsGroup && organsGroup.visible);

  if (isOrgansOn !== lastOrgansBtnActive) {
    lastOrgansBtnActive = isOrgansOn;
    if (organsSubpanel) {
      organsSubpanel.classList.toggle('open', isOrgansOn);
    }
    if (isOrgansOn) {
      if (activeOrganSubs.size === 0) {
        Object.keys(organSubBuckets).forEach((k) => activeOrganSubs.add(k));
        syncOrganSubButtonsUI();
        applyOrganSubVisibility(false);
      } else {
        applyOrganSubVisibility(true);
      }
    }
  }

  const inspectingNow = typeof isInspectMode !== 'undefined' && Boolean(isInspectMode);
  if (organSubWasInspecting && !inspectingNow) {
    requestAnimationFrame(() => applyOrganSubVisibility(true));
  }
  organSubWasInspecting = inspectingNow;
})();
// 13.13. ETKİLEŞİMLİ QUİZ (TEST) MODU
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
let savedQuizAnimState = null;

function getQuizLayerMap() {
  return {
    skeleton: { group: skeletonGroup, btn: btnSkeleton },
    muscle: { group: muscleGroup, btn: btnMuscle },
    cardio: { group: cardioGroup, btn: btnCardio },
    nervous: { group: nervousGroup, btn: btnNervous },
    organs: { group: organsGroup, btn: btnOrgans },
    joints: { group: jointsGroup, btn: btnJoints }
  };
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

// Sadece sorulan yapının ait olduğu sistemi açık bırak, diğer tüm katmanları gizle
function isolateLayerForQuiz(activeLayer) {
  const map = getQuizLayerMap();
  Object.entries(map).forEach(([key, entry]) => {
    const isTargetLayer = key === activeLayer;
    entry.group.visible = isTargetLayer;
    if (entry.btn) entry.btn.classList.toggle('active', isTargetLayer);
  });
}

// Orta zorluk: Yanlış şıkları hedef yapıyla aynı sistemdeki en yakın 3D komşulardan seç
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

  // En yakın 9 komşu içinden rastgele 3 tanesini al (hem zorlayıcı hem çeşitli olur)
  const nearSlice = sameLayerCandidates.slice(0, 9).map((x) => x.item);
  nearSlice.sort(() => Math.random() - 0.5);
  const distractors = nearSlice.slice(0, 3);

  // Eğer sistemde yeterli yakın aday yoksa kalan havuzdan tamamla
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
    if (quizFeedback) quizFeedback.innerText = 'Bu katman henüz yüklenmedi, birkaç saniye bekle veya başka kategori seç.';
    return;
  }

  const target = pool[Math.floor(Math.random() * pool.length)];
  quizTargetMesh = target.mesh;

  // Sadece hedef yapının sistemini göster ve kamerayı odakla
  isolateLayerForQuiz(quizTargetMesh.userData.layer);
  quizTargetMesh.visible = true;
  if (quizTargetMesh.material && quizTargetMesh.material.emissive) {
    quizTargetMesh.material.emissive.setHex(0xf59e0b);
  }
  focusOnMesh(quizTargetMesh);

  // Yakın konumdaki 3 benzer/komşu şıkkı seç ve karıştır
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
        if (quizFeedback) quizFeedback.innerText = `❌ Yanlış! Doğrusu: ${target.info.title} (${target.info.latin})`;
      }

      if (quizScoreEl) quizScoreEl.innerText = `🏆 Skor: ${quizScore}`;
      if (quizStreakEl) quizStreakEl.innerText = `🔥 Seri: ${quizStreak}`;
      if (btnQuizNext) btnQuizNext.style.display = 'inline-block';
    });

    quizOptionsEl.appendChild(btn);
  });
}

function startQuizMode() {
  if (typeof isInspectMode !== 'undefined' && isInspectMode) exitInspectMode();
  if (selectedPart && selectedPart.material && selectedPart.material.emissive) {
    selectedPart.material.emissive.setHex(0x000000);
    selectedPart = null;
  }

  // Quiz öncesi animasyon durumunu yedekle ve durdur
  savedQuizAnimState = isAnimating;
  if (isAnimating) {
    isAnimating = false;
    if (btnAnim) btnAnim.classList.remove('active');
    if (heartReady) {
      atriaPivot.scale.set(1, 1, 1);
      ventriclePivot.scale.set(1, 1, 1);
      ventriclePivot.rotation.set(0, 0, 0);
    }
    resetBreathingPivots();
    resetLimbRigs();
    clearMuscleActivityGlow();
    nervousMeshes.forEach((m) => {
      if (m !== selectedPart && m.material.emissive) {
        m.material.emissive.setHex(0x000000);
      }
    });
  }

  // Quiz öncesi katman durumunu yedekle
  const map = getQuizLayerMap();
  savedQuizLayerState = {};
  Object.entries(map).forEach(([key, entry]) => {
    savedQuizLayerState[key] = entry.group.visible;
  });

  isQuizActive = true;
  if (typeof setMobileMenu === 'function') setMobileMenu(false);
  if (controlPanelEl) controlPanelEl.style.display = 'none';
  if (mobileMenuBtn) mobileMenuBtn.style.display = 'none';
  if (infoPanelEl) infoPanelEl.style.display = 'none';
  if (btnQuiz) btnQuiz.classList.add('active');
  if (quizPanel) quizPanel.classList.add('open');

  loadNextQuizQuestion();
}

function stopQuizMode() {
  isQuizActive = false;
  clearQuizHighlight();

  // Quiz öncesi animasyon durumunu geri yükle
  if (savedQuizAnimState !== null) {
    isAnimating = savedQuizAnimState;
    if (btnAnim) btnAnim.classList.toggle('active', isAnimating);
    savedQuizAnimState = null;
  }

  // Quiz öncesi açık olan katmanları aynen geri yükle
  if (savedQuizLayerState) {
    const map = getQuizLayerMap();
    Object.entries(map).forEach(([key, entry]) => {
      const wasVisible = Boolean(savedQuizLayerState[key]);
      entry.group.visible = wasVisible;
      if (entry.btn) entry.btn.classList.toggle('active', wasVisible);
    });
    savedQuizLayerState = null;
  }

  if (controlPanelEl) controlPanelEl.style.display = '';
  if (mobileMenuBtn) mobileMenuBtn.style.display = '';
  if (infoPanelEl) infoPanelEl.style.display = '';
  if (btnQuiz) btnQuiz.classList.remove('active');
  if (quizPanel) quizPanel.classList.remove('open');
}

// Sinir/kas animasyonu çalışırken bile quiz hedefinin sarı parlamasını koru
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
if (quizCategory) quizCategory.addEventListener('change', () => {
  if (isQuizActive) loadNextQuizQuestion();
});

// 13.14. ÖZEL İNCELE TEL KAFES (WIREFRAME) MODU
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
    const target = getStudioInspectTarget();
    if (!target) return;
    if (isWireframeActive) clearStudioWireframe();
    else applyStudioWireframe(target);
  });
}

(function tickStudioWireframe() {
  requestAnimationFrame(tickStudioWireframe);
  if (!isWireframeActive) return;

  const inspectingNow = typeof isInspectMode !== 'undefined' && Boolean(isInspectMode);
  const currentTarget = inspectingNow ? getStudioInspectTarget() : null;
  if (!inspectingNow || currentTarget !== wireframeTarget) {
    clearStudioWireframe();
  }
})();

// 13.15. SAĞ TARAF "NOTLARIM" LİSTESİ PANELİ
const btnMyNotes = document.getElementById('btn-my-notes');
const notesDrawer = document.getElementById('notes-drawer');
const btnCloseNotes = document.getElementById('btn-close-notes');
const notesListEl = document.getElementById('notes-list');

function renderNotesDrawer() {
  if (!notesListEl) return;
  notesListEl.innerHTML = '';

  const notes = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key || !key.startsWith('atlas-note:')) continue;
    const raw = localStorage.getItem(key);
    if (!raw) continue;

    try {
      const data = JSON.parse(raw);
      if (data && data.text && data.text.trim()) {
        notes.push({ key, ...data });
      }
    } catch {
      if (raw.trim()) {
        notes.push({
          key,
          text: raw,
          title: key.replace('atlas-note:', ''),
          system: 'Anatomi',
          layer: '',
          meshName: key.replace('atlas-note:', '')
        });
      }
    }
  }

  if (notes.length === 0) {
    notesListEl.innerHTML =
      '<div class="notes-empty">Henüz kayıtlı notun yok. Bir parçaya tıklayıp <strong>Özel İncele</strong> içinden not ekleyebilirsin.</div>';
    return;
  }

  notes.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'note-card';
    card.innerHTML = `
      <div class="note-card-top">
        <span class="note-card-system">${escapeHtmlSafe(item.system)}</span>
        <button type="button" class="note-card-del" title="Notu Sil">🗑️</button>
      </div>
      <div class="note-card-title" title="Bu parçaya git">${escapeHtmlSafe(item.title)}</div>
      <div class="note-card-text">${escapeHtmlSafe(item.text)}</div>
    `;

    // Başlığa tıklayınca o katmanı açıp parçaya odaklan
    card.querySelector('.note-card-title').addEventListener('click', () => {
      const targetMesh = clickableParts.find(
        (m) => (m.name || '').toLowerCase() === (item.meshName || '').toLowerCase()
      );
      if (targetMesh) {
        if (isInspectMode) exitInspectMode();
        const layerMap = {
          skeleton: { group: skeletonGroup, btn: btnSkeleton },
          muscle: { group: muscleGroup, btn: btnMuscle },
          cardio: { group: cardioGroup, btn: btnCardio },
          nervous: { group: nervousGroup, btn: btnNervous },
          organs: { group: organsGroup, btn: btnOrgans },
          joints: { group: jointsGroup, btn: btnJoints }
        };
        const entry = layerMap[targetMesh.userData.layer];
        if (entry) {
          entry.group.visible = true;
          if (entry.btn) entry.btn.classList.add('active');
        }
        targetMesh.visible = true;
        highlightAndShowInfo(targetMesh);
        focusOnMesh(targetMesh);
        notesDrawer.classList.remove('open');
        if (btnMyNotes) btnMyNotes.classList.remove('active');
      }
    });

    // Çöp kutusuna tıklayınca notu sil
    card.querySelector('.note-card-del').addEventListener('click', () => {
      localStorage.removeItem(item.key);
      renderNotesDrawer();
    });

    notesListEl.appendChild(card);
  });
}

if (btnMyNotes && notesDrawer) {
  btnMyNotes.addEventListener('click', () => {
    const willOpen = !notesDrawer.classList.contains('open');
    notesDrawer.classList.toggle('open', willOpen);
    btnMyNotes.classList.toggle('active', willOpen);
    if (willOpen) renderNotesDrawer();
  });
}

if (btnCloseNotes && notesDrawer) {
  btnCloseNotes.addEventListener('click', () => {
    notesDrawer.classList.remove('open');
    if (btnMyNotes) btnMyNotes.classList.remove('active');
  });
}

// 14. ANA DÖNGÜ
function animate() {
  requestAnimationFrame(animate);

  if (isFocusing) {
    camera.position.lerp(targetCamPos, 0.08);
    controls.target.lerp(targetLookAt, 0.08);
    if (
      camera.position.distanceTo(targetCamPos) < 0.01 &&
      controls.target.distanceTo(targetLookAt) < 0.01
    ) {
      isFocusing = false;
    }
  }

  updateAnimations();
    updateThemeEffects();

  controls.update();
  renderer.render(scene, camera);
}
animate();
