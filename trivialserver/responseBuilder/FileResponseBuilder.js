import ResponseBuilder from "./ResponseBuilder.js";
import { readFileSync } from 'fs';

export default class FileResponseBuilder extends ResponseBuilder {

    constructor(request, response) {
        super(request, response, 200, 'text/plain');
    }

    buildBody(){
        try{
            const url = new URL(this.request.url, `http://${this.request.headers.host}`);
            const content = readFileSync(url.pathname.slice(1));
            this.response.write(content);
        } catch(error){
            console.log("error");
            this.response.statusCode = 404;
        }
    }

    buildFoot() {
        this.response.end();
    }
    
}