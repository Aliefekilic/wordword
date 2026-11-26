const fs = require('fs');
const path = require('path');

const contentDir = path.join(__dirname, '..', 'content');
const languages = ['es', 'de', 'it', 'pt', 'tr'];

languages.forEach(lang => {
  console.log(`Building content files for ${lang}...`);
  const data = require(`./lang-${lang}.js`);

  // A1A2
  fs.writeFileSync(
    path.join(contentDir, `${lang}-A1A2.json`),
    JSON.stringify({ A1: data.A1, A2: data.A2 }, null, 2),
    'utf-8'
  );

  // B1B2
  fs.writeFileSync(
    path.join(contentDir, `${lang}-B1B2.json`),
    JSON.stringify({ B1: data.B1, B2: data.B2 }, null, 2),
    'utf-8'
  );

  // C1C2
  fs.writeFileSync(
    path.join(contentDir, `${lang}-C1C2.json`),
    JSON.stringify({ C1: data.C1, C2: data.C2 }, null, 2),
    'utf-8'
  );

  // G
  fs.writeFileSync(
    path.join(contentDir, `${lang}-G.json`),
    JSON.stringify({ G: data.G }, null, 2),
    'utf-8'
  );

  // P
  if (data.P) {
    fs.writeFileSync(
      path.join(contentDir, `${lang}-P.json`),
      JSON.stringify({ P: data.P }, null, 2),
      'utf-8'
    );
  }

  // R
  if (data.R) {
    fs.writeFileSync(
      path.join(contentDir, `${lang}-R.json`),
      JSON.stringify({ R: data.R }, null, 2),
      'utf-8'
    );
  }

  console.log(`Successfully built ${lang} content files.`);
});

console.log('All 5 languages generated successfully!');

