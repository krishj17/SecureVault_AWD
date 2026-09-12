

export const ValidateCreateVault = (req, res, next) => {
    const { name, recipients, checkInInterval, gracePeriod } = req.body;
    const errors = [];

    if (!name) errors.push("Vault name is required.");
    if (!recipients || recipients.length === 0) errors.push("You must add at least one recipient email.");
    if (!checkInInterval) errors.push("Check-in Interval is required (in days).");
    if (!gracePeriod) errors.push("Grace Period is required (in days).");

    // Throw error
    if (errors.length > 0){
        return res.status(400).json({errors: errors});
    };

    next();
};