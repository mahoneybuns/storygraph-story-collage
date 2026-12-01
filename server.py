from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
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


if __name__ == "__main__":
    port = 5173
    ThreadingHTTPServer(("127.0.0.1", port), Handler).serve_forever()
