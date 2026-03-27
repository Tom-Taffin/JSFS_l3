const path = require('path');

const sellApp =
  (req, res) => res.sendFile(path.join(__dirname,'../public/sellApp.html'));

module.exports.sellApp = sellApp;