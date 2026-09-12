import mongoose from "mongoose";

export const ValidateVaultCheckIn = (req, res, next) => {
    const { id: vaultId } = req.params;
    const errors = [];

    if (!vaultId) errors.push("Vault ID parameter is required.");
    if (!mongoose.Types.ObjectId.isValid(vaultId)) errors.push("Invalid Vault ID format.");

    if (errors.length > 0) {
        return res.status(400).json({ errors: errors });
    }

    next();
};
