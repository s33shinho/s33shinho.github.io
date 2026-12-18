Tesseract.js 5.1.1 (Apache-2.0, see LICENSE-Apache-2.0.txt) for reading text from photos and screenshots
in Smart import. Everything runs in the browser; the image never leaves the device.
  tesseract.min.js, worker.min.js   from the tesseract.js npm package (dist/)
  core/*.wasm.js                     from tesseract.js-core (SIMD and non-SIMD LSTM builds)
  lang/eng.traineddata.gz            from @tesseract.js-data/eng (4.0.0_best_int)
  lang/{deu,fra,spa,ita,por,nld,pol}.traineddata.gz   from @tesseract.js-data/<lang> (4.0.0_best_int)
    English is always used; one of these is added when it matches the device language.
Loaded only when someone picks an image, never on normal page loads.
