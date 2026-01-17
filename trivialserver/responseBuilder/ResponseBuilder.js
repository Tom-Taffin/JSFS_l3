export default class ResponseBuilder {

  request;
  response;
  status;
  contentType

  constructor(request, response, status, contentType) {
    this.request = request,
    this.response = response,
    this.status = status,
    this.contentType = contentType;
  }

  buildResponse() {
    this.buildHead();
    this.buildBody();
    this.buildFoot();
  }
  
  buildHead() {
    this.response.statusCode = this.status;
    this.response.setHeader( 'Content-Type' , this.contentType);
  }

  buildBody() {
    throw new Error("The buildBody() method must be implemented.");
  }

  buildFoot() {
    
  }

}