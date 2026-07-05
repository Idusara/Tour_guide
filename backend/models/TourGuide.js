import mongoose from 'mongoose';

const tourGuideSchema = new mongoose.Schema(
  {
    fullname: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    gender: {
      type: String,
      required: true,
    },
    specialization: {
      type: String,
      required: true,
    },
    dateofbirth: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const TourGuide = mongoose.model('TourGuide', tourGuideSchema);
export default TourGuide;
