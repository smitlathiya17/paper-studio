from pathlib import Path
import re
from base64 import b64encode
from sys import argv
base = Path(__file__).parent
vendor = Path(argv[1]).read_text()
vendor = vendor.split('//# sourceMappingURL=')[0]
license_notice = (base / 'THIRD-PARTY-LICENSE.txt').read_text().replace('--', '—')
html = (base / 'interface.html').read_text()
html = html.replace('/* VENDOR */', vendor.replace('</script', '<\\/script')).replace('/* ENGINE */', (base / 'engine.js').read_text()).replace('/* APP */', (base / 'app.js').read_text())
# Use the prebundled browser portions directly rather than importing blob URLs.
# PDF.js detects its preloaded WorkerMessageHandler and uses its in-page transport.
def classic_bundle(path, global_name):
    raw = Path(path).read_text().split('//# sourceMappingURL=')[0]
    match = re.search(r'export\{([^{}]+)\};\s*$', raw)
    if not match:
        raise ValueError('Unsupported PDF.js build: '+path)
    pairs = [p.strip().split(' as ') for p in match.group(1).split(',')]
    exports = ','.join((p[-1]+':'+p[0]) for p in pairs)
    body = raw[:match.start()].replace('import.meta.url', '""')
    return "(()=>{'use strict';\n"+body+"\nglobalThis."+global_name+"={"+exports+"};})();"

html = html.replace('/* PDF_WORKER */', b64encode(classic_bundle(argv[3], 'pdfjsWorker').encode()).decode())
html = html.replace('/* PDFJS */', b64encode(classic_bundle(argv[2], 'paperPDFJS').encode()).decode())
html = html.replace('/* PREVIEW */', (base / 'preview.js').read_text())
html = html.replace('/* ORGANIZE */', (base / 'organize.js').read_text())
html = html.replace('/* COMPRESS */', (base / 'compress.js').read_text())
html = html.replace('/* ANNOTATE */', (base / 'annotate.js').read_text())
html = html.replace('/* STAMP */', (base / 'stamp.js').read_text())
html = html.replace('/* TEXT_ENGINE */', (base / 'text-engine.js').read_text())
html = html.replace('/* EDIT_TEXT */', (base / 'edit-text.js').read_text())
html = html.replace('/* FILL_ENGINE */', (base / 'fill-engine.js').read_text())
html = html.replace('/* FILL_SIGN */', (base / 'fill-sign.js').read_text())
html = html.replace('/* IMAGE_EXPORT */', (base / 'image-export.js').read_text())
html = html.replace('/* ZIP */', (base / 'zip.js').read_text())
html = html.replace('/* WORD_ENGINE */', (base / 'word-engine.js').read_text())
html = html.replace('/* WORD_EXPORT */', (base / 'word-export.js').read_text())
html = html.replace('/* PHOTO_ENGINE */', (base / 'photo-engine.js').read_text())
html = html.replace('/* PHOTO */', (base / 'photo.js').read_text())
html = html.replace('/* CROP_ENGINE */', (base / 'crop-engine.js').read_text())
html = html.replace('/* CROP */', (base / 'crop.js').read_text())
html = html.replace('/* IMAGES_TO_PDF */', (base / 'images-to-pdf.js').read_text())
html = html.replace('/* IMAGE_MARKS */', (base / 'image-marks.js').read_text())
html = html.replace('<!-- METADATA_PANE -->', (base / 'metadata-pane.html').read_text())
html = html.replace('/* IMAGE_METADATA */', (base / 'image-metadata.js').read_text())
license_notice += '\n\nPDF.js (Apache 2.0)\n' + (base / 'PDFJS-LICENSE.txt').read_text().replace('--','—')
html = html.replace('<!doctype html>', '<!doctype html>\n<!--\n'+license_notice+'\n-->')
(base/'dist').mkdir(exist_ok=True)
(base/'paper-studio.html').write_text(html)
(base/'dist/index.html').write_text(html)
