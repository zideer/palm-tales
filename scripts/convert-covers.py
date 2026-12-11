import glob
import os
import re
from PIL import Image

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
raw_dir = os.path.join(root, 'vibe_images')
out_dir = os.path.join(root, 'public', 'images', 'stories')
deco_dir = os.path.join(root, 'public', 'images', 'decorations')

processed = 0

for path in sorted(glob.glob(os.path.join(raw_dir, 'cover-*.png'))):
    name = os.path.basename(path)
    m = re.match(r'cover-(\d{2,3})-(.+)_\d+_[0-9a-f]+\.png$', name)
    if not m:
        continue
    num, slug = m.group(1), m.group(2)
    target = os.path.join(out_dir, f'{num}-{slug}.webp')
    if os.path.exists(target):
        continue
    im = Image.open(path).convert('RGB')
    w, h = im.size
    im = im.crop((0, 0, w, h - 48)).resize((1024, 720), Image.LANCZOS)
    im.save(target, 'WEBP', quality=84, method=6)
    processed += 1
    print(f'story {num}-{slug}.webp')

for path in sorted(glob.glob(os.path.join(raw_dir, 'theme-*.png'))):
    name = os.path.basename(path)
    m = re.match(r'theme-(.+)_\d+_[0-9a-f]+\.png$', name)
    if not m:
        continue
    slug = m.group(1)
    target = os.path.join(deco_dir, f'cat-{slug}.webp')
    if os.path.exists(target):
        continue
    im = Image.open(path).convert('RGB')
    w, h = im.size
    im = im.crop((0, 0, w, h - 48)).resize((1024, 976), Image.LANCZOS)
    im.save(target, 'WEBP', quality=84, method=6)
    processed += 1
    print(f'theme cat-{slug}.webp')

print(f'done, {processed} converted')
