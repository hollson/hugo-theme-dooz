---
title: "Speech to Text with Whisper"
slug: "whisper-speech-to-text"
date: 2026-11-12T20:42:00+08:00
description: "Need to turn a voice message, a meeting recording or an interview into text? This walkthrough uses OpenAI Whisper and Python to build a working transcription script, covering audio conversion, the 25 MB upload limit and language hints — run it and you get a searchable transcript."
keywords: "Whisper, speech to text, transcription, Python, OpenAI, audio"
hide_toc: false
enable_toc: true
enable_toc_content: false
pinned: true
featured: true
hero_image: "/assets/blog2.jpg"
cover_image: "/post/whisper-speech-to-text-cover.webp"
categories: ["Artificial Intelligence"]
tags: ["whisper"]
archives: ["2026"]
---

![Transcribing a voice message with Whisper](/post/whisper-speech-to-text-cover.webp)

## Overview {data-icon="book"}

Whisper is OpenAI's speech recognition model: give it an audio file and it returns text. Transcription depends only on the audio itself, never on the app that recorded it. WeChat, Feishu, DingTalk, meetings, phone recordings — if you can export the audio, you can process it.

Below is a Python script that converts unsupported formats to mp3 first, then calls Whisper. It is handy for cleaning up voice messages, meeting notes and interview material.

## Prerequisites {data-icon="tools"}

### 1. Install ffmpeg

Used to convert ogg, amr and similar formats to mp3:

```bash
# Ubuntu / Debian
sudo apt-get install ffmpeg

# macOS
brew install ffmpeg
```

### 2. Install the OpenAI SDK

```bash
pip install --upgrade openai
```

### 3. Set the API key

The script reads the key from an environment variable, so never hardcode it:

```bash
export OPENAI_API_KEY="sk-..."
```

Calling the API uploads your audio to OpenAI. For private or unreleased material, deploy Whisper locally or get explicit permission first.

## Formats and limits {data-icon="file"}

The endpoint accepts `mp3`, `mp4`, `mpeg`, `mpga`, `m4a`, `wav` and `webm`, with a 25 MB limit per file. Split long recordings with ffmpeg before uploading.

Voice messages from WeChat usually come as `silk`, which ffmpeg cannot read directly — decode it to `wav` with `silk-v3-decoder` first. `amr` files can generally be converted to mp3 as-is.

## The Python script {data-icon="code"}

Save it as `whisper.py`:

```python
#!/usr/bin/env python3
import argparse
import subprocess
import sys
from pathlib import Path

from openai import OpenAI

SUPPORTED = {".mp3", ".mp4", ".mpeg", ".mpga", ".m4a", ".wav", ".webm"}
MAX_SIZE = 25 * 1024 * 1024


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("audio", type=Path)
    parser.add_argument("--language", default="zh", help="zh / en / auto")
    args = parser.parse_args()

    audio = args.audio
    if not audio.is_file():
        sys.exit(f"File not found: {audio}")

    if audio.suffix.lower() not in SUPPORTED:
        mp3 = audio.with_suffix(".mp3")
        try:
            subprocess.run(
                ["ffmpeg", "-y", "-i", str(audio), "-vn", "-ab", "192k", str(mp3)],
                check=True,
            )
        except FileNotFoundError:
            sys.exit("ffmpeg not found. Please install it first.")
        audio = mp3

    if audio.stat().st_size > MAX_SIZE:
        sys.exit("File exceeds 25 MB. Split the audio first.")

    client = OpenAI()
    kwargs = {"model": "whisper-1", "response_format": "text"}
    if args.language != "auto":
        kwargs["language"] = args.language

    with audio.open("rb") as f:
        print(client.audio.transcriptions.create(file=f, **kwargs))


if __name__ == "__main__":
    main()
```

## Usage {data-icon="play"}

```bash
# Chinese, zh is the default
python3 whisper.py voice-message.m4a

# Auto-detect the language
python3 whisper.py meeting.wav --language auto

# Force English
python3 whisper.py interview.mp3 --language en
```

Use `--language auto` when the recording is full of English technical terms. For heavily overlapping speakers or loud background music, denoise or separate the vocals first — the output will be noticeably more reliable.

## References {data-icon="link"}

- [OpenAI Speech to Text documentation](https://platform.openai.com/docs/guides/speech-to-text)
- [OpenAI Python SDK](https://github.com/openai/openai-python)
- [FFmpeg](https://ffmpeg.org/)
- [silk-v3-decoder (WeChat silk decoder)](https://github.com/kn007/silk-v3-decoder)
