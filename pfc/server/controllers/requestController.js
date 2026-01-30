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
    let contentType = 'text/html';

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
        filePath = `public${pathname}`;
        contentType = 'text/plain';
    }

    try{
      const content = readFileSync(filePath);
      this.response.statusCode = 200;
      this.response.setHeader( 'Content-Type' , contentType);
      this.response.write(content);
      this.response.end();
    } catch(error){
      const content = readFileSync('public/error.html');
      this.response.statusCode = 404;
      this.response.setHeader( 'Content-Type' , 'text/html');
      this.response.write(content);
      this.response.end();
    }
  }

}