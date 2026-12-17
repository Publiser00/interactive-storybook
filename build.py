"""선택하며 배우는 인터랙티브 동화 단일 HTML 생성기. Python 3.8 이상."""
import base64
import zipfile
import html
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
TOKENS = re.compile(r'@@(text|base64|frame)\[([a-zA-Z0-9_./-]+)\]@@')

def assemble(relative, media):
    path = (ROOT / relative).resolve()
    if ROOT not in path.parents:
        raise ValueError(relative)
    text = path.read_bytes().decode('utf-8')

    def insert(match):
        kind, name = match.groups()
        child = (ROOT / name).resolve()
        if ROOT not in child.parents:
            raise ValueError(name)
        if kind == 'base64':
            data = child.read_bytes() if child.is_file() else media.read(name)
            return base64.b64encode(data).decode('ascii')
        value = assemble(name, media)
        return html.escape(value, quote=True) if kind == 'frame' else value

    return TOKENS.sub(insert, text)

if __name__ == '__main__':
    output = ROOT / 'dist' / 'index.html'
    output.parent.mkdir(exist_ok=True)
    with zipfile.ZipFile(ROOT / 'assets.zip') as media:
        output.write_bytes(assemble('host.html', media).encode('utf-8'))
    print(output)
