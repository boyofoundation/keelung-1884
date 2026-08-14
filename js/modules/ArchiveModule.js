// js/modules/ArchiveModule.js
import { eventBus } from '../core/EventBus.js';
import { store } from '../core/Store.js';
import { archivesData } from '../data/archivesData.js';

export class ArchiveModule {
  constructor() {
    this.container = document.getElementById('view-archive');
    this.currentCategory = 'all';
    this.searchQuery = '';
  }

  init() {
    if (!this.container) return;
    this.render();
    this.bindEvents();
    eventBus.on('ui:closeModal', () => this.closeDetailModal());
  }

  render() {
    this.container.innerHTML = `
      <div class="archive-view-wrapper">
        <header class="section-header">
          <span class="badge-tag">HISTORICAL ARCHIVES & RELICS</span>
          <h2 class="section-title">清法戰爭 1884・基隆歷史檔案館</h2>
          <p class="section-subtitle">探索珍貴一手歷史文獻、清廷奏折、外國隨軍日記、民間歌謠與出土文物，重構真實歷史脈絡。</p>
        </header>

        <!-- 篩選與搜尋列 -->
        <div class="archive-filter-bar">
          <div class="filter-categories" id="archive-category-buttons">
            <button type="button" class="btn-filter filter-active" data-category="all">全部史料 (${archivesData.length})</button>
            <button type="button" class="btn-filter" data-category="memorial">清廷奏摺</button>
            <button type="button" class="btn-filter" data-category="foreign_account">外商與法軍記錄</button>
            <button type="button" class="btn-filter" data-category="relic">戰場文物與遺構</button>
            <button type="button" class="btn-filter" data-category="folklore">民間歌謠與口述</button>
            <button type="button" class="btn-filter" data-category="indigenous">在地原住民族群</button>
          </div>

          <div class="search-box">
            <input type="text" id="archive-search-input" class="search-input" placeholder="🔍 搜尋史料標題、人物或關鍵字（如：焦土、孤拔、巴賽族）...">
          </div>
        </div>

        <!-- 史料卡片網格 -->
        <div class="archive-cards-grid" id="archive-cards-grid">
          <!-- 動態生成 -->
        </div>

        <!-- 史料詳情研讀彈窗 (Modal) -->
        <div class="modal-overlay" id="archive-detail-modal" role="dialog" aria-modal="true" aria-labelledby="modal-archive-title" aria-hidden="true">
          <div class="modal-card archive-detail-card" tabindex="-1">
            <div class="modal-header">
              <span class="modal-badge" id="modal-archive-badge">史料研讀</span>
              <h3 class="modal-title" id="modal-archive-title">史料標題</h3>
              <button type="button" class="btn-modal-close" id="btn-close-archive-modal" aria-label="關閉史料研讀">✕</button>
            </div>
            <div class="modal-body">
              <div class="modal-archive-img-box" id="modal-archive-img-box" role="button" tabindex="0" aria-label="放大查看史料配圖">
                <img src="" alt="文獻配圖" id="modal-archive-img" class="modal-archive-img">
              </div>

              <div class="archive-meta-row">
                <span class="meta-item">📅 歷史年代：<b id="modal-archive-date">1884</b></span>
                <span class="meta-item">✍️ 紀錄者：<b id="modal-archive-author">歷史考證</b></span>
                <span class="meta-item">🏛️ 出處典藏：<b id="modal-archive-source">檔案館</b></span>
              </div>

              <div class="archive-section">
                <h4 class="archive-sub">📜 原版一手文獻 / 歷史摘錄</h4>
                <div class="archive-quote-box" id="modal-archive-excerpt"></div>
              </div>

              <div class="archive-section">
                <h4 class="archive-sub">🔍 現代歷史學者解析與戰略評價</h4>
                <div class="archive-analysis-box" id="modal-archive-analysis"></div>
              </div>

              <div class="archive-tags-row" id="modal-archive-tags"></div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-primary" id="btn-done-archive-modal">關閉研讀</button>
            </div>
          </div>
        </div>
      </div>
    `;

    this.renderCards();
  }

  renderCards() {
    const grid = document.getElementById('archive-cards-grid');
    if (!grid) return;

    const filtered = archivesData.filter(item => {
      const matchCat = this.currentCategory === 'all' || item.category === this.currentCategory;
      const query = this.searchQuery.toLowerCase();
      const matchQuery = !query || 
        item.title.toLowerCase().includes(query) ||
        item.excerpt.toLowerCase().includes(query) ||
        item.analysis.toLowerCase().includes(query) ||
        item.author.toLowerCase().includes(query) ||
        (item.tags && item.tags.some(t => t.toLowerCase().includes(query)));
      return matchCat && matchQuery;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="no-results-box">
          <p>⚠️ 查無符合條件的歷史檔案，請嘗試其他關鍵字或篩選分類。</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(item => `
      <div class="archive-card" data-archive-id="${item.id}" role="button" tabindex="0" aria-label="研讀 ${item.title}">
        <div class="archive-thumb-box">
          <img src="${item.imagePath || 'assets/images/hero_keelung_1884.jpg'}" alt="${item.title}" class="archive-thumb-img" loading="lazy">
        </div>
        <div class="archive-card-header">
          <span class="archive-badge">${item.badge}</span>
          <span class="archive-date">${item.date}</span>
        </div>
        <h3 class="archive-title">${item.title}</h3>
        <p class="archive-author">作者／來源：${item.author}</p>
        <p class="archive-snippet">${item.excerpt.substring(0, 75)}...</p>
        <div class="archive-card-footer">
          <div class="tags-mini">
            ${(item.tags || []).slice(0, 2).map(t => `<span class="tag-chip">${t}</span>`).join('')}
          </div>
          <button class="btn btn-sm btn-outline btn-read-archive" data-archive-id="${item.id}">
            完整研讀 ➔
          </button>
        </div>
      </div>
    `).join('');
  }

  bindEvents() {
    // 篩選分類按鈕
    const catGroup = document.getElementById('archive-category-buttons');
    if (catGroup) {
      catGroup.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-filter');
        if (btn) {
          document.querySelectorAll('.btn-filter').forEach(b => b.classList.remove('filter-active'));
          btn.classList.add('filter-active');
          this.currentCategory = btn.getAttribute('data-category');
          this.renderCards();
          eventBus.emit('audio:playSfx', 'click');
        }
      });
    }

    // 搜尋框輸入
    const searchInput = document.getElementById('archive-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.trim();
        this.renderCards();
      });
    }

    // 點擊卡片開啟詳情彈窗
    const grid = document.getElementById('archive-cards-grid');
    if (grid) {
      grid.addEventListener('click', (e) => {
        const card = e.target.closest('.archive-card');
        if (card) {
          const id = card.getAttribute('data-archive-id');
          this.openDetailModal(id);
        }
      });
      grid.addEventListener('keydown', (e) => {
        const card = e.target.closest('.archive-card');
        if (card && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          this.openDetailModal(card.getAttribute('data-archive-id'));
        }
      });
    }

    // 彈窗關閉按鈕
    const btnClose = document.getElementById('btn-close-archive-modal');
    const btnDone = document.getElementById('btn-done-archive-modal');
    if (btnClose) btnClose.addEventListener('click', () => this.closeDetailModal());
    if (btnDone) btnDone.addEventListener('click', () => this.closeDetailModal());
  }

  openDetailModal(archiveId) {
    const item = archivesData.find(a => a.id === archiveId);
    if (!item) return;

    this.lastTrigger = document.activeElement;
    store.unlockArchive(archiveId);

    eventBus.emit('audio:playSfx', 'parchment');

    document.getElementById('modal-archive-badge').textContent = item.badge;
    document.getElementById('modal-archive-title').textContent = item.title;
    document.getElementById('modal-archive-date').textContent = item.date;
    document.getElementById('modal-archive-author').textContent = item.author;
    document.getElementById('modal-archive-source').textContent = item.source;
    document.getElementById('modal-archive-excerpt').textContent = item.excerpt;
    document.getElementById('modal-archive-analysis').textContent = item.analysis;

    const imgEl = document.getElementById('modal-archive-img');
    if (imgEl) {
      imgEl.src = item.imagePath || 'assets/images/hero_keelung_1884.jpg';
    }

    const tagsBox = document.getElementById('modal-archive-tags');
    tagsBox.innerHTML = (item.tags || []).map(t => `<span class="tag-chip"># ${t}</span>`).join('');

    const modal = document.getElementById('archive-detail-modal');
    modal.classList.add('modal-active');
    modal.setAttribute('aria-hidden', 'false');
    document.getElementById('btn-close-archive-modal')?.focus();
  }

  closeDetailModal() {
    const modal = document.getElementById('archive-detail-modal');
    modal.classList.remove('modal-active');
    modal.setAttribute('aria-hidden', 'true');
    this.lastTrigger?.focus?.();
    this.lastTrigger = null;
  }
}

export const archiveModule = new ArchiveModule();
