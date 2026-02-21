const path = require('path');

class JsonController {

  home(req, res) {
    const data = req.query;
    data.date = new Date().toISOString();
    res.json(data);
  }

  random(req, res) {
    const data = {randomValue : Math.floor(Math.random() * 100)};
    res.json(data);
  }

}

module.exports = new JsonController();