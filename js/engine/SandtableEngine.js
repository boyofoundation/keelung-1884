// js/engine/SandtableEngine.js
import { eventBus } from '../core/EventBus.js';
import { store } from '../core/Store.js';
import { mapPointsData, mapPhasesData } from '../data/mapPointsData.js';

export class SandtableEngine {
  constructor(canvasElement) {
    this.canvas = canvasElement;
    this.ctx = canvasElement.getContext('2d');
    this.width = canvasElement.width || 1000;
    this.height = canvasElement.height || 650;

    this.currentPhaseIndex = 0;
    this.hoveredPointId = null;
    this.selectedPointId = 'er_sha_wan';

    // 動畫與粒子系統
    this.animationFrameId = null;
    this.particles = [];
    this.cannonFires = [];
    this.waveOffset = 0;
    this.timeCounter = 0;
    this.isAnimating = false;

    this.initParticles();
    this.bindCanvasEvents();
    this.startAnimationLoop();
  }

  initParticles() {
    // 建立 120 顆基隆冬雨雨滴粒子
    this.particles = [];
    for (let i = 0; i < 120; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        speed: 4 + Math.random() * 5,
        length: 8 + Math.random() * 10,
        opacity: 0.15 + Math.random() * 0.35
      });
    }
  }

  bindCanvasEvents() {
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      const scaleY = this.canvas.height / rect.height;
      const mouseX = (e.clientX - rect.left) * scaleX;
      const mouseY = (e.clientY - rect.top) * scaleY;

      let found = null;
      for (const [id, pt] of Object.entries(mapPointsData)) {
        const dist = Math.hypot(mouseX - pt.coords.x, mouseY - pt.coords.y);
        if (dist < 28) {
          found = id;
          break;
        }
      }

      if (this.hoveredPointId !== found) {
        this.hoveredPointId = found;
        this.canvas.style.cursor = found ? 'pointer' : 'default';
        if (found) {
          eventBus.emit('audio:playSfx', 'click');
        }
      }
    });

    this.canvas.addEventListener('click', (e) => {
      if (this.hoveredPointId) {
        this.selectPoint(this.hoveredPointId);
        eventBus.emit('audio:playSfx', 'parchment');
      } else {
        // 點擊地圖產生艦砲轟鳴或探索特效
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.canvas.width / rect.width;
        const scaleY = this.canvas.height / rect.height;
        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;
        this.spawnCannonEffect(x, y);
        eventBus.emit('audio:playSfx', 'cannon');
        eventBus.emit('sandtable:cannonFired');
      }
    });

    // 監聽外部事件
    eventBus.on('sandtable:setPhase', (phaseId) => {
      const idx = mapPhasesData.findIndex(p => p.id === phaseId);
      if (idx !== -1) {
        this.currentPhaseIndex = idx;
      }
    });

    eventBus.on('sandtable:selectPoint', (pointId) => {
      this.selectPoint(pointId);
    });
  }

  selectPoint(pointId) {
    this.selectedPointId = pointId;
    store.setActiveMapPoint(pointId);
    eventBus.emit('sandtable:pointSelected', mapPointsData[pointId]);
  }

  spawnCannonEffect(x, y) {
    this.cannonFires.push({
      x,
      y,
      radius: 5,
      maxRadius: 45,
      opacity: 1.0,
      color: '#ffcc33'
    });
  }

  setPhase(index) {
    if (index >= 0 && index < mapPhasesData.length) {
      this.currentPhaseIndex = index;
      eventBus.emit('audio:playSfx', 'war_drum');
      eventBus.emit('sandtable:phaseChanged', mapPhasesData[index]);
    }
  }

  startAnimationLoop() {
    if (this.isAnimating) return;
    this.isAnimating = true;
    const loop = () => {
      if (!this.isAnimating) return;
      this.timeCounter++;
      this.waveOffset += 0.03;
      this.render();
      this.animationFrameId = requestAnimationFrame(loop);
    };
    loop();
  }

  stop() {
    this.isAnimating = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  start() {
    this.startAnimationLoop();
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const phase = mapPhasesData[this.currentPhaseIndex];

    ctx.clearRect(0, 0, w, h);

    // 1. 繪製基隆古地圖古樸仿羊皮紙底色
    ctx.fillStyle = '#f4ede2';
    ctx.fillRect(0, 0, w, h);

    // 2. 繪製海洋與基隆港灣水系
    this.drawOceanAndHarbor(ctx);

    // 3. 繪製等高線山脈與地形特徵 (獅球嶺、月眉山、山脈稜線)
    this.drawTopography(ctx);

    // 4. 繪製戰術防線與軍事推進箭頭 (依階段動態呈現)
    this.drawTacticalFrontlines(ctx, phase);

    // 5. 繪製地標據點與控制權旗標
    this.drawMapPoints(ctx, phase);

    // 6. 繪製動態特效 (砲擊火光煙霧、基隆冬雨粒子、經緯格線)
    this.drawEffects(ctx);

    // 7. 繪製地圖標題與羅盤圖騰
    this.drawMapDecorations(ctx, phase);
  }

  drawOceanAndHarbor(ctx) {
    // 海洋背景色 (深青灰古海色)
    ctx.save();
    ctx.fillStyle = '#6b8e9b';

    // 繪製基隆外海與港灣凹槽
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(this.width, 0);
    ctx.lineTo(this.width, 240);
    
    // 東北八斗子岬角
    ctx.quadraticCurveTo(880, 180, 840, 200);
    ctx.quadraticCurveTo(790, 250, 740, 240);

    // 社寮島海峽與大沙灣內海灣
    ctx.quadraticCurveTo(680, 290, 620, 310);
    ctx.quadraticCurveTo(560, 330, 520, 360); // 港底 (田寮河口)
    ctx.quadraticCurveTo(480, 380, 440, 340); // 內港西岸
    ctx.quadraticCurveTo(360, 300, 330, 260); // 仙洞岬角
    ctx.quadraticCurveTo(260, 220, 180, 260); // 白米甕方向
    ctx.quadraticCurveTo(80, 230, 0, 280);
    ctx.closePath();
    ctx.fill();

    // 繪製海浪等深線紋理
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 1.5;
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath();
      ctx.arc(520, 180, 90 + i * 40 + Math.sin(this.waveOffset + i) * 6, Math.PI * 0.1, Math.PI * 0.9);
      ctx.stroke();
    }

    // 繪製社寮島（和平島）獨立島嶼
    ctx.fillStyle = '#d5c4a1';
    ctx.strokeStyle = '#8c7b64';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(670, 145, 45, 32, Math.PI * 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 繪製外海法軍艦隊示意圖
    this.drawWarship(ctx, 480 + Math.sin(this.waveOffset * 0.5) * 8, 120, '法國主力旗艦 Bayard');
    this.drawWarship(ctx, 580 + Math.cos(this.waveOffset * 0.6) * 6, 90, '巡洋艦 La Galissonnière');

    ctx.restore();
  }

  drawWarship(ctx, x, y, label) {
    ctx.save();
    ctx.fillStyle = '#2c3e50';
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 1;

    // 船身
    ctx.beginPath();
    ctx.moveTo(x - 24, y);
    ctx.lineTo(x + 20, y);
    ctx.lineTo(x + 28, y - 6);
    ctx.lineTo(x - 20, y - 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 船桅與三色旗
    ctx.strokeStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(x - 4, y - 6);
    ctx.lineTo(x - 4, y - 22);
    ctx.moveTo(x + 10, y - 6);
    ctx.lineTo(x + 10, y - 20);
    ctx.stroke();

    // 法國國旗 (藍白紅)
    ctx.fillStyle = '#0f2c59';
    ctx.fillRect(x - 4, y - 22, 3, 5);
    ctx.fillStyle = '#fff';
    ctx.fillRect(x - 1, y - 22, 3, 5);
    ctx.fillStyle = '#c93b2b';
    ctx.fillRect(x + 2, y - 22, 3, 5);

    ctx.restore();
  }

  drawTopography(ctx) {
    ctx.save();

    // 繪製田寮河水系
    ctx.strokeStyle = '#5b8296';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(520, 360);
    ctx.quadraticCurveTo(560, 410, 620, 420);
    ctx.stroke();

    // 繪製基隆河河道（暖暖段）
    ctx.strokeStyle = '#4e758a';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(250, 620);
    ctx.quadraticCurveTo(380, 580, 480, 600);
    ctx.quadraticCurveTo(600, 620, 720, 590);
    ctx.stroke();

    // 繪製獅球嶺高地山勢 (陰影與等高暈染)
    const drawMountainRidge = (cx, cy, rx, ry, col) => {
      const grad = ctx.createRadialGradient(cx, cy, 5, cx, cy, rx);
      grad.addColorStop(0, col);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    };

    // 獅球嶺山脊
    drawMountainRidge(450, 480, 110, 65, 'rgba(112, 130, 84, 0.45)');
    // 月眉山山勢
    drawMountainRidge(660, 470, 120, 75, 'rgba(125, 110, 75, 0.5)');
    // 二沙灣山崖
    drawMountainRidge(580, 260, 70, 45, 'rgba(130, 140, 95, 0.4)');
    // 仙洞山丘
    drawMountainRidge(330, 270, 65, 45, 'rgba(120, 130, 90, 0.4)');

    // 標註基隆河文字
    ctx.fillStyle = '#34495e';
    ctx.font = 'italic 12px "Noto Serif TC", serif';
    ctx.fillText('〜 基隆河（暖暖天然防線） 〜', 390, 615);

    ctx.restore();
  }

  drawTacticalFrontlines(ctx, phase) {
    ctx.save();
    ctx.lineWidth = 2.5;

    if (phase.id === 'phase_1') {
      // 艦砲射擊弧線
      ctx.strokeStyle = 'rgba(217, 83, 79, 0.7)';
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(580, 90);
      ctx.quadraticCurveTo(620, 180, 580, 260); // 砲擊二沙灣
      ctx.moveTo(480, 120);
      ctx.quadraticCurveTo(550, 220, 630, 310); // 砲擊大沙灣
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (phase.id === 'phase_2') {
      // 八斗子焦土火光標誌
      ctx.fillStyle = 'rgba(230, 81, 0, 0.7)';
      ctx.beginPath();
      ctx.arc(800, 220, 28 + Math.sin(this.timeCounter * 0.1) * 4, 0, Math.PI * 2);
      ctx.fill();

      // 清軍後撤至獅球嶺箭頭
      ctx.strokeStyle = '#8c2520';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(520, 350);
      ctx.lineTo(450, 460);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (phase.id === 'phase_3') {
      // 獅球嶺清軍地營防線 (朱紅防禦實線)
      ctx.strokeStyle = '#8c2520';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(370, 470);
      ctx.lineTo(450, 480);
      ctx.lineTo(520, 475);
      ctx.stroke();

      // 泥濘游擊區域標示 (田寮港)
      ctx.fillStyle = 'rgba(107, 76, 53, 0.25)';
      ctx.beginPath();
      ctx.ellipse(560, 400, 45, 25, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (phase.id === 'phase_4') {
      // 月眉山激戰攻防箭頭
      ctx.strokeStyle = '#0f2c59'; // 法軍進攻箭頭
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(560, 370);
      ctx.lineTo(650, 460);
      ctx.stroke();

      // 清軍退守基隆河南岸防線
      ctx.strokeStyle = '#8c2520';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(340, 565);
      ctx.lineTo(460, 565);
      ctx.stroke();
    }

    ctx.restore();
  }

  drawMapPoints(ctx, phase) {
    for (const [id, pt] of Object.entries(mapPointsData)) {
      const isHovered = this.hoveredPointId === id;
      const isSelected = this.selectedPointId === id;

      // 判斷該點控制狀態
      let controlStatus = 'neutral';
      if (phase.qingControl.includes(id)) controlStatus = 'qing';
      if (phase.frenchControl.includes(id)) controlStatus = 'french';
      if (phase.contested.includes(id)) controlStatus = 'contested';

      ctx.save();
      const x = pt.coords.x;
      const y = pt.coords.y;

      // 若為交戰區，繪製脈衝波紋
      if (controlStatus === 'contested') {
        const pulseR = 20 + Math.sin(this.timeCounter * 0.1) * 8;
        ctx.strokeStyle = 'rgba(220, 53, 69, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, pulseR, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 繪製據點外環與底色
      let ringColor = '#8c7b64';
      let fillColor = '#fff';
      if (controlStatus === 'qing') {
        ringColor = '#8c2520';
        fillColor = '#fdf2f0';
      } else if (controlStatus === 'french') {
        ringColor = '#0f2c59';
        fillColor = '#eef3fa';
      } else if (controlStatus === 'contested') {
        ringColor = '#d9534f';
        fillColor = '#ffebee';
      }

      if (isSelected) {
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = '#d4af37'; // 金色選中高亮
      } else if (isHovered) {
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#c89d5c';
      } else {
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = ringColor;
      }

      ctx.fillStyle = fillColor;
      ctx.beginPath();
      ctx.arc(x, y, isHovered || isSelected ? 18 : 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 繪製據點圖示
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(pt.icon, x, y);

      // 繪製名稱標籤 (帶有仿古底框)
      ctx.font = isSelected ? 'bold 12px "Noto Serif TC", serif' : '11px "Noto Serif TC", serif';
      const textMetrics = ctx.measureText(pt.name);
      const tagWidth = textMetrics.width + 12;
      const tagHeight = 18;
      const tagY = y + 24;

      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
      ctx.strokeStyle = ringColor;
      ctx.lineWidth = 1;
      ctx.fillRect(x - tagWidth / 2, tagY - tagHeight / 2, tagWidth, tagHeight);
      ctx.strokeRect(x - tagWidth / 2, tagY - tagHeight / 2, tagWidth, tagHeight);

      ctx.fillStyle = '#222';
      ctx.fillText(pt.name, x, tagY);

      // 標註陣營角標
      let badgeText = '清';
      let badgeCol = '#8c2520';
      if (controlStatus === 'french') {
        badgeText = '法';
        badgeCol = '#0f2c59';
      } else if (controlStatus === 'contested') {
        badgeText = '爭';
        badgeCol = '#d9534f';
      }

      ctx.fillStyle = badgeCol;
      ctx.beginPath();
      ctx.arc(x + 12, y - 10, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 9px sans-serif';
      ctx.fillText(badgeText, x + 12, y - 10);

      ctx.restore();
    }
  }

  drawEffects(ctx) {
    ctx.save();

    // 1. 基隆冬雨粒子繪製
    ctx.strokeStyle = 'rgba(180, 205, 220, 0.4)';
    ctx.lineWidth = 1.2;
    for (const p of this.particles) {
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x + 3, p.y + p.length);
      ctx.stroke();

      p.y += p.speed;
      p.x += 1;
      if (p.y > this.height) {
        p.y = -10;
        p.x = Math.random() * this.width;
      }
    }

    // 2. 砲擊火光爆破粒子
    for (let i = this.cannonFires.length - 1; i >= 0; i--) {
      const c = this.cannonFires[i];
      ctx.fillStyle = `rgba(255, 200, 50, ${c.opacity})`;
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.radius, 0, Math.PI * 2);
      ctx.fill();

      // 外環白煙
      ctx.strokeStyle = `rgba(240, 240, 240, ${c.opacity * 0.7})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.radius * 1.4, 0, Math.PI * 2);
      ctx.stroke();

      c.radius += 2.2;
      c.opacity -= 0.04;
      if (c.opacity <= 0) {
        this.cannonFires.splice(i, 1);
      }
    }

    ctx.restore();
  }

  drawMapDecorations(ctx, phase) {
    ctx.save();

    // 繪製古地圖四角邊框與刻度
    ctx.strokeStyle = '#5c4a36';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, this.width - 12, this.height - 12);
    ctx.lineWidth = 1;
    ctx.strokeRect(10, 10, this.width - 20, this.height - 20);

    // 繪製左上角地圖標題與階段名牌
    ctx.fillStyle = 'rgba(254, 250, 242, 0.92)';
    ctx.strokeStyle = '#8c7b64';
    ctx.lineWidth = 1.5;
    ctx.fillRect(18, 18, 290, 80);
    ctx.strokeRect(18, 18, 290, 80);

    ctx.fillStyle = '#8c2520';
    ctx.font = 'bold 15px "Noto Serif TC", serif';
    ctx.textAlign = 'left';
    ctx.fillText('1884-1885 清法戰爭・基隆沙盤', 28, 42);

    ctx.fillStyle = '#0f2c59';
    ctx.font = 'bold 13px "Noto Serif TC", serif';
    ctx.fillText(phase.name, 28, 64);

    ctx.fillStyle = '#555';
    ctx.font = '11px sans-serif';
    ctx.fillText(`戰役日期：${phase.dateStr}`, 28, 84);

    // 繪製右上角古羅盤方向標 (North Compass)
    const compX = this.width - 48;
    const compY = 48;
    ctx.save();
    ctx.translate(compX, compY);
    ctx.strokeStyle = '#8c2520';
    ctx.fillStyle = '#8c2520';
    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.lineTo(6, 0);
    ctx.lineTo(-6, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#2c3e50';
    ctx.beginPath();
    ctx.moveTo(0, 22);
    ctx.lineTo(6, 0);
    ctx.lineTo(-6, 0);
    ctx.closePath();
    ctx.fill();

    ctx.font = 'bold 11px serif';
    ctx.textAlign = 'center';
    ctx.fillText('北', 0, -26);
    ctx.restore();

    ctx.restore();
  }
}
