import { Vault } from "../models/Vault.js";

export const createVaultItem = async (req, res) => {
    try {
        const { title, content } = req.body;
        const { id: vaultId } = req.params;
        const userId = req.user;

        const vault = await Vault.findOne({_id: vaultId, owner: userId});

        if (!vault) {
            return res.status(404).json({message: "Vault not found."});
        }

        vault.items.push({ title, content });
        await vault.save();
        const newItem = vault.items[vault.items.length - 1]

        res.status(201).json({ message: "Item added.", item: newItem});
    } catch (error) {
        console.log("Error in createVaultItem:", error);
        res.status(500).json({
            message: "Server error while creating item."
        });
    }
};

export const updateVaultItem = async (req, res) => {
    try {
        const { title, content } = req.body;
        const { id: vaultId, itemId } = req.params; // Expects both IDs in URL

        const vault = await Vault.findOne({ _id: vaultId, owner: req.user });
        if (!vault) return res.status(404).json({ message: "Vault not found." });

        const item = vault.items.id(itemId);
        if (!item) return res.status(404).json({ message: "Item not found." });

        // Update fields if they were passed
        if (title) item.title = title;
        if (content) item.content = content;

        await vault.save();
        res.status(200).json({ message: "Item updated successfully.", item });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

export const deleteVaultItem = async (req, res) => {
    try {
        const { id: vaultId, itemId } = req.params;

        const vault = await Vault.findOne({ _id: vaultId, owner: req.user });
        if (!vault) return res.status(404).json({ message: "Vault not found." });

        vault.items.pull(itemId);        
        await vault.save();
        
        res.status(200).json({ message: "Item deleted successfully." });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};