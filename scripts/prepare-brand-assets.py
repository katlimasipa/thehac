"""Prepare the supplied Havenworth logos for the web (requires Pillow)."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "brand" / "source"
PUBLIC = ROOT / "public"
RESAMPLE = Image.Resampling.LANCZOS


def remove_paper(image):
    """Make the light paper transparent while retaining the supplied artwork."""
    pixels = []
    for rgb in image.convert("RGB").getdata():
        low, high = min(rgb), max(rgb)
        if low >= 225 and high - low < 18:
            pixels.append((0, 0, 0, 0))
        elif low <= 190:
            pixels.append((*rgb, 255))
        else:
            alpha = max(0.0, min(1.0, (248 - low) / 58))
            if alpha < 0.04:
                pixels.append((0, 0, 0, 0))
            else:
                colors = tuple(max(0, min(255, round((c - 255 * (1 - alpha)) / alpha))) for c in rgb)
                pixels.append((*colors, round(alpha * 255)))
    result = Image.new("RGBA", image.size)
    result.putdata(pixels)
    return result


def trim_art(image, padding=16):
    mask = image.getchannel("A").point(lambda value: 255 if value >= 64 else 0)
    left, top, right, bottom = mask.getbbox()
    return image.crop((max(0, left - padding), max(0, top - padding),
                       min(image.width, right + padding), min(image.height, bottom + padding)))


def fit_on_canvas(image, size, max_size, background=(0, 0, 0, 0)):
    scale = min(max_size[0] / image.width, max_size[1] / image.height)
    resized = image.resize((round(image.width * scale), round(image.height * scale)), RESAMPLE)
    canvas = Image.new("RGBA", size, background)
    canvas.alpha_composite(resized, ((size[0] - resized.width) // 2, (size[1] - resized.height) // 2))
    return canvas


with Image.open(SOURCE / "horizontal.png") as source:
    horizontal = trim_art(remove_paper(source))
    fit_on_canvas(horizontal, (1600, 600), (1570, 230)).save(
        PUBLIC / "havenworth-header-logo.png", optimize=True)

with Image.open(SOURCE / "stacked.png") as source:
    trim_art(remove_paper(source), 24).save(PUBLIC / "havenworth-footer.webp", lossless=True)

with Image.open(SOURCE / "monogram.png") as source:
    monogram = trim_art(source.convert("RGBA"), 12)
    favicon = fit_on_canvas(monogram, (256, 256), (236, 220), (255, 255, 255, 255))
    favicon.save(PUBLIC / "favicon.png", optimize=True)
    favicon.save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
