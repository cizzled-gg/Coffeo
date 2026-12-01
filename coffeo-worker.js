// Coffeo import worker (patch P007): reads, checks and stores a Style Set off the main thread.
const ready = import('./coffeo.js' + new URL(import.meta.url).search);
onmessage = async e => {
  try {
    const m = await ready, src = e.data.src;
    const files = src instanceof Blob ? await m.readZip(src) : await m.readFolder(src);
    const v = m.validate(files);
    if (v.errors.length) return postMessage({ ok: false, errors: v.errors, warnings: v.warnings });
    let name;
    try { name = await m.storeFiles(v.plan, files); } catch (err) { return postMessage({ ok: false, errors: ['Could not save the theme on this device: ' + err.message], warnings: [] }); }
    postMessage({ ok: true, name, warnings: v.warnings });
  } catch (err) { postMessage({ ok: false, errors: [err.message], warnings: [] }); }
};
