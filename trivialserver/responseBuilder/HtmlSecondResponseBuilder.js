import HtmlResponseBuilder from "./HtmlResponseBuilder.js";

export default class HtmlSecondResponseBuilder extends HtmlResponseBuilder {

  constructor(request, response) {
    super(request, response);
  }

  buildBody(){
    this.response.write(`<p class = "ok">Second</p>`);
    this.response.write(`<img src="./public/img/timoleon_oceanie.jpg" alt="timoleon bien sur"></img>`);
  }

}