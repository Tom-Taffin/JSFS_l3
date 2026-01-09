import { URL } from 'url';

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

  handleRequest() {
    this.prepareResponse();
    this.buildResponse();
  }

  prepareResponse() {
    this.response.statusCode = 200;
    this.response.setHeader( 'Content-Type' , 'text/html');
  }

  buildResponse()  {

    this.response.write('<h1>Third node server</h1>');

    // routage "à la main"
    if (this.#url.pathname == '/') {
        this.response.write(`<h2>welcome home</h2>`);
    }
    else if (this.#url.pathname.startsWith('/first') )
      this.response.write(`<p>First</p>`);
    else if (this.#url.pathname.startsWith('/second') )
      this.response.write(`<p>Second</p>`);
    else if (this.#url.pathname.startsWith('/json') )
      this.response.write(`<p>Json</p>`);
    else {
      this.response.write(`<p>404 : page /chemin/non/valide not found</p>`);
    }

    this.response.end();
  }

}