(() => {
  /*
   * AccountSwitcher Experimental for Endcord Android (Vendetta/Revenge plugin)
   * Independent adaptation of the native UI unlock approach in
   * Easy Experiments / account-switcher.ts by cocobo1:
   * https://github.com/Valenced/valenced-community-plugins
   * Modified: 2026-12-05. GPL-3.0-or-later; see LICENSE.
   * Does not read tokens, passwords, or messages; no network requests.
   * Cannot recreate a Discord feature which has been removed.
   */
  const undo = [];
  let store = null;
  let oldDescriptor = undefined;
  let patchedStore = false;

  function notifyChange(target) {
    try { if (typeof target?.emitChange === "function") target.emitChange(); }
    catch (_) { /* Some store implementations do not support emitChange */ }
  }

  function reset() {
    while (undo.length) {
      try { undo.pop()(); } catch (_) { /* Do not block other cleanup */ }
    }
    if (patchedStore && store) {
      try {
        if (oldDescriptor) {
          Object.defineProperty(store, "canUseMultiAccountNotifications", oldDescriptor);
        } else {
          delete store.canUseMultiAccountNotifications;
        }
      } catch (_) { /* Store may have been replaced after update */ }
      notifyChange(store);
    }
    store = null;
    oldDescriptor = undefined;
    patchedStore = false;
  }

  return {
    onLoad() {
      reset();
      const api = typeof vendetta !== "undefined" ? vendetta : globalThis.vendetta;
      if (!api?.metro?.findByProps || !api?.patcher?.after) {
        throw new Error("Este Endcord nao expoe a API Vendetta necessaria.");
      }

      const permission = api.metro.findByProps("getCanUseMultiAccountMobile");
      if (typeof permission?.getCanUseMultiAccountMobile !== "function") {
        throw new Error("Discord nao possui getCanUseMultiAccountMobile nesta versao. Interface nao disponivel.");
      }

      try {
        const unpatch = api.patcher.after("getCanUseMultiAccountMobile", permission, () => true);
        if (typeof unpatch !== "function") {
          throw new Error("O patcher nao retornou uma funcao de limpeza.");
        }
        undo.push(unpatch);

        if (typeof api.metro.findByStoreName === "function") {
          store = api.metro.findByStoreName("MultiAccountStore") || null;
        }
        if (store) {
          oldDescriptor = Object.getOwnPropertyDescriptor(store, "canUseMultiAccountNotifications");
          if (!oldDescriptor || oldDescriptor.configurable) {
            Object.defineProperty(store, "canUseMultiAccountNotifications", {
              configurable: true,
              enumerable: oldDescriptor?.enumerable ?? true,
              get() { return true; }
            });
            patchedStore = true;
            notifyChange(store);
          }
        }
        api.logger?.log?.("AccountSwitcherExperimental ativo. Reinicie o menu de conta para conferir.");
      } catch (error) {
        reset();
        throw error;
      }
    },
    onUnload() { reset(); }
  };
})()
