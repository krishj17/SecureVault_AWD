import cron from "node-cron";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { Vault } from "../models/Vault.js";
import { getGracePeriodEndsAt } from "../utils/vaultTime.js";
import { sendAlertEmail, sendReleaseEmail } from "../utils/sendEmail.js";

const checkVaults = async () => {
    try {
        const now = new Date();

        // ACTIVE --> GRACE PERIOD
        const expiredVaults = await Vault.find({
            status: "active",
            nextCheckAt: { $lte: now }
        }).populate("owner");;
        for (const vault of expiredVaults) {

            // Calculate when grace period ends.
            const gracePeriodEndsAt = getGracePeriodEndsAt(vault.gracePeriod);

            // Set grace period status and endDate.
            vault.status = "in_grace_period";
            vault.gracePeriodEndsAt = gracePeriodEndsAt;

            await vault.save();

            console.log(`[Corn] Vault "${vault.name}" entered grace period.`);

            // Send Alert Email to owner.
            await sendAlertEmail({
                ownerEmail: vault.owner.email,
                vaultName: vault.name,
                gracePeriodEndsAt
            });
            console.log(`[Cron] Alert email sent to ${vault.owner.email}`);
        };


        // GRACE PERIOD --> RELEASED
        const vaultsToRelease = await Vault.find({
            status: "in_grace_period",
            gracePeriodEndsAt: { $lte: now }
        });
        for (const vault of vaultsToRelease) {

            // Generate random access token.
            const token = crypto.randomBytes(32).toString("hex");

            // Hash token before storing.
            const tokenHash = await bcrypt.hash(token, 10);

            // Update vault.
            vault.status = "released";
            vault.tokenHash = tokenHash;
            vault.releasedAt = now;

            await vault.save();

            const accessUrl = `${process.env.CLIENT_URL}/vault/access/${vault._id}?token=${token}`;
            console.log("Recipient access URL:", accessUrl);

            console.log(`[Corn] Vault "${vault.name}" released.`);
            console.log(`[Corn] Release token: ${token}`);

            // Send Vault Release email to all recipients.
            for(const recipient of vault.recipients){
                await sendReleaseEmail({
                    recipientEmail: recipient,
                    vaultName: vault.name,
                    accessUrl
                });
                console.log(`[Cron] Release email sent to ${recipient}`);
            };  
        };
    } catch (error) {
        console.log("Error in vault cron job:", error);
    };
};


// Run Corn job.
export const startVaultCron = () => {
    cron.schedule("*/30 * * * * *", async () => {
        console.log("Checking vault statuses...");
        await checkVaults();
    });
};

/* 
Corn stars: minute hour day-of-month month day-of-week
So [* * * * *] means 
    Every minute
    Every hour
    Every day
    Every month
    Every day of the week 

[0 * * * *] means except min everything, so basically every hour.

*/