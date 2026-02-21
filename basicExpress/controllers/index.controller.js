const path = require('path');

class IndexController {

  constructor() {
    this.home = this.home.bind(this);
  }

  home(req, res) {
    res.render('index', { title: 'Express' }); 
  }

  first(req, res) {
    res.sendFile(path.join(__dirname,'../public/html/first.html'));
  }

  second(req, res) {
    res.sendFile(path.join(__dirname,'../public/html/second.html'));
  }

}

module.exports = new IndexController();