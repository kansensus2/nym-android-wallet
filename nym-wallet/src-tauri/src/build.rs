use std::path::{Path, PathBuf};

fn main() {
    if std::env::var("CARGO_CFG_TARGET_OS").as_deref() == Ok("android") {
        link_android();
    }
    tauri_build::build()
}

fn link_android() {
    // Devices with 16 KB memory pages refuse libraries whose segments are aligned to 4 KB
    println!("cargo:rustc-link-arg-cdylib=-Wl,-z,max-page-size=16384");

    // C dependencies built by the NDK (aws-lc) call `__aarch64_*` atomics helpers that live in
    // clang's runtime library, which rustc does not link.
    let arch = std::env::var("CARGO_CFG_TARGET_ARCH").unwrap_or_default();
    let builtins = format!("libclang_rt.builtins-{arch}-android.a");
    println!("cargo:rerun-if-env-changed=NDK_HOME");
    let ndk = std::env::var("NDK_HOME").expect("NDK_HOME must point to the Android NDK");
    let toolchains = Path::new(&ndk).join("toolchains/llvm/prebuilt");
    let library = find(&toolchains, &builtins)
        .unwrap_or_else(|| panic!("{builtins} not found in {}", toolchains.display()));
    println!("cargo:rustc-link-arg-cdylib={}", library.display());

    // A missing symbol otherwise only shows up as a crash when the app starts
    println!("cargo:rustc-link-arg-cdylib=-Wl,-z,defs");
}

/// `<host>/lib/clang/<version>/lib/linux/<file>`, whatever the host and clang version are.
fn find(toolchains: &Path, file: &str) -> Option<PathBuf> {
    let entries = |dir: &Path| {
        std::fs::read_dir(dir)
            .into_iter()
            .flatten()
            .flatten()
            .map(|e| e.path())
            .collect::<Vec<_>>()
    };
    entries(toolchains)
        .iter()
        .flat_map(|host| entries(&host.join("lib/clang")))
        .map(|version| version.join("lib/linux").join(file))
        .find(|path| path.exists())
}
