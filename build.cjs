// From this directory: NODE_PATH=../node_modules node build.cjs
// Or: npx --yes esbuild@0.28.2 app.js --minify --format=esm --target=es2020 --outfile=reader.min.js
// Rebuild when app.js changes. Keep module imports relative, no bundling.
require('esbuild').buildSync({entryPoints:['app.js'],minify:true,format:'esm',target:'es2020',outfile:'reader.min.js'});
