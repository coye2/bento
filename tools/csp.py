# Run after editing index.html's <script>: python3 tools/csp.py
# Updates the script hash in _headers' Content-Security-Policy so the page keeps working.
import re, hashlib, base64, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
html = (root / 'index.html').read_text()
hashes = ' '.join("'sha256-" + base64.b64encode(hashlib.sha256(s.encode()).digest()).decode() + "'"
                  for s in re.findall(r'<script>(.*?)</script>', html, re.S))
h = root / '_headers'
t = re.sub(r"script-src 'self'[^;]*;", "script-src 'self' " + hashes + ";", h.read_text())
h.write_text(t)
print('CSP script hash updated:', hashes)
