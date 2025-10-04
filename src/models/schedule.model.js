const scheduleSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    required: true,
    refPath: 'userType'
  },
  userType: {
    type: String,
    required: true,
    enum: ['DoctorProfile', 'GroomerProfile']
  },
  date: {
    type: Date,
    required: true
  },
  startTime: {
    type: String,
    required: true,
    match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)']
  },
  endTime: {
    type: String,
    required: true,
    match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)']
  },
  isBooked: {
    type: Boolean,
    default: false
  },
  appointment: {
    type: Schema.Types.ObjectId,
    ref: 'Appointment'
  },
  isRecurring: {
    type: Boolean,
    default: false
  },
  recurringPattern: {
    type: String,
    enum: ['daily', 'weekly', 'monthly'],
    required: function() { return this.isRecurring; }
  },
  notes: String
}, {
  timestamps: true
});

scheduleSchema.index({ user: 1, date: 1 });
scheduleSchema.index({ date: 1, startTime: 1 });
scheduleSchema.index({ isBooked: 1 });

const Schedule = mongoose.model('Schedule', scheduleSchema);
