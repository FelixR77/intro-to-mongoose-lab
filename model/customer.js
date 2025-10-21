const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
    text: String,
    age: Number,
})