// ================================
// API CONFIGURATION
// ================================

const API_BASE_URL =
    "http://localhost:8085/api";


const BENEFICIARY_API_URL =
    `${API_BASE_URL}/beneficiaries`;


const TRANSFER_API_URL =
    `${API_BASE_URL}/transfers`;


const PENDING_TRANSFERS_API_URL =
    `${TRANSFER_API_URL}/pending`;


const AUDIT_API_URL =
    `${API_BASE_URL}/audit`;


// ================================
// API RESPONSE HANDLER
// ================================

const handleApiResponse = async (
    response
) => {

    let data;


    try {

        data =
            await response.json();

    }
    catch {

        throw new Error(
            "Invalid response from server."
        );

    }


    // Backend returned an HTTP error

    if (
        !response.ok
    ) {

        throw new Error(
            data.message
            || "Something went wrong."
        );

    }


    // Backend returned a custom error response

    if (
        data
        &&
        data.success === false
    ) {

        throw new Error(
            data.message
            || "Something went wrong."
        );

    }


    // Success can be either:
    // 1. { success: true, message: "..." }
    // 2. Actual object like Transfer or Beneficiary

    return data;

};


// ================================
// GET BENEFICIARIES
// ================================

const loadBeneficiaries = async () => {

    const userId =
        applicationState
            .currentUser
            .userId;


    const response =
        await fetch(
            `${BENEFICIARY_API_URL}?userId=${userId}`
        );


    const data =
        await handleApiResponse(
            response
        );


    applicationState.beneficiaries =
        data;


    return data;

};


// ================================
// CREATE BENEFICIARY
// ================================

const createBeneficiary = async (
    beneficiary
) => {

    const response =
        await fetch(
            BENEFICIARY_API_URL,
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body:
                    JSON.stringify(
                        beneficiary
                    )
            }
        );


    return await handleApiResponse(
        response
    );

};


// ================================
// CREATE TRANSFER
// ================================

const createTransfer = async (
    transfer
) => {

    const response =
        await fetch(
            TRANSFER_API_URL,
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body:
                    JSON.stringify(
                        transfer
                    )
            }
        );


    return await handleApiResponse(
        response
    );

};


// ================================
// GET PENDING TRANSFERS
// ================================

const loadPendingTransfers = async () => {

    const response =
        await fetch(
            PENDING_TRANSFERS_API_URL
        );


    return await handleApiResponse(
        response
    );

};


// ================================
// APPROVE TRANSFER
// ================================

const approveTransfer = async (
    transferId,
    userId
) => {

    const response =
        await fetch(
            `${TRANSFER_API_URL}/${transferId}/approve`,
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body:
                    JSON.stringify(
                        {
                            userId:
                                userId
                        }
                    )
            }
        );


    return await handleApiResponse(
        response
    );

};


// ================================
// REJECT TRANSFER
// ================================

const rejectTransfer = async (
    transferId,
    userId,
    rejectionReason
) => {

    const response =
        await fetch(
            `${TRANSFER_API_URL}/${transferId}/reject`,
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body:
                    JSON.stringify(
                        {
                            userId:
                                userId,

                            rejectionReason:
                                rejectionReason
                        }
                    )
            }
        );


    return await handleApiResponse(
        response
    );

};


// ================================
// GET USER AUDIT HISTORY
// ================================

const loadUserHistory = async (
    userId
) => {

    const response =
        await fetch(
            `${AUDIT_API_URL}/user/${userId}`
        );


    return await handleApiResponse(
        response
    );

};


// ================================
// GET ALL AUDIT HISTORY
// ================================

const loadAllHistory = async () => {

    const response =
        await fetch(
            AUDIT_API_URL
        );


    return await handleApiResponse(
        response
    );

};