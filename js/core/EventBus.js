// js/core/EventBus.js
/**
 * 簡易而強大的發布-訂閱事件總線 (Pub/Sub EventBus)
 * 用於解耦遊戲引擎、畫面路由、音效系統與資料模組之間的通訊
 */
class EventBus {
  constructor() {
    this.events = {};
  }

  /**
   * 訂閱事件
   * @param {string} event - 事件名稱
   * @param {Function} callback - 回呼函式
   */
  on(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
    return () => this.off(event, callback);
  }

  /**
   * 取消訂閱
   * @param {string} event - 事件名稱
   * @param {Function} callback - 回呼函式
   */
  off(event, callback) {
    if (!this.events[event]) return;
    this.events[event] = this.events[event].filter(cb => cb !== callback);
  }

  /**
   * 發布事件
   * @param {string} event - 事件名稱
   * @param {*} data - 傳遞資料
   */
  emit(event, data) {
    if (!this.events[event]) return;
    this.events[event].forEach(callback => {
      try {
        callback(data);
      } catch (err) {
        console.error(`[EventBus] Error executing listener for "${event}":`, err);
      }
    });
  }
}

export const eventBus = new EventBus();
