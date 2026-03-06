const path = require('path');

class IndexController {

  home(req, res) {
    res.render('index', { title: 'Express' }); 
  }

  first(req, res) {
    res.sendFile(path.join(__dirname,'../public/html/first.html'));
  }

  second(req, res) {
    res.sendFile(path.join(__dirname,'../public/html/second.html'));
  }

  todo(req, res) {
    res.sendFile(path.join(__dirname,'../public/todo.html'));
  }

}

module.exports = new IndexController();