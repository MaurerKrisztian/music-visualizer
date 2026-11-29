"""Downloads the Creative Commons sample tracks and cuts them into short
excerpts for the Audio tab.

All tracks are by Kevin MacLeod (incompetech.com), licensed under Creative
Commons: By Attribution 4.0 (https://creativecommons.org/licenses/by/4.0/).
Changes made: a 70 s excerpt of each track, a fade-out at the end, loudness
evened out between tracks, re-encoded to 128 kbps MP3. The credit is shown in
the app when a sample is loaded and listed in the README.

Usage: python3 scripts/fetch-cc-samples.py [id ...]   (default: all)
Writes src/assets/cc-<id>.mp3. Needs ffmpeg with libmp3lame.
"""
import json
import os
import subprocess
import sys
import urllib.parse
import urllib.request

# id, title on incompetech.com, excerpt start (s)
TRACKS = [
    ('lofi', 'Study And Relax', 0),
    ('house', 'Brain Dance', 0),
    ('rock', 'Exhilarate', 0),
    ('metal', 'Metalmania', 0),
    ('jazz', 'Deuces', 0),
    ('piano', 'Facile', 0),
    ('hiphop', 'Vicious', 0),
    ('funk', 'Funky Chunk', 0),
    ('synthwave', 'Newer Wave', 0),
    ('ambient', 'Orion 300XB', 123),
]
LENGTH = 70.0
FADE_OUT = 3.0
BASE = 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/'

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cache = os.path.join(root, 'dev', 'cc-cache')  # full downloads, not committed
out_dir = os.path.join(root, 'src', 'assets')


def download(title: str) -> str:
    os.makedirs(cache, exist_ok=True)
    path = os.path.join(cache, title + '.mp3')
    if not os.path.exists(path):
        url = BASE + urllib.parse.quote(title + '.mp3')
        print('  downloading', url)
        with urllib.request.urlopen(url, timeout=120) as r, open(path + '.part', 'wb') as f:
            f.write(r.read())
        os.replace(path + '.part', path)
    return path


def ffmpeg(*args: str) -> str:
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostdin', '-y', *args], capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit(r.stderr)
    return r.stderr


def make(sid: str, title: str, start: float) -> None:
    print(f'{sid}: "{title}" from {start:g} s')
    src = download(title)
    cut = ['-ss', str(start), '-t', str(LENGTH), '-i', src]
    fades = (f'afade=t=in:d=0.4,' if start > 0 else '') + f'afade=t=out:st={LENGTH - FADE_OUT}:d={FADE_OUT}'
    # two-pass loudness normalisation (linear gain), true peak kept under -1.5 dBFS
    log = ffmpeg(*cut, '-af', f'{fades},loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-')
    m = json.loads(log[log.rindex('{'):log.rindex('}') + 1])
    norm = (
        f"loudnorm=I=-14:TP=-1.5:LRA=11:linear=true:measured_I={m['input_i']}:measured_TP={m['input_tp']}"
        f":measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}"
    )
    out = os.path.join(out_dir, f'cc-{sid}.mp3')
    ffmpeg(*cut, '-af', f'{fades},{norm}', '-map', '0:a:0', '-vn', '-ar', '44100', '-ac', '2', '-c:a', 'libmp3lame', '-b:a', '128k',
           '-map_metadata', '-1', '-metadata', f'title={title}', '-metadata', 'artist=Kevin MacLeod',
           '-metadata', 'comment=incompetech.com, CC BY 4.0 (excerpt)', out)
    print(f'  -> {os.path.relpath(out, root)} ({os.path.getsize(out) // 1024} KB)')


if __name__ == '__main__':
    want = set(sys.argv[1:])
    for sid, title, start in TRACKS:
        if not want or sid in want:
            make(sid, title, start)
