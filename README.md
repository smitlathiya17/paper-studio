# Paper Studio
A small, offline-first PDF toolkit. No account, upload, telemetry, or network requests are needed for processing.

## Use it
Open **paper-studio.html** in your browser (download the file first if viewing it on GitHub). Use the included example PDFs to try both modes without using any personal documents.

- **Merge PDFs**: add two or more PDFs, arrange files or use the page thumbnails to interleave individual pages across files. Drag a page onto another page to insert it before that page, or choose Move… for an exact target or output position. Reset page order restores the original file grouping.
- **Split / Extract**: enter page numbers or inclusive ranges (for example, `1–3, 5`). Download a single combined PDF, a PDF per comma-separated group, or one per page. Use thumbnails to identify the pages; output order follows what you enter. Repeated pages are permitted.

Original files stay unchanged. Password-protected PDFs are not supported; uncommon fonts may not render exactly in previews; advanced features such as document-level bookmarks, interactive form behavior or signatures may not be preserved in the new PDF.

## Roadmap
1. Merge PDFs and Split / Extract (current).
2. Cross-document Merge and Split thumbnails (current). Other organizing tools, such as rotation or duplicate/delete controls, are not part of this version.
3. Compress and Annotate.
4. Page Numbers / Watermarks and Edit Existing Text.

## Rebuild
Download npm's `pdf-lib@1.17.1` package; extract its `package/dist/pdf-lib.min.js`. Download npm's `pdfjs-dist@4.10.38` package and extract its `package/legacy/build/pdf.min.mjs` and `package/legacy/build/pdf.worker.min.mjs` files. Run `python3 build.py PATH_TO_PDF_LIB_MIN_JS PATH_TO_PDFJS_MJS PATH_TO_PDFJS_WORKER_MJS`. The generated app embeds both dependencies and their licenses; it does not use a CDN.

Run the core tests with `node test.cjs PATH_TO_PDF_LIB_MIN_JS`.
