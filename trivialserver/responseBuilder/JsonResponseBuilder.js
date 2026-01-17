import ResponseBuilder from "./ResponseBuilder.js";
import { URL } from 'url';

export default class JsonResponseBuilder extends ResponseBuilder{

  constructor(request, response) {
    super(request, response, 200, 'application/json');
  }

  buildBody(){
    const url = new URL(this.request.url, `http://${this.request.headers.host}`);
    const params = new URLSearchParams(url.search);
    const data = {};
    for (const [key, value] of params.entries()) {
      data[key] = value;
    }
    data.date = new Date().toISOString();
    this.response.end(JSON.stringify(data));
  }

}