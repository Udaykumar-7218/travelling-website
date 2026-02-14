import mongoose from "mongoose";

const PlaceSchema = new mongoose.Schema({
  name: String,
  slug: String,
  description: String,
  image: String
});

const StateSchema = new mongoose.Schema({
  state: String,
  slug: String,
  places: [PlaceSchema]
});

export default mongoose.models.State ||
  mongoose.model("State", StateSchema);
