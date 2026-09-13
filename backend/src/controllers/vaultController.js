import User from "../models/User.js";
import { Vault } from "../models/Vault.js";
import { getNextCheckAt } from "../utils/vaultTime.js";
import bcrypt from "bcryptjs";

export const getAllVault = async (req, res) => {
    try {
        const userId = req.user;
        const vaults = await Vault.find({ owner: userId }); 
        res.status(200).json({message: "All user vaults", vaults});
    } catch (error) {
        console.log("Error in createVault: ", error);
        res.status(500).json({message: "Server error while creating vault."})
    }
}

export const getVault = async (req, res) => {
    try {
        const vaultId = req.params.id;
        const userId = req.user;
        const vault = await Vault.findOne({_id: vaultId, owner: userId});
        if (!vault) {
            return res.status(404).json({message: "Vault not found."});
        }
        res.status(200).json({message: "Found vault", vault: vault});
        
    } catch (error) {
        console.log("Error in createVault: ", error);
        res.status(500).json({message: "Server error while creating vault."})
    }
}

export const createVault = async (req, res) => {
    try {
        const { name, recipients, checkInInterval, gracePeriod } = req.body;
        const userId = req.user;

        const now = new Date();
        const nextCheckAt = getNextCheckAt(checkInInterval);

        // Create new vault.
        const newVault = new Vault({
            name: name,
            owner: userId,
            recipients: recipients,
            checkInInterval: checkInInterval,
            gracePeriod: gracePeriod,
            lastActiveAt: now,
            nextCheckAt: nextCheckAt
        });
        await newVault.save();

        res.status(201).json({message: "Vault created successfully.", vault: newVault});
    } catch (error) {
        console.log("Error in createVault: ", error);
        res.status(500).json({message: "Server error while creating vault."})
    }
}

export const updateVault = async (req, res) => {
    try {
        const vaultId = req.params.id;
        const userId = req.user;
        const { name, recipients, checkInInterval, gracePeriod } = req.body;


        const vault = await Vault.findOne({ _id: vaultId, owner: userId });
        if (!vault) {
            return res.status(404).json({ message: "Vault not found." });
        }

        // Update if new values are provided.
        if (name) vault.name = name;
        if (recipients) vault.recipients = recipients;
        if (gracePeriod !== undefined) vault.gracePeriod = gracePeriod;

        // If checkInInterval changes, recalculate nextCheckAt.
        if (checkInInterval !== undefined) {
            vault.checkInInterval = checkInInterval;
            vault.nextCheckAt = getNextCheckAt(checkInInterval);
        }

        await vault.save();

        res.status(200).json({message: "Vault updated successfully.", vault});
    } catch (error) {
        console.log("Error in updateVault: ", error);
        res.status(500).json({ message: "Server error while updating vault." });
    }
};

export const deleteVault = async (req, res) => {
    try {
        const vaultId = req.params.id;
        const userId = req.user;

        const deletedVault = await Vault.findOneAndDelete({ _id: vaultId, owner: userId });

        if (!deletedVault) {
            return res.status(404).json({ message: "Vault not found or unauthorized." });
        }

        res.status(200).json({message: "Vault and all its nested items deleted successfully."});
    } catch (error) {
        console.log("Error in deleteVault: ", error);
        res.status(500).json({ message: "Server error while deleting vault." });
    }
};

// Vault checkin handler.
export const checkInVault = async (req, res) => {
    try {
        const vaultId = req.params.id;
        const userId = req.user;

        // Find the vault.
        const vault = await Vault.findOne({ _id: vaultId, owner: userId });
        if (!vault) {
            return res.status(404).json({ message: "Vault not found." });
        }

        // If vault is released, exit with error.
        if (vault.status === "released") {
            return res.status(400).json({message: "Released vault cannot be checked in."});
        }

        // Compute the new checkin date.
        const now = new Date();
        const newNextCheckAt = getNextCheckAt(vault.checkInInterval);

        // Update status and dates to reset the timer.
        vault.status = 'active';
        vault.lastActiveAt = now;
        vault.nextCheckAt = newNextCheckAt;
        
        // Clear out any grace period boundaries, if there.
        vault.gracePeriodEndsAt = undefined; 

        await vault.save();

        res.status(200).json({message: "Check-in successful! Vault timer has been reset.", vault});
    } catch (error) {
        console.log("Error in checkInVault: ", error);
        res.status(500).json({ message: "Server error during vault check-in." });
    }
};

// Vault access by recipients handler.
export const accessReleasedVault = async (req, res) => {
    try {
        const vaultId = req.params.id;
        const { token } = req.query;

        // Verify if token is passed.
        if (!token) {
            return res.status(401).json({message: "Access token is required."});
        }

        // Find the vault.
        const vault = await Vault.findById(vaultId);

        if (!vault) return res.status(404).json({message: "Vault not found."});

        // Check if vault is released.
        if (vault.status !== "released") {
            return res.status(403).json({message: "Vault has not been released."});
        }

        // Verify token.
        const tokenIsValid = await bcrypt.compare(token, vault.tokenHash);

        if (!tokenIsValid) {
            return res.status(401).json({message: "Invalid access token."});
        }

        // Token is valid.
        res.status(200).json({
            message: "Vault access granted.",
            vault: {
                id: vault._id,
                name: vault.name,
                recipients: vault.recipients,
                items: vault.items,
                releasedAt: vault.releasedAt
            }
        });
    } catch (error) {
        console.log("Error in accessReleasedVault:", error);
        res.status(500).json({message: "Server error while accessing vault."});
    };
};
