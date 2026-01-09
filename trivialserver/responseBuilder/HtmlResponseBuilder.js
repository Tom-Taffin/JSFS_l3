export default class HtmlResponseBuilder {

  #request;
  #response;
  #status;
  #contentType

  constructor(request, response) {
    super(200, 'text/html');
  }

  get response() {
    return this.#response;
  }

  buildResponse() {
    this.buildHead();
    this.buildBody();
    this.buildFoot();
  }
  


  buildBody() {
    
  }

  buildFoot() {

  }

}