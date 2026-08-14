// js/engine/Sandtable3DEngine.js
import * as THREE from '../libs/three.module.js';
import { OrbitControls } from '../libs/OrbitControls.js';
import { eventBus } from '../core/EventBus.js';
import { mapPointsData, mapPhasesData } from '../data/mapPointsData.js';

export class Sandtable3DEngine {
  constructor(container) {
    this.container = container;
    this.width = container.clientWidth || 960;
    this.height = container.clientHeight || 560;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.controls = null;
    this.clock = new THREE.Clock();

    // 狀態
    this.currentPhaseIndex = 0;
    this.isTourPlaying = false;
    this.tourProgress = 0;
    this.tourDuration = 12; // 秒
    this.tourSpeed = 1.0;
    this.rainEnabled = true;

    // 動畫物件群
    this.markersGroup = new THREE.Group();
    this.poiMeshList = [];
    this.shipsGroup = new THREE.Group();
    this.cannonballs = [];
    this.smokeParticles = [];
    this.rainSystem = null;
    this.waterMesh = null;
    this.animatedObjects = [];

    // Raycaster 點擊交互
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();

    // 相機過渡動畫
    this.targetCameraPos = null;
    this.targetLookAt = null;
    this.cameraLerpSpeed = 0.04;

    this.isDisposed = false;
    this.isPaused = false;
  }

  init() {
    this.setupScene();
    this.setupLights();
    this.createTerrain();
    this.createWater();
    this.createHistoricalStructures();
    this.createWarships();
    this.createTroopBases();
    this.createRainSystem();
    this.createPOIMarkers();
    this.setupInteractions();

    this.animate();
    console.log('[Sandtable3D] 3D Sandtable Engine initialized successfully.');
  }

  setupScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xdce7ee);
    this.scene.fog = new THREE.FogExp2(0xd6e2ea, 0.0035);

    this.camera = new THREE.PerspectiveCamera(45, this.width / this.height, 1, 2000);
    this.camera.position.set(0, 180, 260);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.container.innerHTML = '';
    this.container.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.05; // 禁止穿透地面
    this.controls.minDistance = 25;
    this.controls.maxDistance = 500;
    this.controls.target.set(0, 10, 0);

    this.scene.add(this.markersGroup);
    this.scene.add(this.shipsGroup);
  }

  setupLights() {
    // 太陽光 / 方向光
    const dirLight = new THREE.DirectionalLight(0xfffaed, 1.4);
    dirLight.position.set(150, 240, 120);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    dirLight.shadow.camera.near = 10;
    dirLight.shadow.camera.far = 600;
    const d = 220;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    dirLight.shadow.bias = -0.0005;
    this.scene.add(dirLight);

    // 環境光
    const hemiLight = new THREE.HemisphereLight(0xe8f0f8, 0x8c7c6a, 0.7);
    this.scene.add(hemiLight);

    const ambLight = new THREE.AmbientLight(0xffffff, 0.3);
    this.scene.add(ambLight);
  }

  createTerrain() {
    // 地形網格尺寸 400x400
    const terrainSize = 420;
    const segments = 120;
    const geo = new THREE.PlaneGeometry(terrainSize, terrainSize, segments, segments);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    const colors = [];
    const colorRock = new THREE.Color(0x6e6b63);
    const colorGrass = new THREE.Color(0x3e5635);
    const colorForest = new THREE.Color(0x273b22);
    const colorSand = new THREE.Color(0xc7b593);
    const colorMud = new THREE.Color(0x4a3c2e);

    // 建立 1884 基隆地形高度函數
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);

      let h = 0;

      // 1. 基隆港水域（中心偏北區為凹入海灣）
      const harborDist = Math.hypot(x - 10, z + 30);
      const isHarbor = (x > -80 && x < 70 && z > -160 && z < 10);

      // 2. 南方獅球嶺山脈 (Z: 40 ~ 160)
      const distShiqiu = Math.hypot(x + 20, z - 80);
      if (distShiqiu < 90) {
        h += Math.cos(distShiqiu / 90 * Math.PI / 2) * 38;
      }

      // 3. 東南方月眉山 (X: 80, Z: 60)
      const distYuemei = Math.hypot(x - 90, z - 65);
      if (distYuemei < 80) {
        h += Math.cos(distYuemei / 80 * Math.PI / 2) * 36;
      }

      // 4. 東方二沙灣砲台海崖 (X: 45, Z: -40)
      const distErsha = Math.hypot(x - 45, z + 40);
      if (distErsha < 60) {
        h += Math.cos(distErsha / 60 * Math.PI / 2) * 28;
      }

      // 5. 西岸仙洞山體 (X: -75, Z: -35)
      const distXiandong = Math.hypot(x + 75, z + 35);
      if (distXiandong < 55) {
        h += Math.cos(distXiandong / 55 * Math.PI / 2) * 25;
      }

      // 6. 東北八斗子岬角 (X: 130, Z: -70)
      const distBadouzi = Math.hypot(x - 130, z + 70);
      if (distBadouzi < 50) {
        h += Math.cos(distBadouzi / 50 * Math.PI / 2) * 22;
      }

      // 7. 北方社寮島（和平島）(X: 55, Z: -120)
      const distSheliao = Math.hypot(x - 55, z + 120);
      if (distSheliao < 45) {
        h += Math.cos(distSheliao / 45 * Math.PI / 2) * 16;
      }

      // 港灣水體挖深
      if (isHarbor) {
        h -= 18;
      } else if (z < -80 && Math.abs(x) < 100) {
        h -= 14;
      }

      // 自然起伏雜訊
      h += Math.sin(x * 0.06) * Math.cos(z * 0.06) * 3;
      h += Math.sin(x * 0.12 + z * 0.1) * 1.5;

      // 限制最低高度
      if (h < -8) h = -8;
      pos.setY(i, h);

      // 頂點色彩指派
      const vColor = new THREE.Color();
      if (h <= 0) {
        vColor.lerpColors(colorSand, colorMud, 0.4);
      } else if (h < 6) {
        vColor.lerpColors(colorSand, colorGrass, h / 6);
      } else if (h < 22) {
        vColor.lerpColors(colorGrass, colorForest, (h - 6) / 16);
      } else {
        vColor.lerpColors(colorForest, colorRock, (h - 22) / 16);
      }

      colors.push(vColor.r, vColor.g, vColor.b);
    }

    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.85,
      metalness: 0.05,
      flatShading: true
    });

    const terrainMesh = new THREE.Mesh(geo, mat);
    terrainMesh.receiveShadow = true;
    terrainMesh.castShadow = true;
    this.scene.add(terrainMesh);

    // 生成植被山林散落物
    this.createVegetation();
  }

  createWater() {
    const waterGeo = new THREE.PlaneGeometry(420, 420, 40, 40);
    waterGeo.rotateX(-Math.PI / 2);

    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x224c6d,
      roughness: 0.1,
      metalness: 0.8,
      transparent: true,
      opacity: 0.85
    });

    this.waterMesh = new THREE.Mesh(waterGeo, waterMat);
    this.waterMesh.position.y = -0.8;
    this.waterMesh.receiveShadow = true;
    this.scene.add(this.waterMesh);
  }

  createVegetation() {
    const treeGeo = new THREE.ConeGeometry(2, 5, 5);
    const trunkGeo = new THREE.CylinderGeometry(0.5, 0.6, 2, 4);
    const treeMat = new THREE.MeshStandardMaterial({ color: 0x1e3f1e, roughness: 0.9 });
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3d271d });

    const singleTree = new THREE.Group();
    const foliage = new THREE.Mesh(treeGeo, treeMat);
    foliage.position.y = 3.5;
    foliage.castShadow = true;
    const trunk = new THREE.Mesh(trunkGeo, trunkMat);
    trunk.position.y = 1;
    singleTree.add(trunk);
    singleTree.add(foliage);

    // 隨機在獅球嶺與月眉山嶺生成樹木群
    const treeInstances = new THREE.Group();
    for (let i = 0; i < 160; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = 30 + Math.random() * 120;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r + 40; // 偏南山區

      if (z > -10) { // 避開海港
        const tree = singleTree.clone();
        const scale = 0.6 + Math.random() * 0.8;
        tree.scale.set(scale, scale, scale);
        tree.position.set(x, this.getTerrainHeight(x, z), z);
        treeInstances.add(tree);
      }
    }
    this.scene.add(treeInstances);
  }

  getTerrainHeight(x, z) {
    let h = 0;
    const distShiqiu = Math.hypot(x + 20, z - 80);
    if (distShiqiu < 90) h += Math.cos(distShiqiu / 90 * Math.PI / 2) * 38;
    const distYuemei = Math.hypot(x - 90, z - 65);
    if (distYuemei < 80) h += Math.cos(distYuemei / 80 * Math.PI / 2) * 36;
    const distErsha = Math.hypot(x - 45, z + 40);
    if (distErsha < 60) h += Math.cos(distErsha / 60 * Math.PI / 2) * 28;
    const distXiandong = Math.hypot(x + 75, z + 35);
    if (distXiandong < 55) h += Math.cos(distXiandong / 55 * Math.PI / 2) * 25;
    const distBadouzi = Math.hypot(x - 130, z + 70);
    if (distBadouzi < 50) h += Math.cos(distBadouzi / 50 * Math.PI / 2) * 22;
    const distSheliao = Math.hypot(x - 55, z + 120);
    if (distSheliao < 45) h += Math.cos(distSheliao / 45 * Math.PI / 2) * 16;
    return Math.max(0, h);
  }

  createHistoricalStructures() {
    // 1. 二沙灣砲台（海門天險）石砌城壘與克虜伯古砲
    const ershaGroup = new THREE.Group();
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x8a7f72, roughness: 0.8 });
    const fortBase = new THREE.Mesh(new THREE.BoxGeometry(16, 4, 12), wallMat);
    fortBase.castShadow = true;
    fortBase.receiveShadow = true;
    ershaGroup.add(fortBase);

    // 城門拱頂
    const archMat = new THREE.MeshStandardMaterial({ color: 0x5a2420 });
    const arch = new THREE.Mesh(new THREE.BoxGeometry(6, 3, 2), archMat);
    arch.position.set(0, 3, 5);
    ershaGroup.add(arch);

    // 砲台大砲
    const cannonGroup = this.buildCannonModel();
    cannonGroup.position.set(0, 2.5, -2);
    cannonGroup.rotation.y = -Math.PI / 3; // 指向外海
    ershaGroup.add(cannonGroup);

    ershaGroup.position.set(45, 27, -40);
    this.scene.add(ershaGroup);

    // 2. 獅球嶺「地營」戰壕與清軍營壘
    const shiqiuGroup = new THREE.Group();
    const logMat = new THREE.MeshStandardMaterial({ color: 0x4a3525, roughness: 0.9 });
    for (let i = -3; i <= 3; i++) {
      const log = new THREE.Mesh(new THREE.BoxGeometry(18, 2, 1.5), logMat);
      log.position.set(0, 1, i * 4);
      log.castShadow = true;
      shiqiuGroup.add(log);
    }
    // 大清龍旗插於獅球嶺頂
    const flagGroup = this.buildFlagModel('qing');
    flagGroup.position.set(2, 3, 0);
    shiqiuGroup.add(flagGroup);

    shiqiuGroup.position.set(-20, 36, 80);
    this.scene.add(shiqiuGroup);

    // 3. 八斗子煤礦（清國井）蒸氣礦塔
    const badouziGroup = new THREE.Group();
    const towerMat = new THREE.MeshStandardMaterial({ color: 0x3d3d3d, metalness: 0.5, roughness: 0.6 });
    const shaftTower = new THREE.Mesh(new THREE.CylinderGeometry(2, 3, 10, 6), towerMat);
    shaftTower.position.y = 5;
    shaftTower.castShadow = true;
    badouziGroup.add(shaftTower);

    // 煙囪
    const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1, 14, 8), new THREE.MeshStandardMaterial({ color: 0x222222 }));
    chimney.position.set(4, 7, 0);
    badouziGroup.add(chimney);

    badouziGroup.position.set(130, 20, -70);
    this.scene.add(badouziGroup);
    this.badouziGroup = badouziGroup;

    // 4. 仙洞海蝕洞窟
    const caveGroup = new THREE.Group();
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x54524c, roughness: 0.9 });
    const caveArch = new THREE.Mesh(new THREE.TorusGeometry(5, 3, 6, 8, Math.PI), rockMat);
    caveArch.position.set(0, 4, 0);
    caveArch.rotation.y = Math.PI / 2;
    caveGroup.add(caveArch);
    caveGroup.position.set(-75, 23, -35);
    this.scene.add(caveGroup);
  }

  buildCannonModel() {
    const group = new THREE.Group();
    const cannonMat = new THREE.MeshStandardMaterial({ color: 0x1c1c1c, metalness: 0.8, roughness: 0.3 });
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.9, 6, 8), cannonMat);
    barrel.rotation.x = Math.PI / 2.2;
    barrel.position.set(0, 1.2, 2);
    barrel.castShadow = true;
    group.add(barrel);

    const carriageMat = new THREE.MeshStandardMaterial({ color: 0x5c4033 });
    const carriage = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.5, 3.5), carriageMat);
    carriage.position.set(0, 0.75, 0);
    carriage.castShadow = true;
    group.add(carriage);

    return group;
  }

  buildFlagModel(type) {
    const group = new THREE.Group();
    // 旗桿
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.15, 8, 6),
      new THREE.MeshStandardMaterial({ color: 0x8b5a2b })
    );
    pole.position.y = 4;
    group.add(pole);

    // 旗面
    const flagGeo = new THREE.PlaneGeometry(3.5, 2.2, 4, 2);
    flagGeo.translate(1.75, 0, 0);
    let flagColor = (type === 'qing') ? 0xd4af37 : 0x0f2c59;
    const flagMat = new THREE.MeshStandardMaterial({
      color: flagColor,
      side: THREE.DoubleSide,
      roughness: 0.6
    });
    const flag = new THREE.Mesh(flagGeo, flagMat);
    flag.position.set(0, 6.8, 0);
    group.add(flag);

    // 旗幟飄揚動畫
    this.animatedObjects.push({
      update: (time) => {
        const v = flagGeo.attributes.position;
        for (let i = 0; i < v.count; i++) {
          const vx = v.getX(i);
          v.setZ(i, Math.sin(time * 6 + vx * 2) * 0.3 * (vx / 3.5));
        }
        v.needsUpdate = true;
      }
    });

    return group;
  }

  createWarships() {
    // 建立 1884 法軍遠東艦隊鐵甲旗艦（Bayard 號與 La Galissonnière 號）
    const ship1 = this.buildIroncladShip('Bayard (法軍旗艦)');
    ship1.position.set(-30, 0, -110);
    ship1.rotation.y = Math.PI / 4;
    this.shipsGroup.add(ship1);

    const ship2 = this.buildIroncladShip('La Galissonnière');
    ship2.position.set(20, 0, -135);
    ship2.rotation.y = Math.PI / 6;
    this.shipsGroup.add(ship2);

    const ship3 = this.buildIroncladShip('Triomphante');
    ship3.position.set(-65, 0, -145);
    ship3.rotation.y = Math.PI / 3;
    this.shipsGroup.add(ship3);

    this.frenchShips = [ship1, ship2, ship3];
  }

  buildIroncladShip(name) {
    const ship = new THREE.Group();

    // 1. 黑色鐵甲艦船體
    const hullMat = new THREE.MeshStandardMaterial({ color: 0x1f2329, metalness: 0.6, roughness: 0.4 });
    const hullGeo = new THREE.BoxGeometry(8, 5, 28);
    const hull = new THREE.Mesh(hullGeo, hullMat);
    hull.position.y = 1.5;
    hull.castShadow = true;
    ship.add(hull);

    // 艦首撞角 (Ram bow)
    const bowGeo = new THREE.ConeGeometry(4, 8, 4);
    const bow = new THREE.Mesh(bowGeo, hullMat);
    bow.rotation.x = -Math.PI / 2;
    bow.position.set(0, 1.5, 17);
    bow.castShadow = true;
    ship.add(bow);

    // 2. 蒸汽雙煙囪
    const chimneyMat = new THREE.MeshStandardMaterial({ color: 0xc93b2b });
    const chimney1 = new THREE.Mesh(new THREE.CylinderGeometry(1, 1.2, 7, 8), chimneyMat);
    chimney1.position.set(0, 6, 2);
    chimney1.castShadow = true;
    ship.add(chimney1);

    const chimney2 = new THREE.Mesh(new THREE.CylinderGeometry(1, 1.2, 7, 8), chimneyMat);
    chimney2.position.set(0, 6, -5);
    chimney2.castShadow = true;
    ship.add(chimney2);

    // 3. 雙聯旋轉重砲塔
    const turretMat = new THREE.MeshStandardMaterial({ color: 0x2d3139, metalness: 0.7 });
    const turret = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.8, 2, 10), turretMat);
    turret.position.set(0, 4.5, 9);
    ship.add(turret);

    const gunBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.4, 0.5, 6, 8),
      new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.9 })
    );
    gunBarrel.rotation.x = Math.PI / 2.1;
    gunBarrel.position.set(0, 5, 12);
    ship.add(gunBarrel);

    // 4. 桅杆與法國三色旗
    const mast = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.3, 14, 6),
      new THREE.MeshStandardMaterial({ color: 0x8b5a2b })
    );
    mast.position.set(0, 9, -10);
    ship.add(mast);

    const flag = this.buildFlagModel('france');
    flag.position.set(0, 8, -10);
    flag.scale.set(0.7, 0.7, 0.7);
    ship.add(flag);

    // 船隻微幅海浪起伏搖晃
    this.animatedObjects.push({
      update: (time) => {
        ship.position.y = Math.sin(time * 1.5 + ship.position.x) * 0.4;
        ship.rotation.z = Math.sin(time * 1.2 + ship.position.z) * 0.02;
        ship.rotation.x = Math.cos(time * 1.0 + ship.position.x) * 0.015;
      }
    });

    return ship;
  }

  createTroopBases() {
    // 暖暖基隆河南岸防線
    const nuannuanGroup = new THREE.Group();
    const qingTentMat = new THREE.MeshStandardMaterial({ color: 0x8c2520 });
    for (let i = 0; i < 4; i++) {
      const tent = new THREE.Mesh(new THREE.ConeGeometry(2.5, 3, 4), qingTentMat);
      tent.position.set(i * 5 - 8, 1.5, (i % 2) * 4);
      tent.castShadow = true;
      nuannuanGroup.add(tent);
    }
    nuannuanGroup.position.set(-60, this.getTerrainHeight(-60, 140), 140);
    this.scene.add(nuannuanGroup);
  }

  createRainSystem() {
    const rainCount = 2500;
    const rainGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(rainCount * 3);

    for (let i = 0; i < rainCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 350;
      positions[i + 1] = Math.random() * 180 + 10;
      positions[i + 2] = (Math.random() - 0.5) * 350;
    }

    rainGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const rainMat = new THREE.PointsMaterial({
      color: 0xa8c4d8,
      size: 1.4,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });

    this.rainSystem = new THREE.Points(rainGeo, rainMat);
    this.scene.add(this.rainSystem);

    this.animatedObjects.push({
      update: (time, delta) => {
        if (!this.rainEnabled) {
          this.rainSystem.visible = false;
          return;
        }
        this.rainSystem.visible = true;
        const pos = this.rainSystem.geometry.attributes.position;
        for (let i = 1; i < pos.count * 3; i += 3) {
          pos.array[i] -= 120 * delta; // 雨滴落下速度
          pos.array[i - 1] -= 25 * delta; // 風向微斜
          if (pos.array[i] < 0) {
            pos.array[i] = 180;
            pos.array[i - 1] = (Math.random() - 0.5) * 350;
          }
        }
        pos.needsUpdate = true;
      }
    });
  }

  createPOIMarkers() {
    // 建立 9 大據點 3D 浮空互動標籤
    const coordsMap = {
      er_sha_wan: { x: 45, z: -40, y: 32 },
      da_sha_wan: { x: 65, z: -20, y: 15 },
      xian_dong: { x: -75, z: -35, y: 28 },
      she_liao_dao: { x: 55, z: -120, y: 20 },
      ba_dou_zi: { x: 130, z: -70, y: 26 },
      shi_qiu_ling: { x: -20, z: 80, y: 42 },
      tian_liao_gang: { x: 30, z: 30, y: 16 },
      yue_mei_shan: { x: 90, z: 65, y: 40 },
      nan_nuan: { x: -60, z: 140, y: 24 }
    };

    for (const [id, pt] of Object.entries(mapPointsData)) {
      const coord = coordsMap[id] || { x: 0, z: 0, y: 20 };

      const markerGroup = new THREE.Group();
      markerGroup.position.set(coord.x, coord.y, coord.z);
      markerGroup.userData = { poiId: id, poiData: pt };

      // 1. 光環底座 (Pulsing ring)
      const ringGeo = new THREE.RingGeometry(2.5, 3.2, 16);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xc89d5c,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      markerGroup.add(ring);

      // 2. 懸浮菱形標記 (Floating diamond)
      const diamondGeo = new THREE.OctahedronGeometry(2.2, 0);
      const diamondMat = new THREE.MeshStandardMaterial({
        color: 0x8c2520,
        emissive: 0x4a120e,
        roughness: 0.2,
        metalness: 0.8
      });
      const diamond = new THREE.Mesh(diamondGeo, diamondMat);
      diamond.position.y = 4;
      markerGroup.add(diamond);

      // 3. 3D 文字標籤 (Canvas Texture Sprite)
      const sprite = this.createPOISprite(pt.name, pt.icon);
      sprite.position.y = 8.5;
      markerGroup.add(sprite);

      this.markersGroup.add(markerGroup);
      this.poiMeshList.push(markerGroup);

      // 菱形自轉與上下懸浮
      this.animatedObjects.push({
        update: (time) => {
          diamond.rotation.y = time * 2;
          diamond.position.y = 4 + Math.sin(time * 3 + coord.x) * 0.6;
          ring.scale.setScalar(1 + Math.sin(time * 4) * 0.15);
        }
      });
    }
  }

  createPOISprite(name, icon) {
    const canvas = document.createElement('canvas');
    canvas.width = 320;
    canvas.height = 80;
    const ctx = canvas.getContext('2d');

    // 背景藥丸框
    ctx.fillStyle = 'rgba(26, 28, 35, 0.88)';
    ctx.strokeStyle = '#c89d5c';
    ctx.lineWidth = 4;
    ctx.roundRect(6, 6, 308, 68, 20);
    ctx.fill();
    ctx.stroke();

    // 文字
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 26px "Noto Serif TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${icon} ${name}`, 160, 40);

    const texture = new THREE.CanvasTexture(canvas);
    const spriteMat = new THREE.SpriteMaterial({ map: texture, depthTest: false });
    const sprite = new THREE.Sprite(spriteMat);
    sprite.scale.set(16, 4, 1);
    return sprite;
  }

  setupInteractions() {
    const canvas = this.renderer.domElement;

    // 點擊據點
    canvas.addEventListener('pointerdown', (e) => {
      const rect = canvas.getBoundingClientRect();
      this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.mouse, this.camera);
      const intersects = this.raycaster.intersectObjects(this.markersGroup.children, true);

      if (intersects.length > 0) {
        let obj = intersects[0].object;
        while (obj && !obj.userData.poiId && obj.parent) {
          obj = obj.parent;
        }
        if (obj && obj.userData.poiId) {
          this.selectPOI(obj.userData.poiId);
          eventBus.emit('audio:playSfx', 'click');
        }
      }
    });

    // 雙擊發射艦砲特效 (Playful Sandbox Interaction)
    canvas.addEventListener('dblclick', (e) => {
      this.triggerNavalBombardment();
    });

    // 視窗大小自適應
    window.addEventListener('resize', () => this.onResize());
  }

  selectPOI(poiId) {
    const pt = mapPointsData[poiId];
    if (!pt) return;

    eventBus.emit('sandtable:pointSelected', pt);

    // 尋找對應 3D 座標並平滑推移相機
    const marker = this.poiMeshList.find(m => m.userData.poiId === poiId);
    if (marker) {
      const pos = marker.position;
      this.flyCameraTo(
        new THREE.Vector3(pos.x, pos.y + 25, pos.z + 45),
        new THREE.Vector3(pos.x, pos.y, pos.z),
        1.5
      );
    }
  }

  flyCameraTo(targetPos, targetLookAt, duration = 1.2) {
    this.targetCameraPos = targetPos;
    this.targetLookAt = targetLookAt;
    this.isTourPlaying = false; // 手動切換打斷自動導覽
  }

  triggerNavalBombardment() {
    eventBus.emit('audio:playSfx', 'cannon');
    eventBus.emit('sandtable:cannonFired');

    // 法艦砲口火光與砲彈軌跡
    if (this.frenchShips && this.frenchShips.length > 0) {
      const ship = this.frenchShips[0];
      const startPos = ship.position.clone().add(new THREE.Vector3(0, 5, 10));
      const endPos = new THREE.Vector3(45, 27, -40); // 砲擊二沙灣

      this.createCannonballTrajectory(startPos, endPos);
    }
  }

  createCannonballTrajectory(start, end) {
    const ballGeo = new THREE.SphereGeometry(0.8, 8, 8);
    const ballMat = new THREE.MeshBasicMaterial({ color: 0xffaa00 });
    const ball = new THREE.Mesh(ballGeo, ballMat);
    ball.position.copy(start);
    this.scene.add(ball);

    let progress = 0;
    const anim = {
      update: (time, delta) => {
        progress += delta * 1.5;
        if (progress >= 1) {
          this.scene.remove(ball);
          this.createImpactExplosion(end);
          const idx = this.animatedObjects.indexOf(anim);
          if (idx > -1) this.animatedObjects.splice(idx, 1);
        } else {
          // 拋物線插值
          ball.position.lerpVectors(start, end, progress);
          ball.position.y += Math.sin(progress * Math.PI) * 20;
        }
      }
    };
    this.animatedObjects.push(anim);
  }

  createImpactExplosion(pos) {
    // 爆炸火光球體
    const flashGeo = new THREE.SphereGeometry(4, 12, 12);
    const flashMat = new THREE.MeshBasicMaterial({ color: 0xffdd44, transparent: true, opacity: 1 });
    const flash = new THREE.Mesh(flashGeo, flashMat);
    flash.position.copy(pos);
    this.scene.add(flash);

    let flashLife = 0;
    const flashAnim = {
      update: (time, delta) => {
        flashLife += delta * 4;
        flash.scale.setScalar(1 + flashLife * 2);
        flashMat.opacity = Math.max(0, 1 - flashLife);
        if (flashLife >= 1) {
          this.scene.remove(flash);
          const idx = this.animatedObjects.indexOf(flashAnim);
          if (idx > -1) this.animatedObjects.splice(idx, 1);
        }
      }
    };
    this.animatedObjects.push(flashAnim);
  }

  // 設定戰事階段並依據史實配置 3D 模型陣營光彩
  setPhase(phaseIndex) {
    this.currentPhaseIndex = phaseIndex;
    const phase = mapPhasesData[phaseIndex];
    if (!phase) return;

    // 更新各據點光環色彩
    this.poiMeshList.forEach(m => {
      const id = m.userData.poiId;
      const diamond = m.children[1];
      const ring = m.children[0];

      if (phase.qingControl.includes(id)) {
        diamond.material.color.setHex(0x8c2520); // 清軍紅
        diamond.material.emissive.setHex(0x3a0805);
        ring.material.color.setHex(0x8c2520);
      } else if (phase.frenchControl.includes(id)) {
        diamond.material.color.setHex(0x0f2c59); // 法軍藍
        diamond.material.emissive.setHex(0x051329);
        ring.material.color.setHex(0x0f2c59);
      } else if (phase.contested.includes(id)) {
        diamond.material.color.setHex(0xd9534f); // 爭奪紅
        diamond.material.emissive.setHex(0x5a1816);
        ring.material.color.setHex(0xd9534f);
      }
    });

    // 自動聚焦到該階段的焦點據點
    this.focusPhaseCamera(phaseIndex);
  }

  focusPhaseCamera(phaseIndex) {
    const viewpoints = [
      // Phase 1: 砲火初臨 - 俯瞰港口大沙灣與二沙灣
      { pos: new THREE.Vector3(10, 80, -180), look: new THREE.Vector3(45, 20, -40) },
      // Phase 2: 八斗子焦土與登陸 - 聚焦八斗子與獅球嶺
      { pos: new THREE.Vector3(140, 65, 30), look: new THREE.Vector3(130, 20, -70) },
      // Phase 3: 雨夜對峙 - 聚焦獅球嶺地營戰壕
      { pos: new THREE.Vector3(-20, 60, 160), look: new THREE.Vector3(-20, 36, 80) },
      // Phase 4: 月眉山血戰 - 聚焦月眉山與暖暖防線
      { pos: new THREE.Vector3(130, 80, 120), look: new THREE.Vector3(90, 40, 65) },
      // Phase 5: 終局與撤軍 - 基隆港和平全景
      { pos: new THREE.Vector3(0, 160, 240), look: new THREE.Vector3(0, 10, 0) }
    ];

    const vp = viewpoints[phaseIndex] || viewpoints[0];
    this.flyCameraTo(vp.pos, vp.look);
  }

  // 啟動 / 暫停 3D 自動動態導覽 (Cinematic Flyover Tour)
  toggleTour() {
    this.isTourPlaying = !this.isTourPlaying;
    if (this.isTourPlaying) {
      this.tourProgress = 0;
      eventBus.emit('audio:playSfx', 'drum');
    }
    return this.isTourPlaying;
  }

  updateTour(delta) {
    if (!this.isTourPlaying) return;

    this.tourProgress += (delta / this.tourDuration) * this.tourSpeed;
    if (this.tourProgress >= 1) {
      this.tourProgress = 0;
      // 自動切換到下一個歷史階段
      const nextPhase = (this.currentPhaseIndex + 1) % mapPhasesData.length;
      eventBus.emit('sandtable:phaseChanged', nextPhase);
    }

    // 圓滑航線插值 (Catmull-Rom Spline Waypoints)
    const t = this.tourProgress * Math.PI * 2;
    const radiusX = 160;
    const radiusZ = 180;

    const camX = Math.sin(t) * radiusX;
    const camZ = Math.cos(t) * radiusZ;
    const camY = 70 + Math.sin(t * 2) * 35;

    this.camera.position.set(camX, camY, camZ);
    this.controls.target.set(Math.sin(t) * 20, 15, Math.cos(t) * 20);
    this.controls.update();
  }

  toggleRain(enabled) {
    this.rainEnabled = enabled !== undefined ? enabled : !this.rainEnabled;
    return this.rainEnabled;
  }

  onResize() {
    if (!this.container || this.isDisposed) return;
    this.width = this.container.clientWidth || 960;
    this.height = this.container.clientHeight || 560;

    if (this.camera && this.renderer) {
      this.camera.aspect = this.width / this.height;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(this.width, this.height);
    }
  }

  animate() {
    if (this.isDisposed || this.isPaused) return;

    requestAnimationFrame(() => this.animate());

    const delta = this.clock.getDelta();
    const time = this.clock.getElapsedTime();

    // 更新動畫物件群（旗幟飄動、雨滴、船隻起伏）
    this.animatedObjects.forEach(obj => obj.update(time, delta));

    // 相機平滑推移過渡
    if (this.targetCameraPos && this.targetLookAt && !this.isTourPlaying) {
      this.camera.position.lerp(this.targetCameraPos, this.cameraLerpSpeed);
      this.controls.target.lerp(this.targetLookAt, this.cameraLerpSpeed);

      if (this.camera.position.distanceTo(this.targetCameraPos) < 1.0) {
        this.targetCameraPos = null;
        this.targetLookAt = null;
      }
    }

    // 動態導覽航線更新
    if (this.isTourPlaying) {
      this.updateTour(delta);
    } else {
      this.controls.update();
    }

    this.renderer.render(this.scene, this.camera);
  }

  pause() {
    this.isPaused = true;
  }

  resume() {
    if (this.isDisposed || !this.isPaused) return;
    this.isPaused = false;
    this.animate();
  }

  dispose() {
    this.isDisposed = true;
    this.isPaused = true;
    if (this.renderer) {
      this.renderer.dispose();
    }
  }
}
