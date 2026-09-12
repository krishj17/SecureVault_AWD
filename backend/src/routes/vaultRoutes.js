import express from 'express';
import { createVault, deleteVault, getAllVault, getVault, updateVault, checkInVault } from '../controllers/vaultController.js';
import { ValidateCreateVault } from '../middleware/validateVault.js';
import { ValidateVaultCheckIn } from '../middleware/validateVaultCheckIn.js';

const vaultRouter = express.Router();

vaultRouter.get('/', getAllVault);
vaultRouter.post('/create', ValidateCreateVault, createVault);
vaultRouter.put('/update/:id', updateVault);
vaultRouter.delete('/delete/:id', deleteVault);
vaultRouter.get('/:id', getVault);

// Check-in
vaultRouter.post('/:id/checkin', ValidateVaultCheckIn, checkInVault);

export default vaultRouter;