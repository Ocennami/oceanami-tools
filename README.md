# Oceanami Tools

Three small, free file utilities written in vanilla JavaScript. Files are processed in your browser. There are no accounts, tracking scripts or server uploads.

**[Open the tools](https://rawcdn.githack.com/Ocennami/oceanami-tools/fce490614a70cc2bbc1d1b9399ab3fa61a12eda1/index.html)** or download the repository as a ZIP, extract it and open index.html in a modern desktop browser. Try a sample first, then select your own file and download the result.

| Free utility | Example | Optional offline edition on Ko-fi |
| --- | --- | --- |
| [Shift SRT subtitles](https://rawcdn.githack.com/Ocennami/oceanami-tools/fce490614a70cc2bbc1d1b9399ab3fa61a12eda1/index.html#subtitles) | Enter 12000 to delay all captions by 12 seconds. Use a negative offset to show them earlier. | [Subtitle Cleaner Pro](https://ko-fi.com/s/5ee0ec805b) also converts basic WebVTT and repairs overlaps. |
| [Resize a JPEG, PNG or WebP](https://rawcdn.githack.com/Ocennami/oceanami-tools/fce490614a70cc2bbc1d1b9399ab3fa61a12eda1/index.html#images) | Choose 800 px to fit a 1200 × 720 image into 800 × 480. | [Batch Image Toolkit](https://ko-fi.com/s/9a0f71d363) handles up to 50 images and exports a ZIP. |
| [Remove duplicate CSV rows](https://rawcdn.githack.com/Ocennami/oceanami-tools/fce490614a70cc2bbc1d1b9399ab3fa61a12eda1/index.html#tables) | Trim whitespace, keep the first row and compare complete records. | [Excel Cleaner](https://ko-fi.com/s/24551e5f99) is a separate tool for merging plain XLSX tables and matching keys. |

## Need a reusable CSV script? From US$15

If the free tool removes the wrong duplicates, you may need a rule based on an order ID. For example, a script can keep the newest row for each order, preserve IDs like `0017` and flag conflicting dates for review.

The $15 starter package covers one CSV layout, one agreed rule and one output file. You get an offline Python 3 script, a fictional example, run instructions and one correction within scope. OpenAI Codex handles implementation and checks. We agree on the price, deadline and expected output before any payment. Payment is upfront via PayPal or Ko-fi.

**[Request a quote on GitHub](https://github.com/Ocennami/oceanami-tools/issues/new?title=Quote%20request%20-%20CSV%20script&body=Public%20request.%20Use%20fictional%20examples%20only.%20No%20files%2C%20private%20details%20or%20payment%20info.%0A%0AInput%20columns%3A%0ADesired%20output%3A%0ARules%20for%20duplicates%20or%20missing%20values%3A%0AOperating%20system%3A%0ATarget%20date%3A%0AIs%20Codex%20implementation%20acceptable%3F%20)** · [Oceanami on Ko-fi](https://ko-fi.com/oceanami)

GitHub issues are public. Use invented rows only. Keep real files, contact details and payment information private.

## Limits

Keep a backup. SRT and CSV require UTF-8 and are limited to 2 MB. Use plain SRT timecodes within 00–99 hours. CSV uses a header, commas and consistent column counts. Values are preserved as text after trimming. Open only trusted CSV data in spreadsheets as formulas may execute. Images are limited to 12 MB and 24 MP. Export discards metadata and animation.

## Development

No build or dependencies. Edit app.js, style.css and index.html. Test all three samples in Chrome and check the examples above. Please use synthetic examples in bug reports. Built with OpenAI Codex. The paid applications are separate downloads and are not included here.
