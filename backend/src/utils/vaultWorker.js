import { Vault } from "../models/Vault.js";

export const startVaultWorker = () => {
    // Run the checker immediately on boot, then repeat every 1 hour (3600000 ms)
    console.log("🚀 Vault Automation Worker initialized.");
    checkVaultStatuses(); 
    setInterval(checkVaultStatuses, 60 * 60 * 1000); 
};

const checkVaultStatuses = async () => {
    try {
        const now = new Date();

        // --- PHASE 1: Move Active Vaults past deadline to 'In Grace Period' ---
        const gracePeriodResult = await Vault.updateMany(
            {
                status: 'active',
                nextCheckAt: { $lte: now } // Next check time has passed
            },
            [
                {
                    $set: {
                        status: 'in_grace_period',
                        // Calculate exactly when the grace period will expire
                        gracePeriodEndsAt: {
                            $dateAdd: {
                                startDate: "$nextCheckAt",
                                unit: "day",
                                amount: "$gracePeriod"
                            }
                        }
                    }
                }
            ]
        );

        if (gracePeriodResult.modifiedCount > 0) {
            console.log(`[Worker] ${gracePeriodResult.modifiedCount} vaults transitioned into GRACE PERIOD.`);
        }

        // --- PHASE 2: Move Unresolved Grace Periods to 'Released' ---
        // Find vaults that have overstayed their grace period boundary
        const expiredGraceVaults = await Vault.find({
            status: 'in_grace_period',
            gracePeriodEndsAt: { $lte: now }
        });

        for (const vault of expiredGraceVaults) {
            vault.status = 'released';
            vault.releasedAt = now;
            
            // Generate a secure payload lookup token hash for the recipient download path
            vault.tokenHash = Buffer.from(`${vault._id}-${now.getTime()}`).toString('base64');
            
            await vault.save();
            
            console.log(`🚨 [Worker] Vault "${vault.name}" has been RELEASED! Token generated.`);
            
            // TODO: Trigger your email dispatcher service here to notify vault.recipients
        }

    } catch (error) {
        console.error("❌ Error running Vault Automation Worker execution:", error);
    }
};
