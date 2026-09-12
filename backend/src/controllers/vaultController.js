import { Vault } from "../models/Vault.js";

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

        console.log("Data received from frontend: ", name, checkInInterval, gracePeriod);
        console.log("Current User: ", userId);

        const now = new Date();
        const nextCheckAt = new Date(now);
        nextCheckAt.setDate(
            nextCheckAt.getDate() + Number(checkInInterval)
        );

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
        console.log(newVault);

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

            const baseDate = vault.lastActiveAt ? new Date(vault.lastActiveAt) : new Date();
            const updatedNextCheckAt = new Date(baseDate);
            updatedNextCheckAt.setDate(updatedNextCheckAt.getDate() + Number(checkInInterval));
            
            vault.nextCheckAt = updatedNextCheckAt;
        }

        await vault.save();

        res.status(200).json({
            message: "Vault updated successfully.",
            vault
        });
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

        res.status(200).json({
            message: "Vault and all its nested items deleted successfully."
        });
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

        // Compute the new dates.
        const now = new Date();
        const newNextCheckAt = new Date(now);
        newNextCheckAt.setDate(now.getDate() + Number(vault.checkInInterval));

        // Update status and dates to reset the timer.
        vault.status = 'active';
        vault.lastActiveAt = now;
        vault.nextCheckAt = newNextCheckAt;
        
        // Clear out any grace period boundaries, if there.
        vault.gracePeriodEndsAt = undefined; 
        vault.tokenHash = undefined;
        vault.releasedAt = undefined;

        await vault.save();

        res.status(200).json({
            message: "Check-in successful! Vault timer has been reset.",
            vault
        });
    } catch (error) {
        console.log("Error in checkInVault: ", error);
        res.status(500).json({ message: "Server error during vault check-in." });
    }
};
