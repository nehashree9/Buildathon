import mongoose from 'mongoose';

const DonationSchema = new mongoose.Schema(
	{
		donor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
		type: { type: String, required: true },
		quantity: { type: String, required: true },
		location: {
			address: String,
			lat: Number,
			lng: Number,
		},
		expiryTime: { type: Date, required: true },
		status: { type: String, enum: ['Pending', 'Accepted', 'Picked', 'Delivered', 'Rejected'], default: 'Pending' },
		acceptedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
		assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
		// Delivery workflow fields
		deliveryStatus: { type: String, enum: ['Pending', 'Accepted', 'Rejected'], default: 'Pending' },
		distanceKm: { type: Number },
		incentive: { type: Number },
	},
	{ timestamps: true }
);

export default mongoose.model('Donation', DonationSchema); 