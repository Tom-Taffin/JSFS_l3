import HtmlResponseBuilder from "./HtmlResponseBuilder.js";
import { URL } from 'url';

export default class Html404ErrorResponseBuilder extends HtmlResponseBuilder {

  constructor(request, response) {
    super(request, response);
    this.status = 404;
  }

  buildBody(){
    const url = new URL(this.request.url, `http://${this.request.headers.host}`);
    this.response.write(`<p>404 : page ${url.pathname} not found</p>`);
  }

}