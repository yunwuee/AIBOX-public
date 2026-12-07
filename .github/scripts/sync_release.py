#!/usr/bin/env python3
"""Sync latest published AIBOX release metadata into website/data/."""

from __future__ import annotations

import json
import os
import re
import sys
import urllib.request
from pathlib import Path

from typing import Any, Optional

REPO = os.environ.get("AIBOX_PUBLIC_REPO", "yunwuee/AIBOX-public")
API_BASE = f"https://api.github.com/repos/{REPO}"
SEMVER_TAG_RE = re.compile(r"^v(\d+\.\d+\.\d+)$")
PYTHON_TAG_RE = re.compile(r"^python-plugin-v(\d+\.\d+\.\d+)$")


def fetch_json(url: str) -> Any:
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "aibox-public-site-sync",
    }
    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def clean_digest(raw: Optional[str]) -> str:
    if not raw:
        return ""
    value = raw.strip().lower()
    if value.startswith("sha256:"):
        value = value[len("sha256:") :]
    return value.strip()


def extract_notes(body: Optional[str]) -> list:
    if not body:
        return []
    highlights: list[str] = []
    in_section = False
    for raw_line in body.splitlines():
        line = raw_line.strip()
        if line.startswith("###"):
            in_section = "本次" in line or "改动" in line or "修复" in line or "更新" in line
            continue
        if line.startswith("- ") and (in_section or "**" in line):
            item = re.sub(r"^-\s*", "", line)
            item = item.replace("**", "")
            item = item.replace("—", "·")
            if item:
                highlights.append(item)
    if not highlights:
        for raw_line in body.splitlines():
            line = raw_line.strip()
            if line.startswith("- "):
                item = re.sub(r"^-\s*", "", line).replace("**", "").replace("—", "·")
                if item:
                    highlights.append(item)
    return highlights[:12]


def classify_installer(asset: dict) -> Optional[dict]:
    name: str = asset["name"]
    digest = clean_digest(asset.get("digest"))
    base = {
        "file": name,
        "size": asset["size"],
        "sha256": digest,
        "url": asset["browser_download_url"],
        "downloads": asset.get("download_count", 0),
    }

    if name.endswith("-android-arm64-v8a.apk"):
        return {
            **base,
            "id": "android-arm64",
            "platform": "android",
            "arch": "arm64-v8a",
            "archShort": "ARM64",
            "archBits": "64 位",
            "recommended": True,
            "title": "Android ARM64 安装包",
            "summary": "绝大多数现代 64 位 Android 手机与平板首选，体积更轻。",
        }
    if name.endswith("-android-armeabi-v7a.apk"):
        return {
            **base,
            "id": "android-armv7",
            "platform": "android",
            "arch": "armeabi-v7a",
            "archShort": "ARM32",
            "archBits": "32 位",
            "recommended": False,
            "title": "Android ARM32 安装包",
            "summary": "仅适用于较早期的 32 位 ARMv7 架构安卓设备。",
        }
    if name.endswith("-android-x86_64.apk"):
        return {
            **base,
            "id": "android-x86_64",
            "platform": "android",
            "arch": "x86_64",
            "archShort": "x86_64",
            "archBits": "桌面模拟",
            "recommended": False,
            "title": "Android x86_64 安装包",
            "summary": "适用于电脑端安卓模拟器或 x86 架构安卓平板。",
        }
    if name.endswith("-android-universal.apk"):
        return {
            **base,
            "id": "android-universal",
            "platform": "android",
            "arch": "universal",
            "archShort": "通用全架构",
            "archBits": "ARM64 + ARM32 + x86_64",
            "recommended": False,
            "title": "Android 通用安装包",
            "summary": "包含全架构 ABI，体积较大；无法确定设备架构时选择。",
        }
    if name.endswith("-windows-setup.exe"):
        return {
            **base,
            "id": "windows-setup",
            "platform": "windows",
            "arch": "x64",
            "archShort": "x64 安装程序",
            "archBits": "Windows 10 / 11",
            "recommended": True,
            "title": "Windows 安装程序",
            "summary": "标准 Inno Setup 安装向导，支持自选并随时迁移应用数据目录。",
        }
    if name.endswith("-linux-x64.tar.gz"):
        return {
            **base,
            "id": "linux-x64",
            "platform": "linux",
            "arch": "x64",
            "archShort": "x64 压缩包",
            "archBits": "Ubuntu 24.04 基线",
            "recommended": True,
            "title": "Linux x64 绿色包",
            "summary": "解压后运行 bundle/aibox，适配 GTK 3 与 glibc 2.38+ 桌面环境。",
        }
    if name.endswith("-ios-unsigned.ipa"):
        return {
            **base,
            "id": "ios-unsigned",
            "platform": "ios",
            "arch": "arm64",
            "archShort": "未签名 IPA",
            "archBits": "iOS / iPadOS",
            "recommended": True,
            "title": "iOS 未签名安装包",
            "summary": "需配合个人开发者证书或常用侧载工具完成签名后安装。",
        }
    return None


def classify_runtime(asset: dict) -> Optional[dict]:
    name: str = asset["name"]
    digest = clean_digest(asset.get("digest"))
    base = {
        "file": name,
        "size": asset["size"],
        "sha256": digest,
        "url": asset["browser_download_url"],
    }
    if name == "aibox-runtime-android-universal.zip":
        return {**base, "id": "runtime-android", "platform": "android", "title": "Android 外置引擎运行时"}
    if name == "aibox-runtime-windows-x64.zip":
        return {**base, "id": "runtime-windows", "platform": "windows", "title": "Windows x64 外置引擎运行时"}
    if name == "aibox-runtime-linux-x64.zip":
        return {**base, "id": "runtime-linux", "platform": "linux", "title": "Linux x64 外置引擎运行时"}
    if name == "aibox-runtime-ios-universal.zip":
        return {**base, "id": "runtime-ios", "platform": "ios", "title": "iOS 外置引擎运行时"}
    if name == "engine-runtime-manifest.json":
        return {**base, "id": "runtime-manifest", "platform": "all", "title": "运行时资源清单 JSON"}
    return None


def main() -> int:
    releases = fetch_json(f"{API_BASE}/releases?per_page=25")
    if not isinstance(releases, list):
        raise RuntimeError("Unexpected GitHub releases API response")

    app_releases = [
        rel
        for rel in releases
        if not rel.get("draft")
        and not rel.get("prerelease")
        and SEMVER_TAG_RE.match(rel.get("tag_name", ""))
    ]
    if not app_releases:
        raise RuntimeError("No published app release found")

    latest = app_releases[0]
    tag = latest["tag_name"]
    version = SEMVER_TAG_RE.match(tag).group(1)

    installers: list[dict] = []
    runtimes: list[dict] = []
    checksum_lines: list[str] = []

    for asset in latest.get("assets", []):
        digest = clean_digest(asset.get("digest"))
        if digest:
            checksum_lines.append(f"{digest}  {asset['name']}")
        inst = classify_installer(asset)
        if inst:
            installers.append(inst)
            continue
        rt = classify_runtime(asset)
        if rt:
            runtimes.append(rt)

    order = [
        "android-arm64",
        "android-universal",
        "android-armv7",
        "android-x86_64",
        "windows-setup",
        "linux-x64",
        "ios-unsigned",
    ]
    installers.sort(key=lambda item: order.index(item["id"]) if item["id"] in order else 99)

    python_releases = [
        rel
        for rel in releases
        if not rel.get("draft")
        and PYTHON_TAG_RE.match(rel.get("tag_name", ""))
    ]
    python_plugin = None
    if python_releases:
        py_rel = python_releases[0]
        py_ver = PYTHON_TAG_RE.match(py_rel["tag_name"]).group(1)
        python_plugin = {
            "tag": py_rel["tag_name"],
            "version": py_ver,
            "name": py_rel.get("name") or f"Python 插件 {py_ver}",
            "publishedAt": py_rel.get("published_at") or "",
            "url": py_rel.get("html_url") or "",
            "packages": [
                {
                    "file": asset["name"],
                    "size": asset["size"],
                    "sha256": clean_digest(asset.get("digest")),
                    "url": asset["browser_download_url"],
                }
                for asset in py_rel.get("assets", [])
                if asset["name"].endswith(".zip")
            ],
        }

    changelog = []
    for rel in app_releases[:6]:
        changelog.append(
            {
                "tag": rel["tag_name"],
                "name": rel.get("name") or rel["tag_name"],
                "publishedAt": rel.get("published_at") or "",
                "url": rel.get("html_url") or "",
                "highlights": extract_notes(rel.get("body")),
            }
        )

    manifest = {
        "repo": REPO,
        "releaseTag": tag,
        "releaseName": latest.get("name") or f"AIBOX {tag}",
        "version": version,
        "publishedAt": latest.get("published_at") or "",
        "releaseUrl": latest.get("html_url") or f"https://github.com/{REPO}/releases/tag/{tag}",
        "notes": extract_notes(latest.get("body")),
        "installers": installers,
        "runtimes": runtimes,
        "pythonPlugin": python_plugin,
        "changelog": changelog,
        "checksums": "./data/SHA256SUMS",
    }

    badge = {
        "schemaVersion": 1,
        "label": "release",
        "message": tag,
        "color": "4a5d7a",
    }

    root = Path(__file__).resolve().parents[2]
    data_dir = root / "website" / "data"
    data_dir.mkdir(parents=True, exist_ok=True)

    (data_dir / "latest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    (data_dir / "badge.json").write_text(
        json.dumps(badge, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    (data_dir / "SHA256SUMS").write_text(
        "\n".join(checksum_lines) + ("\n" if checksum_lines else ""),
        encoding="utf-8",
    )

    print(f"Synced {tag} ({len(installers)} installers, {len(runtimes)} runtime files)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
