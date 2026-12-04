# Paper Studio
A small, offline-first PDF toolkit. No account, upload, telemetry, or network requests are needed for processing.

## Use it
Open **paper-studio.html** in your browser (download the file first if viewing it on GitHub). Use the included example PDFs to try both modes without using any personal documents.

- **Merge PDFs**: add two or more PDFs, arrange whole files with Move up/Move down, then download the combined PDF.
- **Split / Extract**: enter page numbers or inclusive ranges (for example, `1–3, 5`). Download a single combined PDF, a PDF per comma-separated group, or one per page. Page order follows what you enter. Repeated pages are permitted.

Original files stay unchanged. Password-protected PDFs are not supported; advanced features such as document-level bookmarks, interactive form behavior or signatures may not be preserved in the new PDF.

## Roadmap
1. Merge PDFs and Split / Extract (current).
2. Organize Pages: thumbnail workspace.
3. Compress and Annotate.
4. Page Numbers / Watermarks and Edit Existing Text.

## Rebuild
Download npm's `pdf-lib@1.17.1` package; extract its `package/dist/pdf-lib.min.js`. Run `python3 build.py PATH_TO_PDF_LIB_MIN_JS`. The generated single-file app includes the library's MIT license.

Run the core tests with `node test.cjs PATH_TO_PDF_LIB_MIN_JS`.
