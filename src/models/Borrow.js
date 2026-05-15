import mongoose from 'mongoose';

const BorrowSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
  status: { type: String, enum: ['pending', 'approved', 'returned', 'rejected'], default: 'pending' },
  borrowDate: { type: Date },
  returnDate: { type: Date },
}, { timestamps: true });

export default mongoose.models.Borrow || mongoose.model('Borrow', BorrowSchema);