from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen
import mimetypes

mimetypes.add_type("text/javascript", ".js")
mimetypes.add_type("text/css", ".css")
mimetypes.add_type("text/csv", ".csv")


class Handler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".mjs": "text/javascript",
        ".css": "text/css",
        ".csv": "text/csv",
        ".html": "text/html",
        ".json": "application/json",
    }

    def do_GET(self):
        if self.path.startswith("/ol/"):
            self.proxy_openlibrary()
            return
        SimpleHTTPRequestHandler.do_GET(self)

    def proxy_openlibrary(self):
        dest = "https://openlibrary.org/" + self.path[4:]
        if ".." in dest or not dest.startswith("https://openlibrary.org/"):
            self.send_error(400)
            return
        try:
            req = Request(
                dest,
                headers={
                    "User-Agent": "storygraph-story-collage/1",
                    "Accept": "application/json",
                },
            )
            with urlopen(req, timeout=20) as resp:
                body = resp.read()
                status = getattr(resp, "status", 200)
                ctype = resp.headers.get("Content-Type", "application/json")
            self.send_response(status)
            self.send_header("Content-Type", ctype)
            self.send_header("Cache-Control", "public, max-age=300")
            self.end_headers()
            self.wfile.write(body)
        except HTTPError as err:
            self.send_error(err.code)
        except (URLError, TimeoutError, OSError):
            self.send_error(502)

    def log_message(self, format, *args):
        pass


if __name__ == "__main__":
    port = 5173
    ThreadingHTTPServer(("127.0.0.1", port), Handler).serve_forever()
