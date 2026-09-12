import express from 'express';
import { createVaultItem, updateVaultItem, deleteVaultItem } from '../controllers/vaultItemController.js';
import { ValidateCreateVaultItem } from '../middleware/validateVaultItem.js';

const vaultItemRouter = express.Router({ mergeParams: true }); // Allows tracking :id from server.js

// POST /api/vault/:id/item/create
vaultItemRouter.post('/create', ValidateCreateVaultItem, createVaultItem);

// PUT /api/vault/:id/item/:itemId
vaultItemRouter.put('/:itemId', updateVaultItem);

// DELETE /api/vault/:id/item/:itemId
vaultItemRouter.delete('/:itemId', deleteVaultItem);

export default vaultItemRouter;
