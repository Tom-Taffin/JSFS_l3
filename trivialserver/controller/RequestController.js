import { URL } from 'url';
import HtmlFirstResponseBuilder from '../responseBuilder/HtmlFirstResponseBuilder.js';
import HtmlSecondResponseBuilder from '../responseBuilder/HtmlSecondResponseBuilder.js';
import JsonResponseBuilder from '../responseBuilder/JsonResponseBuilder.js';
import Html404ErrorResponseBuilder from '../responseBuilder/Html404ErrorResponseBuilder.js';
import RandomResponseBuilder from '../responseBuilder/RandomResponseBuilder.js';
import FileResponseBuilder from '../responseBuilder/FileResponseBuilder.js';

export default class RequestController {

  #request;
  #response;
  #url;

  constructor(request, response) {
    this.#request = request,
    this.#response = response;
    this.#url = new URL(request.url, `http://${request.headers.host}`);
  }

  get response() {
    return this.#response;
  }

  handleRequest()  {
    if (this.#url.pathname.startsWith('/first') )
      new HtmlFirstResponseBuilder(this.#request,this.#response).buildResponse();
    else if (this.#url.pathname.startsWith('/second') )
      new HtmlSecondResponseBuilder(this.#request,this.#response).buildResponse();
    else if (this.#url.pathname.startsWith('/json') )
      new JsonResponseBuilder(this.#request,this.#response).buildResponse();
    else if (this.#url.pathname.startsWith('/random') ){
      new RandomResponseBuilder(this.#request,this.#response).buildResponse();
    }
    else if (this.#url.pathname.startsWith('/public') ){
      new FileResponseBuilder(this.#request,this.#response).buildResponse();
    }
    else {
      new Html404ErrorResponseBuilder(this.#request,this.#response).buildResponse();
    }
  }

}