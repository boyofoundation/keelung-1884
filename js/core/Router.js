// js/core/Router.js
import { eventBus } from './EventBus.js';

class Router {
  constructor() {
    this.currentView = 'home';
    this.views = ['home', 'faction', 'story', 'sandtable', 'archive', 'assessment'];
    this.isReady = false;
  }

  init() {
    // 綁定導覽列連結
    document.querySelectorAll('[data-route]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const route = btn.getAttribute('data-route');
        this.navigate(route);
      });
    });

    const syncFromUrl = () => {
      const route = window.location.hash.replace(/^#/, '') || 'home';
      this.navigate(this.views.includes(route) ? route : 'home', { updateHash: false });
    };

    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);

    // 監聽鍵盤快捷鍵 (例如 Esc 關閉彈窗或返回)
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        eventBus.emit('ui:closeModal');
      }
    });

    // 初始路由：允許複製 #archive / #story 等深連結後直接還原畫面。
    syncFromUrl();
    this.isReady = true;
  }

  navigate(viewName, { updateHash = true } = {}) {
    if (!this.views.includes(viewName)) {
      console.warn(`[Router] View "${viewName}" not found.`);
      return;
    }

    const previousView = this.currentView;
    this.currentView = viewName;

    // 切換 DOM 容器的 active 狀態
    this.views.forEach(v => {
      const container = document.getElementById(`view-${v}`);
      if (container) {
        if (v === viewName) {
          container.classList.add('view-active');
          container.setAttribute('aria-hidden', 'false');
        } else {
          container.classList.remove('view-active');
          container.setAttribute('aria-hidden', 'true');
        }
      }
    });

    // 更新導覽列高亮
    document.querySelectorAll('[data-route]').forEach(btn => {
      if (btn.getAttribute('data-route') === viewName) {
        btn.classList.add('nav-link-active');
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.classList.remove('nav-link-active');
        btn.removeAttribute('aria-current');
      }
    });

    if (updateHash && window.location.hash !== `#${viewName}`) {
      window.history.pushState({ view: viewName }, '', `#${viewName}`);
    }

    // 滾動至頂部
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });

    const heading = document.querySelector(`#view-${viewName} h1, #view-${viewName} h2`);
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
      requestAnimationFrame(() => heading.focus({ preventScroll: true }));
    }

    eventBus.emit('router:changed', { from: previousView, to: viewName });
  }

  getCurrentView() {
    return this.currentView;
  }
}

export const router = new Router();
