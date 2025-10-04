import mongoose, { Schema } from "mongoose";

const doctorProfileSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  specialization: {
    type: [String],
    required: true,
    enum: ['general', 'surgery', 'dermatology', 'cardiology', 'oncology', 'orthopedics', 'dental', 'emergency']
  },
  experience: {
    type: Number,
    required: true,
    min: 0
  },
  clinic: {
    type: Schema.Types.ObjectId,
    ref: 'Clinic'
    // This field is now optional
  },
  consultationFee: {
    type: Number,
    required: true,
    min: 0
  },
  rating: {
    average: { type: Number, default: 0, min: 0, max: 5 },
    count: { type: Number, default: 0 }
  },
  qualifications: [{
    degree: String,
    institution: String,
    year: Number
  }],
  licenseNumber: {
    type: String,
    required: true,
    unique: true
  },
  biography: String,
  isAvailable: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

doctorProfileSchema.index({ userId: 1 });
doctorProfileSchema.index({ clinic: 1 });
doctorProfileSchema.index({ specialization: 1 });

const DoctorProfile = mongoose.model('DoctorProfile', doctorProfileSchema);

export default DoctorProfile;


