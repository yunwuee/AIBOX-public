# AIBOX

[简体中文](README.md) · [English](README.en.md) · [日本語](README.ja.md)

[![Latest release](https://img.shields.io/github/v/release/yunwuee/AIBOX-public?display_name=tag&sort=semver)](https://github.com/yunwuee/AIBOX-public/releases)
[![Platforms](https://img.shields.io/badge/platform-Android%20%7C%20Windows%20%7C%20Linux%20%7C%20iOS-2f80ed)](https://github.com/yunwuee/AIBOX-public/releases)
[![GitHub Stars](https://img.shields.io/github/stars/yunwuee/AIBOX-public?style=flat&color=e3b341)](https://github.com/yunwuee/AIBOX-public/stargazers)

**Watch, read, and listen in one app, on your phone or computer.**

AIBOX is a Flutter-based local content aggregator for Android, Windows, Linux, and iOS. Import the sources you use to watch videos, read novels and manga, play music, and download content for offline use.

- **Watching and reading** with an integrated player, readers, on-screen comments, subtitles, downloads, and webpage media detection.
- **AI-assisted source development** with the public [aibox-drpy-source Skill](https://github.com/yunwuee/aibox-drpy-source), using evidence from actual webpages and APIs to create, repair, and validate source rules.
- **Extensibility** through rule editing, debugging tools, plugins, and toolbox pages.
- **Local data and backups** with device-based storage and WebDAV backup.

> AIBOX provides the tools to run sources you configure. It does not bundle video or book sources or host third-party media. Search results and playback availability depend on your sources and their upstream services.
>
> This repository distributes installation packages and release notes. The application source code, plugin SDK, and bundled runtime are developed in a private repository.

## Contents

- [Download and install](#download-and-install)
- [Features](#features)
- [Videos, novels, and manga](#videos-novels-and-manga)
- [Develop sources with AI](#develop-sources-with-ai)
- [Player](#player)
- [On-screen comments](#on-screen-comments)
- [Subtitles and local OCR](#subtitles-and-local-ocr)
- [Built-in browser and media detection](#built-in-browser-and-media-detection)
- [Downloads and offline content](#downloads-and-offline-content)
- [drpy source management](#drpy-source-management)
- [Plugins](#plugins)
- [Data, cache, and backups](#data-cache-and-backups)
- [Quick start](#quick-start)
- [FAQ](#faq)
- [Responsible use](#responsible-use)
- [Release information](#release-information)
- [Star history](#star-history)

## Download and install

Get installation packages from [Releases](https://github.com/yunwuee/AIBOX-public/releases) or the [latest release](https://github.com/yunwuee/AIBOX-public/releases/latest). Check the corresponding release page for changes, build information, and checksums.

| Platform | File | Choose this when |
| --- | --- | --- |
| Android | `AIBOX-v<version>-android-arm64-v8a.apk` | You use a modern ARM64 Android phone. |
| Android | `AIBOX-v<version>-android-armeabi-v7a.apk` | Your device uses 32-bit ARM. |
| Android | `AIBOX-v<version>-android-x86_64.apk` | Your Android emulator or device uses x86_64. |
| Android | `AIBOX-v<version>-android-universal.apk` | You need a larger package containing ARM64, ARMv7, and x86_64 builds. |
| Windows | `AIBOX-v<version>-windows-setup.exe` | You need the Windows installer. |
| Linux | `AIBOX-v<version>-linux-x64.tar.gz` | You use Linux x64 with an Ubuntu 24.04-compatible environment. |
| iOS | `AIBOX-v<version>-ios-unsigned.ipa` | You can sign and sideload an IPA. |

**Android.** Install the APK matching your device architecture. If prompted, allow installation from your file manager. Check storage and download locations in Settings after installation. Most physical Android phones should use the ARM64 package.

**Windows.** Run the installer. The application data location can be selected on first launch and migrated later from Settings. Keeping data in a separate location helps accommodate plugins, downloads, and cache on another drive.

**Linux.** Extract the archive and run `bundle/aibox`. The current build uses Ubuntu 24.04 and requires desktop libraries including GTK 3, ALSA, PulseAudio, and libsecret. The player requires glibc 2.38 and a compatible C++ runtime.

**iOS.** The release provides an unsigned IPA. Prepare an appropriate signing certificate, provisioning profile, or sideloading workflow. Signing and Apple account requirements depend on your installation method.

## Features

| Module | Capabilities |
| --- | --- |
| Videos | Multi-source homepages, categories, filters, search, details, playback routes, episode selection, history, and favorites. |
| Novels | Source management, search, chapter lists, reader, saved progress, bookshelf, and chapter downloads. |
| Manga | Source management, search, chapters, reader, saved progress, and batch image downloads. |
| AI source development | Create, repair, and validate video, novel, manga, and BT rules using actual webpage or API responses. |
| Player | HLS/m3u8, MP4, supported direct media URLs, request headers, local files, speed controls, fullscreen, picture-in-picture, subtitles, on-screen comments, and decoder fallback. |
| Rules | Import, group, enable, disable, sort, edit, debug, preview, share, and develop rules in the built-in editor. |
| Browser | Open source webpages, detect media requests, and send detected links to playback or downloads. |
| Downloads | HTTP, Range requests, HLS segments, resumable transfers, concurrent tasks, batch chapters/images, and BT entry points. |
| Plugins | Native JavaScript plugins, declarative pages, toolbox entries, isolated storage, and permission-controlled host APIs. |
| Data | Bookshelf, favorites, history, downloads, source/plugin settings, cache management, and WebDAV backup. |

## Videos, novels, and manga

The three content modules maintain their own sources, groups, and ordering.

- **Videos** provide recommendations, categories, source switching, search, details, routes, episodes, and playback.
- **Novels** provide source selection, search, details, chapters, reading, bookshelf, and chapter downloads.
- **Manga** provide source selection, categories, details, chapters, reading, and image downloads.
- **Library** brings together favorites, watching/reading history, resume actions, and downloaded content.

Enable, disable, group, or sort sources as needed. If an upstream website changes, disable, edit, or replace the affected source in the source manager.

## Develop sources with AI

The public [yunwuee/aibox-drpy-source](https://github.com/yunwuee/aibox-drpy-source) project packages rule syntax, diagnostics, and CLI tools as an AI Skill. Install it in Codex or another agent supporting `SKILL.md` to develop rules from real responses.

```text
Provide a website or API
    → Fetch real responses and identify the site structure
    → Generate a single-file DS rule: var rule = { ... }
    → Validate L1 / L2 / L3
    → Import into AIBOX and choose the content category
    → Verify playback or reading on your device
```

Provide a target you are authorized to access and test. The Skill helps create and repair rules, and AIBOX runs them locally.

### Four content types

| Content | DS type | Validation target |
| --- | --- | --- |
| Videos, anime, films, series | `video` | Home, categories, search, details, routes, episodes, and real playable URLs. |
| Novels | `novel` | Details, chapter list, first/last chapter text, and a readable `novel://` result. |
| Manga | `comic` | Details, chapters, real images, and handling of `pics://`, headers, proxies, WebP, or tiled images as needed. |
| Magnet / BT | `bt` | Complete magnet links or public torrents that the local BT engine can process. |

Implementation may use templates, HTML, APIs, JSON, or SPA data. The Skill can assist with dynamic domains, cookies, headers, signatures, decoding, simple CAPTCHA/OCR, and Hiker rule migration when supported. Login barriers, Cloudflare challenges, sliders, DRM, or missing credentials can require user input or prevent completion. Failures should retain their evidence.

### Install the Skill

1. Download `aibox-drpy-source-skill.zip` from the [latest Skill release](https://github.com/yunwuee/aibox-drpy-source/releases/latest).
2. Extract `aibox-drpy-source` into your Codex Skills directory.
3. Run `npm ci` in that directory, then restart Codex or reload Skills.
4. Run the CLI's `help` and `doctor` commands.

Windows PowerShell example, run from the extracted package directory:

```powershell
Copy-Item .\aibox-drpy-source "$env:USERPROFILE\.codex\skills\aibox-drpy-source" -Recurse -Force
npm ci --prefix "$env:USERPROFILE\.codex\skills\aibox-drpy-source"
node "$env:USERPROFILE\.codex\skills\aibox-drpy-source\scripts\aibox-skill-cli.mjs" help
node "$env:USERPROFILE\.codex\skills\aibox-drpy-source\scripts\aibox-skill-cli.mjs" doctor
```

For macOS, Linux, Git installation, updates, and removal, see the [installation guide](https://github.com/yunwuee/aibox-drpy-source#安装).

### Ask AI to create or repair a source

```text
Use $aibox-drpy-source to create a video/anime DS rule for https://example.com.
First obtain real webpage and API evidence, then identify the site structure.
Use real IDs to validate home, categories, details, search, and playback through L1/L2/L3.
Save the final source to output/source.js in the current workspace.
Do not upload or share the source.
```

Use `novel` or `comic` for text/image validation. To repair a source, provide the existing rule, relevant logs, and the failing step so the agent can preserve working behavior.

### L1 / L2 / L3 validation

| Level | Checks | Evidence |
| --- | --- | --- |
| L1 | JavaScript syntax, AST, templates, fields, and protocol contract. | The file is structurally ready for runtime checks. |
| L2 | Individual home, category, detail, search, playback, or text requests. | The target currently returns usable data. |
| L3 | A complete chain using real category, work, chapter, or episode IDs. | Results connect correctly from discovery to playback or reading. |

Videos need a real playback result. Novels need first/last chapter text. Manga need first/last images and valid file headers. After validation, import the rule into AIBOX and test it on a device.

The CLI also includes `triage`, `compose`, `lint`, `check`, `heal`, `save`, `share`, `hiker-import`, and `debug-selector`. `heal --apply` changes files and `share` uploads source code, so agents should obtain explicit authorization for those actions. See the [Skill README](https://github.com/yunwuee/aibox-drpy-source#readme).

## Player

AIBOX integrates the Predidit/Kazumi-related `media_kit` playback stack with its own buffering, comment, subtitle, download, and session handling.

### Playback capabilities

- HLS/m3u8, MP4, common direct video URLs, and supported local media.
- Source-provided `Referer`, `User-Agent`, and Cookie headers.
- Route switching, episode selection, next episode, speed control, fullscreen, picture-in-picture where supported, and saved progress.
- Audio/subtitle track selection and comment region, opacity, and filtering settings.
- Anime4K shaders when device performance and rendering support allow.
- Weak-network buffering, backward-seek cache, and compatible on-demand HLS prefetching.

### Hardware decoding and rendering

| Platform | Decoder / renderer choices |
| --- | --- |
| Android | Decoders include `auto-safe`, `auto`, `auto-copy`, `mediacodec`, `mediacodec-copy`, `vulkan`, `vulkan-copy`. Renderers include `gpu`, `gpu-next`, `mediacodec_embed`. |
| Windows | `auto-safe`, `d3d11va`, `d3d11va-copy`, `nvdec`, `nvdec-copy`, `vulkan`, `vulkan-copy`, `dxva2`, `dxva2-copy`. |
| iOS | `auto-safe`, `videotoolbox`, `videotoolbox-copy`. |

Availability depends on the device, driver, codec, and build. If hardware decoding fails or playback has sound without an image, AIBOX can fall back to software decoding for the current session while preserving your saved preferences.

Pause, seeking, and fullscreen changes reuse the player. Changing episodes or sources, leaving playback, or a failed media load can clear the corresponding session.

## On-screen comments

AIBOX supports DanDanPlay and user-configured `danmu_api`-compatible services.

- Add, edit, test, enable, disable, sort, and remove comment sources.
- Search enabled sources concurrently with separate loading, success, empty, timeout, rate-limit, and error states.
- Retry a failed source independently.
- Select a work and episode from a source to load that source's comments.
- Cache matches with source identity, and attempt to rematch when remote IDs expire.
- Toggle comments in the player, long-press to choose a match, and manage the overall configuration in Settings.

Custom enabled sources can work independently of a DanDanPlay application key. Addresses, tokens, and request headers are managed on the device. Review and redact sensitive information before sharing logs.

## Subtitles and local OCR

Available features depend on the installed version and platform.

- Embedded subtitles, external subtitle URLs, subtitle text, and source-provided subtitles.
- Original, bilingual, or translated display. Bilingual text places the original above the translation.
- Traditional-to-Simplified Chinese conversion for subtitle text, with offline translation language packs managed in Settings where supported.
- Local OCR of the automatic bottom subtitle region or a manually selected region.
- Consecutive-frame deduplication to avoid repeatedly refreshing the same line.
- A subtitle layer above video/comments and below playback gestures, with long-press positioning.

OCR and translation run in the background. Missing models, memory pressure, or recognition failures can retain the original text or disable the current conversion.

## Built-in browser and media detection

The browser uses `flutter_inappwebview` for source webpages and media requiring webpage context.

1. Open it from Toolbox or the source menu's website homepage entry.
2. Load the page and start the webpage's player when needed.
3. The media badge shows the number of detected resources.
4. Open the badge and select a media URL.
5. Play it in AIBOX or create a download using the page title.

Detection observes common media and XHR/fetch requests. DRM, WebRTC, dynamic signatures, encrypted streams, and browser-internal playback can limit detection. Reload the page or trigger playback again if the list is empty.

## Downloads and offline content

- HTTP/Range transfers, HLS segments, videos, novel chapters, manga images, and BT/magnet entry points where supported.
- Pause, resume, retry, cancel, inspect, and open completed content locally.
- Export/share completed content, including merging certain supported unencrypted HLS downloads.
- Concurrent and resumable transfers, limited by upstream rate limits, network, storage, temperature, and task type.

Downloaded videos, novels, and manga are user data. Routine cache cleaning preserves them. Delete downloaded files through Download Manager and review its confirmation.

## drpy source management

The local `drpy-node` runtime executes imported rules. JS/drpy JavaScript is the primary format. Compatibility depends on each rule and the installed runtime.

### Source manager

- Import local `.js` files, cloud clipboard entries, or shared rule text.
- Handle declared `_lib*.js` helper dependencies.
- Identify names, engine type, and content category, asking for a category when needed.
- Enable, disable, sort, group, rename, delete, export, and share sources.
- Open the source website, edit code, preview rules, and test selectors in the built-in IDE.

### Minimal rule structure

```javascript
var rule = {
  title: 'Example source',
  host: 'https://example.invalid',
  url: '/search/**',
  searchUrl: '/search/**',
  searchable: 1,
  quickSearch: 0,
  filterable: 0,
  class_name: 'Category 1&Category 2',
  class_url: '1&2',
  detailUrl: '/detail/fyid',
  play_parse: true,
};
```

This illustrates the structure. Use a target you are authorized to access and respect its terms.

### Troubleshooting a rule

1. Check the engine and content category.
2. Test search, details, episodes, and playback individually.
3. Check website changes, login requirements, headers, and rate limits.
4. Disable or repair affected sources.
5. Remove cookies, tokens, passwords, and keys before sharing code.

## Plugins

AIBOX uses `native-js` plugins with manifests and declarative UI. Host APIs are governed by permissions, domain rules, and file access controls.

### Extension points

Authorized plugins can provide home cards, full pages, navigation/toolbox entries, source-manager extensions, nested routes, search, media selection, detection, downloads, details, isolated KV storage, and network requests.

### Contract example

The following reflects the released v0.1.58 SDK. Use the SDK matching the installed AIBOX version for development.

```yaml
contractVersion: 5
manifestVersion: 2
apiVersion: 2
runtime: native-js
uiSchemaVersion: 1
pluginHostVersion: 0.2.2
```

Common components include `screen`, `scroll`, `section`, `row`, `column`, `text`, `icon`, `image`, `badge`, `card`, `contentCollection`, `contentCard`, `listTile`, `button`, `iconButton`, `chipGroup`, `segmented`, `textField`, `switch`, `progress`, `loadingState`, `emptyState`, and `errorState`.

### Minimal manifest

```json
{
  "manifestVersion": 2,
  "apiVersion": 2,
  "runtime": "native-js",
  "id": "example.tool",
  "name": "Example tool",
  "version": "1.0.0",
  "type": "page",
  "entry": "main.js",
  "placements": ["toolbox"],
  "permissions": {
    "required": ["network", "storage"],
    "optional": ["download"]
  },
  "allowedHosts": ["example.com"],
  "surfaces": [
    {
      "id": "main",
      "kind": "page",
      "title": "Example tool",
      "placements": ["toolbox"]
    }
  ]
}
```

Use built-in templates and the versioned SDK to create an installable plugin. The example demonstrates field relationships.

### Permissions and isolation

The host checks IDs, paths, versions, required permissions, and allowed hosts, and isolates each plugin's storage. Request high-risk capabilities as optional permissions where appropriate. Remove private accounts, cookies, tokens, endpoints, and local paths before sharing a plugin.

## Data, cache, and backups

Windows supports migrating the application data directory to another drive.

- **User data** includes favorites, bookshelf, history, reading progress, and completed downloads.
- **Cache** includes images, playback buffers, translation results, and temporary files.
- **Configuration backups** help preserve rules and plugin settings before major changes.
- **WebDAV backup** supports settings, source configuration, favorites, history, and other structured data. The backup screen determines whether larger files are included.

Review cache-cleaning scope before confirming. Active playback, readers, or models may need to stop before their cache can be cleared. Restoring settings can leave models, rule dependencies, and offline files to be downloaded separately.

## Quick start

### First launch

1. Install and open AIBOX.
2. Check storage and download locations.
3. Import your own rules through Source Manager.
4. Select the video, novel, or manga category.
5. Return to the relevant homepage, choose a source, and search.

### Watch a video

Choose a source, search for a work, open its details, select a route/episode, and adjust playback, subtitles, comments, or display settings. Resume saved progress from Library.

### Read a novel or manga

Choose a source, search for a work, and open a chapter. Adjust fonts, background, page turns, or image display. Add it to the bookshelf and queue downloads for offline reading.

### Detect webpage media

Open the source homepage, start webpage playback, open the media badge, and choose Play or Download.

## FAQ

**Why is search empty?**

Check whether the source is enabled and test its search endpoint. Website changes, network conditions, login state, or rate limits can affect results. Try another source or retry later.

**Why do some sources report errors?**

Each source has its own result state. Other sources can still return results, and a failed source can be retried independently.

**Why is there audio but no picture?**

Try the default `auto-safe` decoder and renderer. Disable hardware decoding temporarily or try Android's `gpu` / `gpu-next` renderer.

**Why is webpage media missing?**

DRM, WebRTC, encrypted streams, signatures, or browser-only decoding can prevent extraction of a usable URL.

**Does cache cleaning delete downloads or the bookshelf?**

Routine cache cleaning preserves user data. Use Download Manager to remove downloaded files and check the confirmation scope.

**Why does iOS need signing?**

The published IPA is unsigned. Install it through a valid signing and provisioning or sideloading workflow.

**Why is a plugin missing?**

Check the manifest/API versions, runtime, entry point, surfaces, required permissions, paths, and allowed domains against the installed host version.

## Responsible use

AIBOX is a local aggregation tool. Media, novels, manga, subtitles, comments, and rules accessed through sources, webpages, and plugins are provided by their respective third parties.

Access, save, convert, and share only content you are authorized to use. Follow applicable laws, copyright requirements, website terms, and network security rules. Assess third-party content and scripts before use, and keep credentials and private endpoints out of shared files.

For a rights-related concern, provide a clear description, proof of rights, and contact details through repository Issues or the relevant release page. Remove passwords and full cookies from any public report.

## Release information

This public repository distributes installation packages. [Releases](https://github.com/yunwuee/AIBOX-public/releases) are the reference for versions, changes, platform files, and available checksums. Rule and plugin authors should test against the matching application version and SDK.

Report installation, playback, source, plugin, and platform issues through [Issues](https://github.com/yunwuee/AIBOX-public/issues). Redact complete media URLs, cookies, tokens, accounts, and private sources before submitting logs.

## Star history

Thank you to everyone following and supporting AIBOX.

<a href="https://www.star-history.com/?repos=yunwuee%2FAIBOX-public&amp;type=date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=yunwuee%2FAIBOX-public&amp;type=date&amp;theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=yunwuee%2FAIBOX-public&amp;type=date" />
    <img alt="AIBOX GitHub star history chart" src="https://api.star-history.com/chart?repos=yunwuee%2FAIBOX-public&amp;type=date" width="800" />
  </picture>
</a>
