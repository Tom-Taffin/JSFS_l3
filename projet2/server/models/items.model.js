const mongoose = require('mongoose');


/*sales Schema*/
const itemsSchema = new mongoose.Schema({
   description : { type: String, required: true },
   price : { type: Number, required: true, min: 1 },
   sellerId : { type: mongoose.Types.ObjectId, required: true }
});


// export the schema
module.exports = itemsSchema;

// schema must be "compiled" into a model and "bound" to a collection of a database managed by a connection
const dbConnection = require('../controllers/db.controller');
const Items = dbConnection.model('Item',itemsSchema,'items');

// export the model
module.exports.model = Items;
