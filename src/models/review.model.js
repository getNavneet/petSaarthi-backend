// Reviews Schema for rating doctors, groomers, and clinics
const reviewSchema = new Schema({
  reviewer: {
    type: Schema.Types.ObjectId,
    ref: 'CustomerProfile',
    required: true
  },
  reviewee: {
    type: Schema.Types.ObjectId,
    required: true,
    refPath: 'revieweeType'
  },
  revieweeType: {
    type: String,
    required: true,
    enum: ['DoctorProfile', 'GroomerProfile', 'Clinic']
  },
  appointment: {
    type: Schema.Types.ObjectId,
    ref: 'Appointment'
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  comment: {
    type: String,
    maxlength: 500
  },
  isVerified: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

reviewSchema.index({ reviewee: 1, revieweeType: 1 });
reviewSchema.index({ reviewer: 1 });

const Review = mongoose.model('Review', reviewSchema);
