const handlebars = require('handlebars');
const fs = require('fs');
const path = require('path');

const headerTemplate = fs.readFileSync(
  path.join(__dirname, 'templates', 'partials', 'header.hbs'),
  path.join(__dirname, 'templates', 'partials', 'footer.hbs'),
  'utf8',
);
handlebars.registerPartial('header', headerTemplate);
