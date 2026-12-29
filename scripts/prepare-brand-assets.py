"""Prepare the supplied Havenworth logos for the web (requires Pillow)."""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "brand" / "source"
PUBLIC = ROOT / "public"
RESAMPLE = Image.Resampling.LANCZOS


def clean_paper(image):
    """Remove near-white paper from the margins while retaining the artwork."""
    image = image.convert("RGB")
    pixels = []
    for red, green, blue in image.getdata():
        if min(red, green, blue) >= 225 and max(red, green, blue) - min(red, green, blue) <= 22:
            pixels.append((255, 255, 255))
        else:
            pixels.append((red, green, blue))
    image.putdata(pixels)
    return image


with Image.open(SOURCE / "horizontal.jpg") as image:
    clean_paper(image).resize((1600, 600), RESAMPLE).save(
        PUBLIC / "havenworth-header-logo.png", optimize=True
    )

with Image.open(SOURCE / "stacked.jpg") as image:
    clean_paper(image.crop((105, 242, 920, 790))).save(
        PUBLIC / "havenworth-footer.webp", lossless=True
    )

with Image.open(SOURCE / "crest.jpg") as image:
    crest = image.crop((125, 125, 1130, 1130))
    icon = ImageOps.fit(crest, (256, 256), method=RESAMPLE)
    icon.save(PUBLIC / "favicon.png", optimize=True)
    icon.save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
