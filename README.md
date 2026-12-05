# Paper Studio
A small, offline-first PDF toolkit. No account, upload, telemetry, or network requests are needed for processing.

## Use it
Open **paper-studio.html** in your browser (download the file first if viewing it on GitHub). Use the included example PDFs to try both modes without using any personal documents.

- **Merge PDFs**: add two or more PDFs, arrange files or use the page thumbnails to interleave individual pages across files. Drag a page onto another page to insert it before that page, or choose Move… for an exact target or output position. Reset page order restores the original file grouping.
- **Split / Extract**: enter page numbers or inclusive ranges (for example, `1–3, 5`). Download a single combined PDF, a PDF per comma-separated group, or one per page. Use thumbnails to identify the pages; output order follows what you enter. Repeated pages are permitted.

- **Organize Pages**: open one PDF, reorder with the thumbnails or page buttons, rotate pages, duplicate them, or remove them. Undo edits, reset the original order and rotation, and export a new copy.

- **Compress PDF**: use Keep selectable text and links for non-rasterized repacking and compression of compatible embedded images (transparent images and masks are preserved), or flatten scanned PDFs with High, Balanced, or Small quality. Set an optional decimal MB target. The tool shows the original size, result size, savings, and whether the target was met. Flattening removes searchable/selectable text, links, forms, and digital signatures. Use the original for signed documents.

- **Annotate PDF**: preview each page, place text or a note callout, or drag to add a highlight, arrow, rectangle or oval. Choose color, move between pages, undo marks, and export a new copy. Marks become visible page content, not editable reader comments. This is not redaction or an existing-text editor.

- **Numbers / Watermark**: preview and apply numbers, a text watermark, or both. Each has its own page ranges. Numbering counts selected pages in document order, starting at the number you choose. Change position, watermark color, opacity, and font size (6–300 pt, or Auto) before export.

- **Edit PDF Text (preview)**: replace supported text fragments in place and see the actual edited PDF before downloading a copy. The editor detects supported text fragments, readable but unsupported text, and pages with no selectable text. It supports plain ASCII in direct page text using standard fonts and certain embedded TrueType subsets when the original glyphs can be verified. It does not OCR scans, edit most embedded/custom fonts, reflow paragraphs, or redact confidential text.

- **Fill & Sign**: fill supported standard PDF form fields and place a typed or drawn visible signature, or add text to a static form. Existing certificate signatures and XFA forms are not supported. This tool does not issue a digital certificate.

- **PDF to Image**: convert all or selected pages to PNG or JPG. Choose a 1×–4× scale and JPG quality. Download individual pages or one ZIP. Exports are limited to 80 pages and 160 MB per batch.

- **PDF to Word**: export selectable text as editable .docx, with basic sizing and source-page breaks. Choose specific pages or all pages. Image-only pages are labeled in mixed exports; no OCR, images, or reconstructed table and column formatting.

Original files stay unchanged. Password-protected PDFs are not supported; uncommon fonts may not render exactly in previews; advanced features such as document-level bookmarks, interactive form behavior or signatures may not be preserved in the new PDF.

## Images, simplified.
Use the **Image tools** workspace to resize an image by pixels, change quality or try for a target file size, and convert to JPG, PNG or WebP. Compare both previews and actual file sizes before downloading. PNG and WebP retain transparency; JPG exports with a white background. HEIC input depends on the browser’s native decoder. Nothing is uploaded.

**Crop, rotate & flip** supports free or preset ratios, draggable crop corners, exact pixel coordinates, 90° rotations, and both flip directions. The crop follows the chosen area when you rotate or flip. Export as PNG, JPG, or WebP.

**Images to PDF** combines up to 40 photos or screenshots into a PDF. Reorder or remove thumbnails and choose Letter, A4, or pages sized to the individual images. Each image is centered, never cropped or stretched. All processing stays in your browser. Known limitation: some WebP files with an embedded orientation tag may appear sideways in the PDF. Use Crop, rotate & flip to save an upright PNG or JPG first if needed.

**Blur & Cover** applies blur or opaque rectangles to a fresh image. Use a solid cover for private details. Check the export before sharing; editing does not alter the original.

**Image Watermark** adds editable-before-export text or an uploaded logo, with size, corner/center positioning and opacity controls.

**Inspect & Remove Metadata** checks common metadata in supported raster formats and saves a freshly encoded copy. It does not hide visible details or promise anonymity. Re-encoding may change compression or color handling.

## Roadmap
1. Merge PDFs and Split / Extract (current).
2. Organize Pages, plus cross-document Merge and Split thumbnails (current).
3. Compress PDF and Annotate (current).
4. Page Numbers / Watermarks and Edit Existing Text preview (current).
5. Fill & Sign and PDF to Image (current).

## Rebuild
Download npm's `pdf-lib@1.17.1` package; extract its `package/dist/pdf-lib.min.js`. Download npm's `pdfjs-dist@4.10.38` package and extract its `package/legacy/build/pdf.min.mjs` and `package/legacy/build/pdf.worker.min.mjs` files. Run `python3 build.py PATH_TO_PDF_LIB_MIN_JS PATH_TO_PDFJS_MJS PATH_TO_PDFJS_WORKER_MJS`. The generated app embeds both dependencies and their licenses; it does not use a CDN.

Run the core tests with `node test.cjs PATH_TO_PDF_LIB_MIN_JS`.
