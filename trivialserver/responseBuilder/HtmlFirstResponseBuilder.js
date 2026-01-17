import HtmlResponseBuilder from "./HtmlResponseBuilder.js";

export default class HtmlFirstResponseBuilder extends HtmlResponseBuilder {

  constructor(request, response) {
    super(request, response);
  }

  buildBody(){
    this.response.write(`<p>First</p>`);
  }

}