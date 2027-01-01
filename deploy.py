import sys, json, urllib.request, urllib.error, uuid, pathlib
sys.path.insert(0, "/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import add_surrogate_to_request, read_json_response
ACC = "4889c4c246af8d41417b335cf43bf35b"
ZONE = "c64bb81c4c4c8283243b71389aea9ade"  # kubobeem.com
NAME = "kubobeem-com-redirect"
def cf(method, path, data=None, ctype="application/json"):
    req = urllib.request.Request("https://api.cloudflare.com/client/v4" + path, data=data, method=method)
    if ctype: req.add_header("content-type", ctype)
    add_surrogate_to_request(req, "custom.cloudflare", allowed_hosts=["api.cloudflare.com"])
    try:
        with urllib.request.urlopen(req, timeout=120) as r: return r.status, read_json_response(r)
    except urllib.error.HTTPError as e:
        b = e.read().decode("utf-8", "replace")
        try: return e.code, json.loads(b)
        except Exception: return e.code, {"raw": b[:500]}
script = (pathlib.Path(__file__).parent / "src/index.js").read_text()
meta = {"main_module": "index.js", "compatibility_date": "2026-12-24"}
boundary = "----" + uuid.uuid4().hex
body = b""
for name, ctype, content in [("metadata", "application/json", json.dumps(meta)),
                             ("index.js", "application/javascript+module", script)]:
    body += f"--{boundary}\r\nContent-Disposition: form-data; name=\"{name}\"; filename=\"{name}\"\r\nContent-Type: {ctype}\r\n\r\n".encode() + content.encode() + b"\r\n"
body += f"--{boundary}--\r\n".encode()
s, r = cf("PUT", f"/accounts/{ACC}/workers/scripts/{NAME}", body, f"multipart/form-data; boundary={boundary}")
print("deploy", s, json.dumps(r)[:300])
if s >= 400: sys.exit(1)
s, r = cf("GET", f"/zones/{ZONE}/workers/routes")
existing = {x["pattern"] for x in (r.get("result") or [])}
print("routes existing", s, sorted(existing))
for pattern in ["kubobeem.com/*", "www.kubobeem.com/*"]:
    if pattern in existing: continue
    s, r = cf("POST", f"/zones/{ZONE}/workers/routes",
              json.dumps({"pattern": pattern, "script": NAME}).encode())
    print("route", pattern, s, json.dumps(r)[:300])
