import mongoose from "mongoose";

const vaultItemSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    content: {
        type: String,
        required: true
    }
}, { timestamps: true });

const vaultSchema = new mongoose.Schema({
    // --- User provided.
    name: {
        type: String,
        required: true,
        trim: true
    },
    recipients: {
        type: [String],
        required: true
    },
    checkInInterval: {
        type: Number,
        required: true
    },
    gracePeriod: {
        type: Number,
        required: true,
        default: 0
    },
    items: [vaultItemSchema],

    // --- Auto added.
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    // --- Internally computed.
    status: {
        type: String,
        enum: ['active', 'in_grace_period', 'released'],
        default: 'active'
    },
    lastActiveAt: { 
        type: Date, 
        default: Date.now
    },
    nextCheckAt: { 
        type: Date,
        required: true,
    },
    gracePeriodEndsAt: {
        type: Date
    },
    tokenHash: {    // Created only when the vault is released
        type: String,
    },
    releasedAt: { 
        type: Date
    }
}, { timestamps: true });

export const Vault = mongoose.model("Vault", vaultSchema);
