// ================================
// APPLICATION ROLES
// ================================

const ROLES = {
    ADMIN: "ADMIN",
    MAKER: "MAKER",
    CHECKER: "CHECKER"
};


// ================================
// TRANSFER STATUS
// ================================

const TRANSFER_STATUS = {
    PENDING: "PENDING",
    APPROVED: "APPROVED",
    REJECTED: "REJECTED"
};


// ================================
// APPLICATION PAGES
// ================================

const PAGES = {
    DASHBOARD: "dashboard",
    BENEFICIARIES: "beneficiaries",
    TRANSFERS: "transfers",
    APPROVALS: "approvals",
    AUTHORIZATION: "authorization",
    HISTORY: "history"
};


// ================================
// USER-FACING MESSAGES
// ================================

// ================================
// APPLICATION MESSAGES
// ================================

const MESSAGES = {
    REQUIRED_FIELDS:
        "Please complete all required fields.",

    BENEFICIARY_CREATED:
        "Beneficiary added successfully.",

    BENEFICIARY_EXISTS:
        "This beneficiary already exists.",

    BENEFICIARY_REMOVED:
        "Beneficiary removed successfully.",

    TRANSFER_CREATED:
        "Transfer created successfully.",

    TRANSFER_APPROVED:
        "Transfer approved successfully.",

    TRANSFER_REJECTED:
        "Transfer rejected.",

    ACTION_FAILED:
        "Something went wrong. Please try again."
};

// ================================
// ROLE DISPLAY DETAILS
// ================================

const ROLE_DETAILS = {
    [ROLES.ADMIN]: {
        name: "Admin",
        label: "Administrator",
        avatar: "A"
    },

    [ROLES.MAKER]: {
        name: "Maker",
        label: "Transaction Initiator",
        avatar: "M"
    },

    [ROLES.CHECKER]: {
        name: "Checker",
        label: "Authorization Officer",
        avatar: "C"
    }
};