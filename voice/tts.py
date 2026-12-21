# The host's voice: Kokoro (a small neural voice that runs on this Mac).
# Started by play.sh; server.js asks it for speech and falls back to macOS "say" if it isn't running.
import io, os, sys, urllib.parse
from http.server import BaseHTTPRequestHandler, HTTPServer
import soundfile as sf
from kokoro_onnx import Kokoro

here = os.path.dirname(os.path.abspath(__file__))
kokoro = Kokoro(os.path.join(here, "kokoro-v1.0.onnx"), os.path.join(here, "voices-v1.0.bin"))
VOICE = os.environ.get("VOICE", "af_heart")

class H(BaseHTTPRequestHandler):
    def do_GET(self):
        text = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query).get("t", [""])[0][:500]
        if not text:
            self.send_response(200); self.end_headers(); self.wfile.write(b"ok"); return
        samples, rate = kokoro.create(text, voice=VOICE, speed=1.0, lang="en-us")
        buf = io.BytesIO(); sf.write(buf, samples, rate, format="WAV")
        self.send_response(200); self.send_header("Content-Type", "audio/wav"); self.end_headers(); self.wfile.write(buf.getvalue())
    def log_message(self, *a): pass

HTTPServer(("127.0.0.1", int(sys.argv[1]) if len(sys.argv) > 1 else 8413), H).serve_forever()
