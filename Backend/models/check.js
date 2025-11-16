const mongoose = require('mongoose');

const checkSchema = new mongoose.Schema({
    
    check: { 
        type: String, 
        required: [true, 'Check name is required.'],
        trim: true
    },
  
    status: { 
        type: String, 
        enum: ['Pending', 'Completed', 'N/A'],
        default: 'Pending'
    },
  
    comment: { 
        type: String, 
        default: '' 
    }
}, {
    timestamps: true 
});

const Check = mongoose.model('Check', checkSchema);

module.exports = Check;