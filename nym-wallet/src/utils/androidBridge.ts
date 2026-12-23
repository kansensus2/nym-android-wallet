declare global {
  interface Window {
    /** Added by `MainActivity` in the Android app only. */
    NymAndroid?: { clearHistory: () => void };
  }
}

/** Drops the pages before this one from the Android back stack. Does nothing elsewhere. */
export const startFreshHistory = () => window.NymAndroid?.clearHistory();
