
export const ValidateCreateVaultItem = (req, res, next) => {
    const { title, content } = req.body;
    const { id: vaultId } = req.params;
    const errors = [];

    if (!vaultId) errors.push("Vault Id is required.");
    if (!title) errors.push("Vault Title is required.");
    if (!content) errors.push("Vault Content is required.");

    // Throw error
    if (errors.length > 0){
        return res.status(400).json({errors: errors});
    };

    next();
};