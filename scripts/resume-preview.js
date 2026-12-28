#!/usr/bin/osascript -l JavaScript
// Rebuilds the picture and links shown at /resume from public/resume.pdf.
// Run it on a Mac, from the project folder, after replacing the PDF:
//   osascript -l JavaScript scripts/resume-preview.js
ObjC.import("AppKit");
ObjC.import("PDFKit");

function run() {
  const cwd = ObjC.unwrap($.NSFileManager.defaultManager.currentDirectoryPath);
  const out = `${cwd}/app/resume`;
  const doc = $.PDFDocument.alloc.initWithURL($.NSURL.fileURLWithPath(`${cwd}/public/resume.pdf`));
  if (doc.isNil() || Number(doc.pageCount) !== 1) throw new Error("Expected a one-page PDF at public/resume.pdf");

  const page = doc.pageAtIndex(0);
  const box = page.boundsForBox($.kPDFDisplayBoxCropBox);
  const { width, height } = box.size;
  const scale = 3;

  const rep = $.NSBitmapImageRep.alloc.initWithBitmapDataPlanesPixelsWidePixelsHighBitsPerSampleSamplesPerPixelHasAlphaIsPlanarColorSpaceNameBytesPerRowBitsPerPixel(
    null, Math.round(width * scale), Math.round(height * scale), 8, 4, true, false, $.NSDeviceRGBColorSpace, 0, 0
  );
  const context = $.NSGraphicsContext.graphicsContextWithBitmapImageRep(rep);
  $.NSGraphicsContext.setCurrentContext(context);
  $.NSColor.whiteColor.set;
  $.NSRectFill($.NSMakeRect(0, 0, width * scale, height * scale));
  const zoom = $.NSAffineTransform.transform;
  zoom.scaleBy(scale);
  zoom.concat;
  page.drawWithBoxToContext($.kPDFDisplayBoxCropBox, context.CGContext);
  context.flushGraphics;
  rep.representationUsingTypeProperties($.NSBitmapImageFileTypePNG, $({})).writeToFileAtomically(`${out}/resume.png`, true);

  const percent = (part, whole) => Math.round((part / whole) * 10000) / 100;
  const links = [];
  for (const note of ObjC.unwrap(page.annotations)) {
    const url = note.URL;
    if (url.isNil()) continue;
    const { origin, size } = note.bounds;
    const words = page.selectionForRect(note.bounds);
    links.push({
      href: ObjC.unwrap(url.absoluteString),
      text: words.isNil() ? "" : ObjC.unwrap(words.string).trim(),
      left: percent(origin.x - box.origin.x, width),
      top: percent(box.origin.y + height - origin.y - size.height, height),
      width: percent(size.width, width),
      height: percent(size.height, height),
    });
  }

  const app = Application.currentApplication();
  app.includeStandardAdditions = true;
  const sha256 = app.doShellScript(`shasum -a 256 '${cwd}/public/resume.pdf' | cut -d' ' -f1`);
  $(JSON.stringify({ sha256, links }, null, 2) + "\n").writeToFileAtomicallyEncodingError(
    `${out}/resume.json`, true, $.NSUTF8StringEncoding, null
  );
  return `Wrote app/resume/resume.png and resume.json with ${links.length} links`;
}
