// js/core/Router.js
import { eventBus } from './EventBus.js';

class Router {
  constructor() {
    this.currentView = 'home';
    this.views = ['home', 'faction', 'story', 'sandtable', 'archive', 'assessment'];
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

    // 監聽鍵盤快捷鍵 (例如 Esc 關閉彈窗或返回)
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        eventBus.emit('ui:closeModal');
      }
    });

    // 初始路由
    this.navigate('home');
  }

  navigate(viewName) {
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
      } else {
        btn.classList.remove('nav-link-active');
      }
    });

    // 滾動至頂部
    window.scrollTo({ top: 0, behavior: 'smooth' });

    eventBus.emit('router:changed', { from: previousView, to: viewName });
  }

  getCurrentView() {
    return this.currentView;
  }
}

export const router = new Router();
