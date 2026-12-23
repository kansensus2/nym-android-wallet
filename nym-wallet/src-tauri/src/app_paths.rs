// SPDX-License-Identifier: Apache-2.0

//! Base directories for the wallet file and configuration.
//!
//! On desktop these are the usual per-user directories. Android has no `$HOME` or XDG variables, so
//! the paths of the app's private storage have to come from the OS, through Tauri, at startup.

use std::path::PathBuf;

#[cfg(target_os = "android")]
static PRIVATE_DIR: std::sync::OnceLock<PathBuf> = std::sync::OnceLock::new();

/// Resolves the app-private directory. A no-op on desktop.
#[allow(unused_variables, clippy::unnecessary_wraps)]
pub(crate) fn init(app: &tauri::AppHandle) -> tauri::Result<()> {
    #[cfg(target_os = "android")]
    {
        use tauri::Manager;
        let _ = PRIVATE_DIR.set(app.path().app_data_dir()?);
    }
    Ok(())
}

pub(crate) fn data_local_dir() -> Option<PathBuf> {
    #[cfg(target_os = "android")]
    return PRIVATE_DIR.get().map(|dir| dir.join("data"));
    #[cfg(not(target_os = "android"))]
    dirs::data_local_dir()
}

pub(crate) fn config_dir() -> Option<PathBuf> {
    #[cfg(target_os = "android")]
    return PRIVATE_DIR.get().map(|dir| dir.join("config"));
    #[cfg(not(target_os = "android"))]
    dirs::config_dir()
}
