import crypto from 'crypto';

export function GenerateVaultToken(){
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let token = '';
    const bytes = crypto.randomBytes(8);
    for (let i = 0; i < 8; i++) {
        token += chars[bytes[i] % chars.length];
    }
    
    return token;
}
