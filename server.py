import http.server
import mimetypes
import pathlib
import socketserver

ROOT = pathlib.Path(__file__).parent.resolve()
PORT = 3890

class AewinHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def guess_type(self, path):
        p = pathlib.Path(path)
        if p.suffix == "":
            return "text/html; charset=utf-8"
        if p.suffix == ".webmanifest":
            return "application/manifest+json"
        return super().guess_type(path)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, format, *args):
        pass

class ReusableTCPServer(socketserver.ThreadingTCPServer):
    allow_reuse_address = True

if __name__ == "__main__":
    with ReusableTCPServer(("127.0.0.1", PORT), AewinHandler) as httpd:
        httpd.serve_forever()
