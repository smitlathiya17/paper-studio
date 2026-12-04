from pathlib import Path
from sys import argv
base = Path(__file__).parent
vendor = Path(argv[1]).read_text()
vendor = vendor.split('//# sourceMappingURL=')[0]
license_notice = (base / 'THIRD-PARTY-LICENSE.txt').read_text().replace('--', '—')
html = (base / 'interface.html').read_text()
html = html.replace('/* VENDOR */', vendor.replace('</script', '<\\/script')).replace('/* ENGINE */', (base / 'engine.js').read_text()).replace('/* APP */', (base / 'app.js').read_text())
html = html.replace('<!doctype html>', '<!doctype html>\n<!--\n'+license_notice+'\n-->')
(base/'dist').mkdir(exist_ok=True)
(base/'paper-studio.html').write_text(html)
(base/'dist/index.html').write_text(html)
