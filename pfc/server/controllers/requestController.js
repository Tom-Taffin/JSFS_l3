import { URL } from 'url';
import { readFileSync } from 'fs';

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
    const pathname = this.#url.pathname;
    let filePath;
    let status = 200;

    if (pathname === '/' ){
        filePath = 'public/index.html';
    }
    else if (pathname === '/about' ){
        filePath = 'public/about.html';
    }
    else if (pathname === '/pfc' ){
        filePath = 'public/pfc.html';
    }
    else {
        filePath = 'public/error.html';
        status = 404;
    }

    this.response.statusCode = status;
    this.response.setHeader( 'Content-Type' , 'text/html');

    const content = readFileSync(filePath);
    this.response.write(content);
    this.response.end();
  }

}