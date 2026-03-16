const mongoose = require('mongoose');


/*sales Schema*/
const usersSchema = new mongoose.Schema({
   name : { type: String, required: true },
   login:    { type: String, required: true, unique: true },
   password: { type: String, required: true },
   money : { type: Number, default: 200 }
});


// export the schema
module.exports = usersSchema;

// schema must be "compiled" into a model and "bound" to a collection of a database managed by a connection
const dbConnection = require('../controllers/db.controller');
const Users = dbConnection.model('User',usersSchema,'users');

// export the model
module.exports.model = Users;
