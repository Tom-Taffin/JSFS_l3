const mongoose = require('mongoose');


/* tasks Schema*/
const tasksSchema = new mongoose.Schema({
   description : {
         type : String,
         required : true,
         unique: true 
      },
   urgency : {
         type : Number,
         min : 1,
         max : 5,
         default : 3,
         set : v => {
            if(v<1){
               return 1;
            }
            if(v>5){
               return 5;
            }
            return v;
         }
      }
});


// export the schema
module.exports = tasksSchema;

// schema must be "compiled" into a model and "bound" to a collection of a database managed by a connection
const dbConnection = require('../controllers/db.controller');
const Tasks = dbConnection.model('Task',tasksSchema,'tasks');

// export the model
module.exports.model = Tasks;
