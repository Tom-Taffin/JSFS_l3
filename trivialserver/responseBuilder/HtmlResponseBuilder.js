import ResponseBuilder from "./ResponseBuilder.js";

export default class HtmlResponseBuilder extends ResponseBuilder{

  constructor(request, response) {
    super(request, response, 200, 'text/html');
  }

  buildHead() {
    super.buildHead();
    this.response.write(`<html><head><link href="./public/style/style.css" rel="stylesheet" type="text/css"><link href="./public/style/inexistante.css" rel="stylesheet" type="text/css"></head><body>`);
  }

  buildFoot() {
    const now = new Date();
    this.response.write(`<footer>${now.toLocaleString("fr-FR")}</footer></body></html>`);
    this.response.end();
  }

}