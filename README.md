# StoryGraph / Goodreads story collages

A small local site that reads a **StoryGraph** or **Goodreads** CSV export and turns book covers into Instagram Story–sized collages (1080×1920). **Download video** exports a 1080×1920 MP4 at 30 fps.

## How to export

**StoryGraph:** [app.thestorygraph.com](https://app.thestorygraph.com/) → Account → Export library.

**Goodreads:** My Books → Import and export → Export library. Use `goodreads_library_export.csv`.

The file is one row per book. Cover images are not in the export (except lookups by ISBN / title). Goodreads includes page counts; StoryGraph moods appear on stat stories when you used them.

## Run it

Serve the folder (opening `index.html` as a file often blocks cover lookups):

```powershell
cd C:\Users\mahon\storygraph-story-collage
python server.py
```

`server.py` is a tiny static server that sets the right JavaScript MIME type (needed for ES modules on Windows).

Then open [http://localhost:5173](http://localhost:5173).

## Use it

1. Drop a StoryGraph or Goodreads CSV, or click **Try sample library**.
2. Filter by year, month, and read status.
3. Click covers to add them to the story (order is the order you click).
4. Pick a layout and color theme, edit the title, then **Download video**.

Everything stays in the browser. The CSV is not uploaded anywhere.
