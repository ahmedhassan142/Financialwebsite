import mongoose from 'mongoose';

const LeadSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
  },
  service: {
    type: String,
    required: [true, 'Service is required'],
    enum: ['loan', 'investment', 'tax', 'insurance', 'retirement'],
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
  },
}, { 
  timestamps: true 
});

export default mongoose.models.Lead || mongoose.model('Lead', LeadSchema);