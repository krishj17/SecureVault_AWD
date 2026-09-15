## **Build order**

### **Step 1: Basic setup**

*   Install required packages
*   Clean React boilerplate
*   Configure Tailwind
*   Create the folder structure

### **Step 2: Routing**

Set up all routes:

```
/login
/register
/dashboard
/vault/:id
/vault/access/:id
```

### **Step 3: API configuration**

Create:

```
services/api.js
```

Set up:

*   API base URL
*   common request helper
*   Authorization header

### **Step 4: Authentication**

Build:

*   Register
*   Login
*   AuthContext
*   token storage
*   ProtectedRoute
*   Logout

### **Step 5: Dashboard**

*   Fetch vaults
*   Display vault cards
*   Create vault
*   Delete vault

### **Step 6: Vault page**

*   Fetch a single vault
*   Display vault details
*   Check-in
*   Vault item CRUD
*   Recipients/settings updates

### **Step 7: Recipient access page**

*   Read `vaultId`
*   Read token from URL
*   Call access endpoint
*   Display released vault data

### **Step 8: Minimal styling and cleanup**

Make everything clean and consistent without overdoing Tailwind.