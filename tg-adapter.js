(function () {
  function hasTelegramWebApp() {
    return typeof window !== 'undefined' && window.Telegram && window.Telegram.WebApp;
  }

  async function defaultRewardedFlow() {
    // Fallback flow for local/dev runs when real ad provider is not connected.
    const accepted = window.confirm('Посмотреть рекламу и получить +2 жизни?');
    if (!accepted) return false;
    await new Promise((resolve) => setTimeout(resolve, 800));
    return true;
  }

  window.showTelegramRewardedAd = async function showTelegramRewardedAd() {
    // You can inject your real rewarded provider here:
    // window.__telegramRewardedProvider = async () => boolean
    if (typeof window.__telegramRewardedProvider === 'function') {
      try {
        const result = window.__telegramRewardedProvider();
        if (result && typeof result.then === 'function') {
          return await result;
        }
        return result !== false;
      } catch (err) {
        console.warn('Telegram rewarded provider failed:', err);
        return false;
      }
    }

    if (hasTelegramWebApp()) {
      const tg = window.Telegram.WebApp;
      if (typeof tg.HapticFeedback?.impactOccurred === 'function') {
        tg.HapticFeedback.impactOccurred('light');
      }
    }

    return await defaultRewardedFlow();
  };
})();
