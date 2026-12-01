import mongoose, { model } from "mongoose";

const cafeSchema = new mongoose.Schema({
//   id: {
//     type: Number,
//     required: [true],
//     trim: true,
//   },
  name: {
    type: String,
    required: [true, "Название не может быть пустой"],
    trim: true,
  },
  address: {
    type: String,
    required: [true, "Адрес не может быть пустой"],
    trim: true,
  },
  menu: {
    type: String,
    required: [true, "Меню не может быть пустой"],
    trim: true,
  },
  userID: {
    type:  Number,
    required: [true ],
    trim: true
  },
  images: [{type: String }]
});


export default mongoose.model("Product" , cafeSchema)