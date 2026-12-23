# Nym Wallet для Android (неофициальный порт)

[English below](#nym-wallet-for-android-unofficial-port)

> **Это не официальное приложение Nym.** Порт сделан сообществом, он не связан с Nym Technologies SA и не одобрен ею. Аудита безопасности не было. Используйте на свой риск и начинайте с нового кошелька и маленькой суммы.

Основа: [`nymtech/nym`](https://github.com/nymtech/nym), коммит `053a6e54c18c2dbe81a3bb22889266f64bb425d2`, кошелёк версии 1.2.24.

## Что проверено

| | Эмулятор Pixel 6, Android 14 (x86_64) | Ulefone Armor 27 (arm64) |
|---|---|---|
| Запуск | да | да |
| Создание и подтверждение фразы | да | не проверено |
| Вход по фразе, баланс в основной сети | да | не проверено |
| Вкладки Delegation, Bonding, Family; выход | да | не проверено |
| Отправка NYM в основной сети | не проверено | да (сборка r3) |
| Делегирование, бондинг | не проверено | не проверено |
| Сохранение кошелька и вход по паролю | не проверено | да (сборка r3) |

## Установка

Нужен Android 8.0 или новее и 64-битный процессор ARM. Если для версии опубликован APK, сверьте его SHA-256 с указанным в описании релиза.

Запишите фразу восстановления на бумаге: резервное копирование отключено, и при удалении приложения кошелёк с устройства стирается. Автоматических обновлений нет.

## Сборка

Нужны Rust (rustup), Node.js, pnpm, JDK 17+, Android SDK 36 и NDK 27.2.12479018, а также переменные `ANDROID_HOME`, `NDK_HOME` и `JAVA_HOME`. Команды выполняются в корне репозитория:

```bash
rustup target add aarch64-linux-android x86_64-linux-android
pnpm install && pnpm run build
cd nym-wallet
cp .env.sample .env
pnpm webpack:prod
pnpm exec tauri android build --apk --target aarch64 --split-per-abi
```

Для эмулятора укажите `--target x86_64`. Чтобы подписать APK, создайте свой ключ и файл `src-tauri/gen/android/keystore.properties` с полями `storeFile`, `keyAlias` и `password`. Ключ и этот файл исключены из git, не публикуйте их.

## Что изменено

- Точка входа вынесена в `lib.rs`; автообновление, меню и окно логов остались только в версии для компьютера.
- Файл кошелька и настройки лежат в закрытом каталоге приложения.
- TLS-сертификаты проверяются по встроенному списку корневых центров Mozilla.
- Одно окно вместо двух: при входе и выходе меняется страница.
- Нижняя навигация, окна и таблицы под узкий экран.
- Запрещены снимки экрана и резервное копирование данных приложения.

---

# Nym Wallet for Android (unofficial port)

> **This is not an official Nym app.** It is a community port, not affiliated with or endorsed by Nym Technologies SA. It has had no security audit. Use it at your own risk, and start with a new wallet and a small amount.

Based on [`nymtech/nym`](https://github.com/nymtech/nym) at commit `053a6e54c18c2dbe81a3bb22889266f64bb425d2`, wallet version 1.2.24.

## What has been tested

| | Pixel 6 emulator, Android 14 (x86_64) | Ulefone Armor 27 (arm64) |
|---|---|---|
| Launch | yes | yes |
| Creating and confirming a mnemonic | yes | not tested |
| Mnemonic sign-in, mainnet balance | yes | not tested |
| Delegation, Bonding, Family tabs; sign-out | yes | not tested |
| Sending NYM on mainnet | not tested | yes (build r3) |
| Delegating, bonding | not tested | not tested |
| Saving a wallet and password sign-in | not tested | yes (build r3) |

## Installing

Requires Android 8.0 or later on a 64-bit ARM device. If an APK is published for a version, compare its SHA-256 with the one in the release notes.

Write your mnemonic down on paper: backups are disabled, and uninstalling the app erases the wallet from the device. There are no automatic updates.

## Building

You need Rust (rustup), Node.js, pnpm, JDK 17+, Android SDK 36 and NDK 27.2.12479018, with `ANDROID_HOME`, `NDK_HOME` and `JAVA_HOME` set. Run the commands from the Russian section above at the repository root; use `--target x86_64` for an emulator.

To sign the APK, create your own key and `src-tauri/gen/android/keystore.properties` with `storeFile`, `keyAlias` and `password`. Both are git-ignored; never publish them.

## What changed

- The entry point moved to `lib.rs`; the updater, menu and log window are desktop only.
- The wallet file and settings live in the app's private storage.
- TLS certificates are checked against a built-in copy of Mozilla's root list.
- One window instead of two: signing in or out loads another page.
- Bottom navigation, and dialogs and tables sized for narrow screens.
- Screenshots and app data backups are disabled.

Original licences and copyright notices are kept; see the repository's `LICENSES` folder.
