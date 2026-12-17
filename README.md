# Oceanami Tools

Three small, free file utilities written in vanilla JavaScript. Files are processed in your browser. There are no accounts, tracking scripts or server uploads.

**[Open the tools](https://rawcdn.githack.com/Ocennami/oceanami-tools/v1.0.0/index.html)** or download the repository as a ZIP, extract it and open index.html in a modern desktop browser. Try a sample first, then select your own file and download the result.

| Free utility | Example | Optional offline edition on Ko-fi |
| --- | --- | --- |
| [Shift SRT subtitles](https://rawcdn.githack.com/Ocennami/oceanami-tools/v1.0.0/index.html#subtitles) | Enter 12000 to delay all captions by 12 seconds. Use a negative offset to show them earlier. | [Subtitle Cleaner Pro](https://ko-fi.com/s/5ee0ec805b) also converts basic WebVTT and repairs overlaps. |
| [Resize a JPEG, PNG or WebP](https://rawcdn.githack.com/Ocennami/oceanami-tools/v1.0.0/index.html#images) | Choose 800 px to fit a 1200 × 720 image into 800 × 480. | [Batch Image Toolkit](https://ko-fi.com/s/9a0f71d363) handles up to 50 images and exports a ZIP. |
| [Remove duplicate CSV rows](https://rawcdn.githack.com/Ocennami/oceanami-tools/v1.0.0/index.html#tables) | Trim whitespace, keep the first row and compare complete records. | [Excel Cleaner](https://ko-fi.com/s/24551e5f99) is a separate tool for merging plain XLSX tables and matching keys. |

## Limits

Keep a backup. SRT and CSV require UTF-8 and are limited to 2 MB. Use plain SRT timecodes within 00–99 hours. CSV uses a header, commas and consistent column counts. Values are preserved as text after trimming. Open only trusted CSV data in spreadsheets as formulas may execute. Images are limited to 12 MB and 24 MP. Export discards metadata and animation.

## Development

No build or dependencies. Edit app.js, style.css and index.html. Test all three samples in Chrome and check the examples above. Please use synthetic examples in bug reports. Built with OpenAI Codex. The paid applications are separate downloads and are not included here.
