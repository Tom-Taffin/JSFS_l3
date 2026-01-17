import JsonResponseBuilder from "./JsonResponseBuilder.js";
export default class RandomReponseBuilder extends JsonResponseBuilder {

    constructor(request, response) {
        super(request, response);
    }

    buildBody() {
        const data = {};
        data.randomValue = getRandomInt(100);
        this.response.end(JSON.stringify(data));
    }
}

function getRandomInt (max){
    return Math.floor(Math.random() * max);
}