"""Build web assets from the supplied Havenworth logo artwork (requires Pillow)."""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "brand" / "source"
PUBLIC = ROOT / "public"
RESAMPLE = Image.Resampling.LANCZOS

def clean_paper(image):
    """Make the near-white paper blend into the site's ivory surface."""
    image = image.convert("RGB")
    pixels = []
    for red, green, blue in image.getdata():
        if min(red, green, blue) >= 225 and max(red, green, blue) - min(red, green, blue) <= 22:
            pixels.append((255, 255, 255))
        else:
            pixels.append((red, green, blue))
    image.putdata(pixels)
    return image

def reverse_wordmark(image):
    """Separate the supplied green and gold lettering from its white paper."""
    pixels = []
    for red, green, blue in image.convert("RGB").getdata():
        if min(red, green, blue) >= 225 and max(red, green, blue) - min(red, green, blue) <= 22:
            pixels.append((0, 0, 0, 0))
        elif red > green + 6 and green > blue + 10:
            alpha = min(255, max(0, round(255 * (255 - blue) / 201)))
            pixels.append((226, 189, 112, alpha))
        else:
            alpha = min(255, max(0, round(255 * (765 - red - green - blue) / 657)))
            pixels.append((244, 239, 218, alpha))
    result = Image.new("RGBA", image.size)
    result.putdata(pixels)
    return result

with Image.open(SOURCE / "horizontal.jpg") as image:
    # Keep the supplied lettering and gold rule. The crest is reserved for the favicon.
    wordmark = clean_paper(image.crop((375, 158, 1235, 324)))
    wordmark.save(PUBLIC / "havenworth-wordmark.webp", lossless=True)
    master = Image.new("RGB", (1600, 600), "white")
    lettering = wordmark.resize((1480, 286), RESAMPLE)
    master.paste(lettering, (60, 157))
    master.save(PUBLIC / "havenworth-header.png", optimize=True)
    reversed_wordmark = reverse_wordmark(wordmark)
    reversed_wordmark.save(PUBLIC / "havenworth-wordmark-dark.png", optimize=True)
    reversed_master = Image.new("RGBA", (1600, 600))
    reversed_master.paste(reversed_wordmark.resize((1480, 286), RESAMPLE), (60, 157))
    reversed_master.save(PUBLIC / "havenworth-header-dark.png", optimize=True)

with Image.open(SOURCE / "crest.jpg") as image:
    crest = image.crop((125, 125, 1130, 1130))
    icon = ImageOps.fit(crest, (256, 256), method=RESAMPLE)
    icon.save(PUBLIC / "favicon.png", optimize=True)
    icon.save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])

with Image.open(SOURCE / "office-building.jpg") as image:
    image.save(PUBLIC / "office-building.webp", quality=87, method=6)
