import asyncio
import io
import os
import re
import socket
import webbrowser
from pathlib import Path
from typing import List, Tuple

import edge_tts
from aiohttp import web

BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"

FEATURED_VOICES = [
    # Khmer
    {
        "id": "km-KH-SreymomNeural",
        "name": "ស្រីមុំ (Sreymom)",
        "lang": "km",
        "langLabel": "ខ្មែរ",
        "gender": "Female",
        "style": "ទន់ភ្លន់ • ធម្មជាតិ",
        "styleEn": "Warm & Natural",
        "badge": "KM",
    },
    {
        "id": "km-KH-PisethNeural",
        "name": "ពិសិដ្ឋ (Piseth)",
        "lang": "km",
        "langLabel": "ខ្មែរ",
        "gender": "Male",
        "style": "ច្បាស់ • ម៉ឺងម៉ាត់",
        "styleEn": "Clear & Crisp",
        "badge": "KM",
    },
    # English
    {
        "id": "en-US-AvaMultilingualNeural",
        "name": "Ava (US)",
        "lang": "en",
        "langLabel": "English",
        "gender": "Female",
        "style": "ពិរោះ • Expressive",
        "styleEn": "Expressive & Warm",
        "badge": "EN",
    },
    {
        "id": "en-US-AndrewMultilingualNeural",
        "name": "Andrew (US)",
        "lang": "en",
        "langLabel": "English",
        "gender": "Male",
        "style": "ធម្មជាតិ • Natural",
        "styleEn": "Natural & Confident",
        "badge": "EN",
    },
    {
        "id": "en-US-EmmaMultilingualNeural",
        "name": "Emma (US)",
        "lang": "en",
        "langLabel": "English",
        "gender": "Female",
        "style": "រស់រវើក • Smooth",
        "styleEn": "Cheerful & Smooth",
        "badge": "EN",
    },
    {
        "id": "en-GB-SoniaNeural",
        "name": "Sonia (UK)",
        "lang": "en",
        "langLabel": "English",
        "gender": "Female",
        "style": "British • Elegant",
        "styleEn": "British Elegant",
        "badge": "UK",
    },
    {
        "id": "en-GB-RyanNeural",
        "name": "Ryan (UK)",
        "lang": "en",
        "langLabel": "English",
        "gender": "Male",
        "style": "British • Calm",
        "styleEn": "British Calm",
        "badge": "UK",
    },
    # Thai
    {
        "id": "th-TH-PremwadeeNeural",
        "name": "Premwadee (ไทย)",
        "lang": "th",
        "langLabel": "ไทย",
        "gender": "Female",
        "style": "ទន់ភ្លន់ • Natural",
        "styleEn": "Soft & Natural",
        "badge": "TH",
    },
    {
        "id": "th-TH-NiwatNeural",
        "name": "Niwat (ไทย)",
        "lang": "th",
        "langLabel": "ไทย",
        "gender": "Male",
        "style": "ច្បាស់ • Clear",
        "styleEn": "Clear & Steady",
        "badge": "TH",
    },
    # Chinese
    {
        "id": "zh-CN-XiaoxiaoNeural",
        "name": "Xiaoxiao (中文)",
        "lang": "zh",
        "langLabel": "中文",
        "gender": "Female",
        "style": "ធម្មជាតិ • Warm",
        "styleEn": "Warm & Lively",
        "badge": "ZH",
    },
    {
        "id": "zh-CN-YunxiNeural",
        "name": "Yunxi (中文)",
        "lang": "zh",
        "langLabel": "中文",
        "gender": "Male",
        "style": "ស្ងប់ស្ងាត់ • Calm",
        "styleEn": "Calm Narration",
        "badge": "ZH",
    },
    # Japanese
    {
        "id": "ja-JP-NanamiNeural",
        "name": "Nanami (日本語)",
        "lang": "ja",
        "langLabel": "日本語",
        "gender": "Female",
        "style": "ទន់ភ្លន់ • Gentle",
        "styleEn": "Gentle & Clear",
        "badge": "JA",
    },
    {
        "id": "ja-JP-KeitaNeural",
        "name": "Keita (日本語)",
        "lang": "ja",
        "langLabel": "日本語",
        "gender": "Male",
        "style": "ធម្មជាតិ • Natural",
        "styleEn": "Natural Tone",
        "badge": "JA",
    },
    # Korean
    {
        "id": "ko-KR-SunHiNeural",
        "name": "Sun-Hi (한국어)",
        "lang": "ko",
        "langLabel": "한국어",
        "gender": "Female",
        "style": "ពិរោះ • Clear",
        "styleEn": "Clear & Friendly",
        "badge": "KO",
    },
    # Vietnamese
    {
        "id": "vi-VN-HoaiMyNeural",
        "name": "Hoài My (Tiếng Việt)",
        "lang": "vi",
        "langLabel": "Tiếng Việt",
        "gender": "Female",
        "style": "ទន់ភ្លន់ • Natural",
        "styleEn": "Warm & Natural",
        "badge": "VI",
    },
    # French
    {
        "id": "fr-FR-DeniseNeural",
        "name": "Denise (Français)",
        "lang": "fr",
        "langLabel": "Français",
        "gender": "Female",
        "style": "ធម្មជាតិ • Elegant",
        "styleEn": "Natural & Elegant",
        "badge": "FR",
    },
]

DEFAULT_VOICE_BY_LANG = {
    "km": "km-KH-SreymomNeural",
    "en": "en-US-AvaMultilingualNeural",
    "th": "th-TH-PremwadeeNeural",
    "zh": "zh-CN-XiaoxiaoNeural",
    "ja": "ja-JP-NanamiNeural",
    "ko": "ko-KR-SunHiNeural",
    "vi": "vi-VN-HoaiMyNeural",
    "fr": "fr-FR-DeniseNeural",
}


def detect_language(text: str) -> Tuple[str, str]:
    """Detect the dominant script/language of text and return (lang_code, default_voice)."""
    if not text or not text.strip():
        return "km", DEFAULT_VOICE_BY_LANG["km"]

    khmer = len(re.findall(r"[\u1780-\u17FF]", text))
    thai = len(re.findall(r"[\u0E00-\u0E7F]", text))
    ja_kana = len(re.findall(r"[\u3040-\u30FF]", text))
    korean = len(re.findall(r"[\uAC00-\uD7AF\u1100-\u11FF]", text))
    cjk = len(re.findall(r"[\u4E00-\u9FFF]", text))
    viet = len(re.findall(r"[ăâđêôơưĂÂĐÊÔƠƯạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]", text))
    french = len(re.findall(r"[éèêëàâçîïôùûüÿœæÉÈÊËÀÂÇÎÏÔÙÛÜŸŒÆ]", text))
    latin = len(re.findall(r"[A-Za-z]", text))

    # Pick dominant non-Latin script first if present meaningfully
    non_latin = [
        ("km", khmer),
        ("th", thai),
        ("ja", ja_kana * 2 + (cjk if ja_kana > 0 else 0)),
        ("ko", korean),
        ("zh", cjk if ja_kana == 0 else 0),
    ]
    top_lang, top_count = max(non_latin, key=lambda x: x[1])
    if top_count >= 2 and top_count >= latin * 0.25:
        return top_lang, DEFAULT_VOICE_BY_LANG[top_lang]

    if viet >= 3 and viet >= french:
        return "vi", DEFAULT_VOICE_BY_LANG["vi"]
    if french >= 4 and viet == 0:
        return "fr", DEFAULT_VOICE_BY_LANG["fr"]
    if latin > 0:
        return "en", DEFAULT_VOICE_BY_LANG["en"]

    return "km", DEFAULT_VOICE_BY_LANG["km"]


def split_text_into_chunks(text: str, max_chars: int = 2400) -> List[str]:
    """Split long text cleanly along paragraph/sentence boundaries for reliable TTS."""
    text = text.strip()
    if len(text) <= max_chars:
        return [text]

    chunks: List[str] = []
    paragraphs = [p.strip() for p in re.split(r"\n+", text) if p.strip()]
    current = ""

    for para in paragraphs:
        if len(para) <= max_chars:
            if len(current) + len(para) + 1 <= max_chars:
                current = f"{current}\n{para}".strip()
            else:
                if current:
                    chunks.append(current)
                current = para
        else:
            if current:
                chunks.append(current)
                current = ""
            # Split long paragraph by Khmer/English sentence delimiters
            sentences = re.split(r"(?<=[។៕.!?])\s*", para)
            for sent in sentences:
                sent = sent.strip()
                if not sent:
                    continue
                if len(sent) > max_chars:
                    for i in range(0, len(sent), max_chars):
                        chunks.append(sent[i : i + max_chars])
                elif len(current) + len(sent) + 1 <= max_chars:
                    current = f"{current} {sent}".strip()
                else:
                    if current:
                        chunks.append(current)
                    current = sent

    if current:
        chunks.append(current)
    return chunks


def format_rate(rate_float: float) -> str:
    """Convert playback speed multiplier (0.5 - 2.0) to edge-tts rate string."""
    clamped = max(0.5, min(2.0, rate_float))
    pct = int(round((clamped - 1.0) * 100))
    return f"+{pct}%" if pct >= 0 else f"{pct}%"


def format_pitch(pitch_hz: int) -> str:
    """Convert pitch shift in Hz (-20 to +20) to edge-tts pitch string."""
    clamped = max(-20, min(20, int(pitch_hz)))
    return f"+{clamped}Hz" if clamped >= 0 else f"{clamped}Hz"


async def synthesize_mp3(text: str, voice: str, rate: str, pitch: str) -> bytes:
    """Synthesize text into MP3 bytes using Microsoft Edge Neural TTS."""
    chunks = split_text_into_chunks(text)
    buffer = io.BytesIO()

    for chunk in chunks:
        communicate = edge_tts.Communicate(
            text=chunk,
            voice=voice,
            rate=rate,
            pitch=pitch,
        )
        async for message in communicate.stream():
            if message["type"] == "audio":
                buffer.write(message["data"])

    return buffer.getvalue()


async def handle_index(_request: web.Request) -> web.FileResponse:
    return web.FileResponse(STATIC_DIR / "index.html")


async def handle_health(_request: web.Request) -> web.Response:
    return web.json_response({"status": "ok"})


async def handle_voices(_request: web.Request) -> web.Response:
    return web.json_response({"voices": FEATURED_VOICES})


async def handle_detect(request: web.Request) -> web.Response:
    try:
        data = await request.json()
    except Exception:
        return web.json_response({"error": "Invalid JSON"}, status=400)

    text = str(data.get("text", ""))
    lang, voice = detect_language(text)
    return web.json_response({"lang": lang, "voice": voice})


async def handle_tts(request: web.Request) -> web.Response:
    try:
        data = await request.json()
    except Exception:
        return web.json_response({"error": "Invalid JSON body"}, status=400)

    text = str(data.get("text", "")).strip()
    if not text:
        return web.json_response({"error": "Text cannot be empty"}, status=400)

    if len(text) > 20000:
        return web.json_response(
            {"error": "Text is too long (maximum 20,000 characters)"}, status=400
        )

    voice = str(data.get("voice", "")).strip()
    auto_detect = bool(data.get("autoDetect", False))

    if auto_detect or not voice:
        _, voice = detect_language(text)

    try:
        rate_val = float(data.get("rate", 1.0))
    except (TypeError, ValueError):
        rate_val = 1.0

    try:
        pitch_val = int(data.get("pitch", 0))
    except (TypeError, ValueError):
        pitch_val = 0

    rate_str = format_rate(rate_val)
    pitch_str = format_pitch(pitch_val)

    try:
        audio_bytes = await synthesize_mp3(text, voice, rate_str, pitch_str)
        if not audio_bytes:
            return web.json_response(
                {"error": "No audio generated for this text and voice."}, status=500
            )
    except Exception as exc:
        return web.json_response(
            {"error": f"TTS synthesis failed: {exc}"}, status=502
        )

    return web.Response(
        body=audio_bytes,
        content_type="audio/mpeg",
        headers={
            "X-Voice-Used": voice,
            "X-Char-Count": str(len(text)),
            "Cache-Control": "no-store",
        },
    )


@web.middleware
async def cors_middleware(request: web.Request, handler):
    if request.method == "OPTIONS":
        resp = web.Response(status=204)
    else:
        resp = await handler(request)
    resp.headers["Access-Control-Allow-Origin"] = "*"
    resp.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    resp.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization"
    resp.headers["Access-Control-Expose-Headers"] = "X-Voice-Used, X-Char-Count"
    return resp


async def handle_manifest(_request: web.Request) -> web.FileResponse:
    return web.FileResponse(STATIC_DIR / "manifest.json")


async def handle_sw(_request: web.Request) -> web.FileResponse:
    return web.FileResponse(
        STATIC_DIR / "sw.js",
        headers={"Service-Worker-Allowed": "/", "Cache-Control": "no-cache"},
    )


def create_app() -> web.Application:
    app = web.Application(client_max_size=1024 * 1024 * 2, middlewares=[cors_middleware])
    app.router.add_get("/", handle_index)
    app.router.add_get("/manifest.json", handle_manifest)
    app.router.add_get("/sw.js", handle_sw)
    app.router.add_get("/api/health", handle_health)
    app.router.add_get("/api/voices", handle_voices)
    app.router.add_post("/api/detect", handle_detect)
    app.router.add_post("/api/tts", handle_tts)
    app.router.add_static("/static/", STATIC_DIR, name="static")
    return app


def find_available_port(preferred: int = 8765) -> int:
    for port in range(preferred, preferred + 20):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(("127.0.0.1", port))
                return port
            except OSError:
                continue
    return preferred


if __name__ == "__main__":
    is_cloud = bool(os.environ.get("RENDER") or os.environ.get("RAILWAY_ENVIRONMENT"))
    default_host = "0.0.0.0" if is_cloud else "127.0.0.1"
    host = os.environ.get("HOST", default_host)
    port = int(os.environ.get("PORT", find_available_port(8765)))
    no_browser = os.environ.get("NO_BROWSER", "0") == "1" or is_cloud or host == "0.0.0.0"
    url = f"http://127.0.0.1:{port}"
    print(f"\n  Samleng AI (Text-to-Speech Studio)")
    print(f"  Listening on: http://{host}:{port}\n")

    if not no_browser:
        # Open browser shortly after startup
        async def _open_browser_later(_app: web.Application) -> None:
            async def _delayed():
                await asyncio.sleep(0.8)
                webbrowser.open(url)
            asyncio.create_task(_delayed())

        app = create_app()
        app.on_startup.append(_open_browser_later)
    else:
        app = create_app()

    web.run_app(app, host=host, port=port, print=None)
