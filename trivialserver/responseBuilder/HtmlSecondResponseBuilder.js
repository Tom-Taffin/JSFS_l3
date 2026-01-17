import HtmlResponseBuilder from "./HtmlResponseBuilder.js";

export default class HtmlSecondResponseBuilder extends HtmlResponseBuilder {

  constructor(request, response) {
    super(request, response);
  }

  buildBody(){
    this.response.write(`<p>Second</p>`);
  }

}