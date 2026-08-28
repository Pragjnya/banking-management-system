// ================================
// APPLICATION STATE
// ================================

const DEMO_USERS = {

    ADMIN: {
        userId: 1,
        role: ROLES.ADMIN,
        name: "System Admin"
    },

    MAKER_A: {
        userId: 2,
        role: ROLES.MAKER,
        name: "Maker A"
    },

    MAKER_B: {
        userId: 3,
        role: ROLES.MAKER,
        name: "Maker B"
    },

    CHECKER_A: {
        userId: 4,
        role: ROLES.CHECKER,
        name: "Checker A"
    },

    CHECKER_B: {
        userId: 5,
        role: ROLES.CHECKER,
        name: "Checker B"
    }

};


const applicationState = {

    currentUserKey: "ADMIN",

    currentUser: DEMO_USERS.ADMIN,

    currentRole: ROLES.ADMIN,

    currentPage: PAGES.DASHBOARD,

    beneficiaries: []

};


// ================================
// DOM ELEMENTS
// ================================

const pageContentElement =
    document.querySelector("#page-content");

const pageTitleElement =
    document.querySelector("#page-title");

const pageEyebrowElement =
    document.querySelector("#page-eyebrow");

const roleSelectorElement =
    document.querySelector("#role-selector");

const currentUserNameElement =
    document.querySelector("#current-user-name");

const currentUserRoleElement =
    document.querySelector("#current-user-role");

const userAvatarElement =
    document.querySelector("#user-avatar");

const navigationElements =
    document.querySelectorAll(".nav-item");


// ================================
// CUSTOM NOTIFICATION
// ================================

const notificationContainerElement =
    document.querySelector(
        "#notification-container"
    );

const notificationBoxElement =
    document.querySelector(
        "#notification-box"
    );

const notificationMessageElement =
    document.querySelector(
        "#notification-message"
    );

let notificationTimeout;


const showNotification = (
    message,
    type = "success"
) => {

    notificationMessageElement.textContent =
        message;


    notificationBoxElement.className =
        "notification-box";


    notificationBoxElement.classList.add(
        type
    );


    notificationContainerElement.classList.add(
        "show"
    );


    clearTimeout(
        notificationTimeout
    );


    notificationTimeout =
        setTimeout(
            () => {

                notificationContainerElement.classList.remove(
                    "show"
                );

            },
            3000
        );

};


// ================================
// ROLE ACCESS
// ================================

const updateRoleAccess = () => {

    const { currentRole } =
        applicationState;


    document.querySelectorAll(".maker-access")
        .forEach(
            (element) => {

                element.hidden =
                    currentRole !== ROLES.MAKER;

            }
        );


    document.querySelectorAll(".checker-access")
        .forEach(
            (element) => {

                element.hidden =
                    currentRole !== ROLES.CHECKER;

            }
        );


    document.querySelectorAll(".admin-access")
        .forEach(
            (element) => {

                element.hidden =
                    currentRole !== ROLES.ADMIN;

            }
        );

};


// ================================
// USER DISPLAY
// ================================

const updateUserDisplay = () => {

    const currentUser =
        applicationState.currentUser;


    const roleDetails =
        ROLE_DETAILS[
            currentUser.role
        ];


    currentUserNameElement.textContent =
        currentUser.name;


    currentUserRoleElement.textContent =
        roleDetails.label;


    userAvatarElement.textContent =
        currentUser.name.charAt(0);

};


// ================================
// NAVIGATION
// ================================

const updateActiveNavigation = () => {

    const { currentPage } =
        applicationState;


    navigationElements.forEach(
        (element) => {

            const { page } =
                element.dataset;


            element.classList.toggle(
                "active",
                page === currentPage
            );

        }
    );

};


// ================================
// PAGE DETAILS
// ================================

const PAGE_DETAILS = {

    [PAGES.DASHBOARD]: {
        eyebrow: "BANKING MANAGEMENT",
        title: "Operations Overview"
    },

    [PAGES.BENEFICIARIES]: {
        eyebrow: "MAKER OPERATIONS",
        title: "Beneficiary Management"
    },

    [PAGES.TRANSFERS]: {
        eyebrow: "MAKER OPERATIONS",
        title: "Transfer Management"
    },

    [PAGES.APPROVALS]: {
        eyebrow: "CHECKER OPERATIONS",
        title: "Pending Approvals"
    },

    [PAGES.AUTHORIZATION]: {
        eyebrow: "ADMINISTRATION",
        title: "Authorization Management"
    },

    [PAGES.HISTORY]: {
        eyebrow: "ACTIVITY RECORDS",
        title: "Operation History"
    }

};


// ================================
// PAGE HEADER
// ================================

const updatePageHeader = () => {

    const pageDetails =
        PAGE_DETAILS[
            applicationState.currentPage
        ]
        ??
        PAGE_DETAILS[
            PAGES.DASHBOARD
        ];


    pageEyebrowElement.textContent =
        pageDetails.eyebrow;


    pageTitleElement.textContent =
        pageDetails.title;

};


// ================================
// LOAD BENEFICIARIES
// ================================


// ================================
// LOAD PENDING TRANSFERS
// ================================



// ================================
// DASHBOARD
// ================================

const renderDashboard = () => {

    const {
        currentRole,
        beneficiaries
    } = applicationState;


    const roleDetails =
        ROLE_DETAILS[
            currentRole
        ];


    pageContentElement.innerHTML = `
        <section class="dashboard">

            <section class="welcome-card">

                <div>

                    <p class="section-label">
                        ${escapeHtml(
                            roleDetails.label
                        )}
                    </p>

                    <h3>
                        Welcome back,
                        ${escapeHtml(
                            roleDetails.name
                        )}.
                    </h3>

                    <p>
                        Manage banking operations securely through
                        role-based authorization.
                    </p>

                </div>


                <div class="welcome-mark">
                    ${escapeHtml(
                        roleDetails.avatar
                    )}
                </div>

            </section>


            <section class="stats-grid">

                <article class="stat-card">

                    <p class="stat-label">
                        Pending Transfers
                    </p>

                    <strong class="stat-value">
                        0
                    </strong>

                    <span class="stat-description">
                        Awaiting checker action
                    </span>

                </article>


                <article class="stat-card">

                    <p class="stat-label">
                        Approved Today
                    </p>

                    <strong class="stat-value">
                        0
                    </strong>

                    <span class="stat-description">
                        Successfully authorized
                    </span>

                </article>


                <article class="stat-card">

                    <p class="stat-label">
                        Active Beneficiaries
                    </p>

                    <strong class="stat-value">
                        ${beneficiaries.length}
                    </strong>

                    <span class="stat-description">
                        Available for transfers
                    </span>

                </article>

            </section>


            <section class="dashboard-section">

                <div class="section-heading">

                    <div>

                        <p class="section-label">
                            QUICK OVERVIEW
                        </p>

                        <h3>
                            Recent activity
                        </h3>

                    </div>

                </div>


                <div class="empty-state">

                    <div class="empty-state-icon">
                        ◌
                    </div>

                    <h4>
                        No recent activity yet
                    </h4>

                    <p>
                        Your banking activity will appear here.
                    </p>

                </div>

            </section>

        </section>
    `;

};


// ================================
// BENEFICIARIES PAGE
// ================================

const renderBeneficiariesPage = () => {

    const { beneficiaries } =
        applicationState;


    const beneficiaryRows =
        beneficiaries.length > 0
            ? beneficiaries.map(
                (beneficiary) => `
                    <tr>

                        <td>
                            ${escapeHtml(
                                beneficiary.beneficiaryName
                            )}
                        </td>

                        <td>
                            ${escapeHtml(
                                beneficiary.accountNumber
                            )}
                        </td>

                        <td>
                            ${escapeHtml(
                                beneficiary.bankName
                            )}
                        </td>

                        <td>
                            ${escapeHtml(
                                beneficiary.ifscCode
                            )}
                        </td>

                    </tr>
                `
            ).join("")
            : `
                <tr>

                    <td colspan="4">

                        <div class="table-empty-state">
                            No beneficiaries added yet.
                        </div>

                    </td>

                </tr>
            `;


    pageContentElement.innerHTML = `
        <section class="page-layout">

            <section class="content-card">

                <div class="section-heading">

                    <div>

                        <p class="section-label">
                            NEW BENEFICIARY
                        </p>

                        <h3>
                            Add beneficiary
                        </h3>

                    </div>

                </div>


                <form
                    id="beneficiary-form"
                    class="application-form"
                    novalidate
                >

                    <div class="form-grid">

                        <div class="form-group">

                            <label for="beneficiary-name">
                                Beneficiary Name
                            </label>

                            <input
                                id="beneficiary-name"
                                name="beneficiaryName"
                                type="text"
                                placeholder="Enter full name"
                            >

                        </div>


                        <div class="form-group">

                            <label for="account-number">
                                Account Number
                            </label>

                            <input
                                id="account-number"
                                name="accountNumber"
                                type="text"
                                placeholder="Enter account number"
                            >

                        </div>


                        <div class="form-group">

                            <label for="bank-name">
                                Bank Name
                            </label>

                            <input
                                id="bank-name"
                                name="bankName"
                                type="text"
                                placeholder="Enter bank name"
                            >

                        </div>


                        <div class="form-group">

                            <label for="ifsc-code">
                                IFSC Code
                            </label>

                            <input
                                id="ifsc-code"
                                name="ifscCode"
                                type="text"
                                placeholder="Enter IFSC code"
                            >

                        </div>

                    </div>


                    <div class="form-actions">

                        <button
                            class="primary-button"
                            type="submit"
                        >
                            Add Beneficiary
                        </button>

                    </div>

                </form>

            </section>


            <section
                class="content-card beneficiary-list-card"
            >

                <div class="section-heading">

                    <div>

                        <p class="section-label">
                            BENEFICIARY DIRECTORY
                        </p>

                        <h3>
                            Your beneficiaries
                        </h3>

                    </div>


                    <span class="record-count">
                        ${beneficiaries.length} Records
                    </span>

                </div>


                <div class="table-wrapper">

                    <table class="data-table">

                        <thead>

                            <tr>
                                <th>Name</th>
                                <th>Account Number</th>
                                <th>Bank</th>
                                <th>IFSC Code</th>
                            </tr>

                        </thead>


                        <tbody>
                            ${beneficiaryRows}
                        </tbody>

                    </table>

                </div>

            </section>

        </section>
    `;


    const beneficiaryForm =
        document.querySelector(
            "#beneficiary-form"
        );


    beneficiaryForm.addEventListener(
        "submit",
        handleBeneficiarySubmit
    );

};


// ================================
// BENEFICIARY FORM
// ================================

// ================================
// BENEFICIARY FORM
// ================================

const handleBeneficiarySubmit = async (
    event
) => {

    event.preventDefault();


    const form =
        event.currentTarget;


    const formData =
        new FormData(
            form
        );


    const beneficiary =
        Object.fromEntries(
            formData.entries()
        );


    const requiredValues =
        Object.values(
            beneficiary
        );


    const hasEmptyValue =
        requiredValues.some(
            (value) =>
                !String(value).trim()
        );


    if (hasEmptyValue) {

        showNotification(
            MESSAGES.REQUIRED_FIELDS,
            "error"
        );

        return;

    }


    beneficiary.accountNumber =
        beneficiary.accountNumber.trim();


    beneficiary.beneficiaryName =
        beneficiary.beneficiaryName.trim();


    beneficiary.bankName =
        beneficiary.bankName.trim();


    beneficiary.ifscCode =
        beneficiary.ifscCode
            .trim()
            .toUpperCase();


    const duplicateBeneficiary =
        applicationState.beneficiaries.some(
            (existingBeneficiary) =>
                existingBeneficiary.accountNumber ===
                beneficiary.accountNumber
        );


    if (duplicateBeneficiary) {

        showNotification(
            MESSAGES.BENEFICIARY_EXISTS,
            "error"
        );

        return;

    }


    try {

        const data =
            await createBeneficiary(
                {
                    beneficiaryName:
                        beneficiary.beneficiaryName,

                    accountNumber:
                        beneficiary.accountNumber,

                    bankName:
                        beneficiary.bankName,

                    ifscCode:
                        beneficiary.ifscCode,

                    createdBy:
                        applicationState
                            .currentUser
                            .userId
                }
            );


        await loadBeneficiaries();


        renderBeneficiariesPage();


        showNotification(
            data.message
            || MESSAGES.BENEFICIARY_CREATED,
            "success"
        );

    }
    catch (
        error
    ) {

        console.error(
            "Beneficiary creation error:",
            error
        );


        showNotification(
            error.message
            || MESSAGES.ACTION_FAILED,
            "error"
        );

    }

};


// ================================
// TRANSFERS PAGE
// ================================

const renderTransfersPage = () => {

    const {
        beneficiaries
    } = applicationState;


    const beneficiaryOptions =
        beneficiaries.length > 0
            ? beneficiaries.map(
                (beneficiary) => {

                    console.log(
                        "Transfer beneficiary:",
                        beneficiary
                    );


                    return `
                        <option
                            value="${beneficiary.beneficiaryId}"
                        >
                            ${escapeHtml(
                                beneficiary.beneficiaryName
                            )}
                            -
                            ${escapeHtml(
                                beneficiary.accountNumber
                            )}
                            (${escapeHtml(
                                beneficiary.bankName
                            )})
                        </option>
                    `;

                }
            ).join("")
            : "";


    pageContentElement.innerHTML = `

        <section class="page-layout">

            <section class="content-card">

                <div class="section-heading">

                    <div>

                        <p class="section-label">
                            NEW TRANSFER
                        </p>

                        <h3>
                            Create fund transfer
                        </h3>

                    </div>

                </div>


                ${beneficiaries.length === 0
                    ? `

                        <div class="empty-state">

                            <div class="empty-state-icon">
                                +
                            </div>

                            <h4>
                                No beneficiaries available
                            </h4>

                            <p>
                                Add a beneficiary before creating
                                a fund transfer.
                            </p>

                        </div>

                    `
                    : `

                        <form
                            id="transfer-form"
                            class="application-form"
                            novalidate
                        >

                            <div class="form-grid">


                                <div class="form-group">

                                    <label
                                        for="transfer-beneficiary"
                                    >
                                        Beneficiary
                                    </label>

                                    <select
                                        id="transfer-beneficiary"
                                        name="beneficiaryId"
                                    >

                                        <option value="">
                                            Select beneficiary
                                        </option>

                                        ${beneficiaryOptions}

                                    </select>

                                </div>


                                <div class="form-group">

                                    <label
                                        for="transfer-amount"
                                    >
                                        Amount
                                    </label>

                                    <input
                                        id="transfer-amount"
                                        name="amount"
                                        type="number"
                                        min="0.01"
                                        step="0.01"
                                        placeholder="Enter transfer amount"
                                    >

                                </div>


                                <div
                                    class="form-group form-group-full"
                                >

                                    <label
                                        for="transfer-remarks"
                                    >
                                        Remarks
                                    </label>

                                    <input
                                        id="transfer-remarks"
                                        name="remarks"
                                        type="text"
                                        placeholder="Enter transfer remarks"
                                    >

                                </div>

                            </div>


                            <div class="form-actions">

                                <button
                                    class="primary-button"
                                    type="submit"
                                >
                                    Create Transfer
                                </button>

                            </div>

                        </form>

                    `
                }

            </section>

        </section>

    `;


    const transferForm =
        document.querySelector(
            "#transfer-form"
        );


    if (transferForm) {

        transferForm.addEventListener(
            "submit",
            handleTransferSubmit
        );

    }

};


// ================================
// TRANSFER FORM
// ================================

// ================================
// TRANSFER FORM
// ================================

const handleTransferSubmit = async (
    event
) => {

    event.preventDefault();


    const transferForm =
        event.currentTarget;


    const formData =
        new FormData(
            transferForm
        );


    const beneficiaryIdValue =
        formData.get(
            "beneficiaryId"
        );


    const amountValue =
        formData.get(
            "amount"
        );


    const remarks =
        String(
            formData.get(
                "remarks"
            )
            ||
            ""
        ).trim();


    const beneficiaryId =
        Number(
            beneficiaryIdValue
        );


    const amount =
        Number(
            amountValue
        );


    if (
        !beneficiaryIdValue
        ||
        beneficiaryIdValue === "undefined"
        ||
        Number.isNaN(
            beneficiaryId
        )
        ||
        beneficiaryId <= 0
        ||
        !amountValue
        ||
        Number.isNaN(
            amount
        )
        ||
        amount <= 0
        ||
        !remarks
    ) {

        showNotification(
            "Please fill all transfer details.",
            "error"
        );

        return;

    }


    try {

        const data =
            await createTransfer(
                {
                    beneficiaryId:
                        beneficiaryId,

                    amount:
                        amount,

                    remarks:
                        remarks,

                    userId:
                        applicationState
                            .currentUser
                            .userId
                }
            );


        console.log(
            "Transfer backend response:",
            data
        );


        transferForm.reset();


        showNotification(
            data.message
            || "Transfer sent for approval.",
            "success"
        );

    }
    catch (
        error
    ) {

        console.error(
            "Transfer backend error:",
            error
        );


        showNotification(
            error.message
            || "Failed to create transfer.",
            "error"
        );

    }

};

// ================================
// APPROVALS PAGE
// ================================

const renderApprovalsPage = () => {

    pageContentElement.innerHTML = `
        <section class="approvals-page">

            <section class="approvals-header-card">

                <div>

                    <p class="section-label">
                        CHECKER OPERATIONS
                    </p>

                    <h3>
                        Transfer requests awaiting your decision
                    </h3>

                    <p class="approvals-description">
                        Review the maker, beneficiary, amount,
                        and transfer details before approving
                        or rejecting the request.
                    </p>

                </div>


                <div class="approval-summary">

                    <span>
                        PENDING
                    </span>

                    <strong id="pending-transfer-count">
                        ...
                    </strong>

                    <small>
                        Requests
                    </small>

                </div>

            </section>


            <section
                id="pending-transfers-container"
                class="approval-requests-container"
            >

                <div class="empty-state">

                    <p>
                        Loading transfer requests...
                    </p>

                </div>

            </section>

        </section>
    `;


    loadPendingTransfers()
        .then(
            function (transfers) {

                const container =
                    document.querySelector(
                        "#pending-transfers-container"
                    );


                const countElement =
                    document.querySelector(
                        "#pending-transfer-count"
                    );


                if (countElement) {

                    countElement.textContent =
                        transfers.length;

                }


                if (
                    !Array.isArray(transfers)
                    ||
                    transfers.length === 0
                ) {

                    container.innerHTML = `
                        <div class="empty-state">

                            <div class="empty-state-icon">
                                ✓
                            </div>

                            <h4>
                                You're all caught up
                            </h4>

                            <p>
                                There are no transfer requests
                                awaiting approval.
                            </p>

                        </div>
                    `;

                    return;

                }


                const transferCards =
                    transfers.map(
                        function (transfer) {


                            const makerName =
                                transfer.createdByName
                                ||
                                transfer.makerName
                                ||
                                "Maker " + (
                                    transfer.createdBy
                                    || "-"
                                );


                         const beneficiary =
    applicationState.beneficiaries.find(
        function (item) {

            return (
                Number(item.beneficiaryId) ===
                Number(transfer.beneficiaryId)
            );

        }
    );


const beneficiaryName =
    transfer.beneficiaryName
    || beneficiary?.beneficiaryName
    || "Unknown beneficiary";


const accountNumber =
    transfer.accountNumber
    || transfer.beneficiaryAccountNumber
    || beneficiary?.accountNumber
    || "-";


const bankName =
    transfer.bankName
    || beneficiary?.bankName
    || "-";
                            return `

                                <article
                                    class="approval-request-card"
                                >

                                    <div
                                        class="approval-card-top"
                                    >

                                        <div>

                                            <div
                                                class="transfer-request-label"
                                            >
                                                TRANSFER REQUEST
                                            </div>

                                            <h4>
                                                ${escapeHtml(
                                                    String(
                                                        beneficiaryName
                                                    )
                                                )}
                                            </h4>

                                            <p
                                                class="approval-transfer-id"
                                            >
                                                Request #${transfer.transferId}
                                            </p>

                                        </div>


                                        <div
                                            class="pending-status-badge"
                                        >
                                            Pending Review
                                        </div>

                                    </div>


                                    <div
                                        class="approval-flow"
                                    >

                                        <div
                                            class="approval-person"
                                        >

                                            <span
                                                class="approval-avatar maker"
                                            >
                                                ${escapeHtml(
                                                    String(
                                                        makerName
                                                    ).charAt(0)
                                                )}
                                            </span>

                                            <div>

                                                <span>
                                                    RAISED BY
                                                </span>

                                                <strong>
                                                    ${escapeHtml(
                                                        String(
                                                            makerName
                                                        )
                                                    )}
                                                </strong>

                                                <small>
                                                    Maker
                                                </small>

                                            </div>

                                        </div>


                                        <div
                                            class="approval-flow-arrow"
                                        >
                                            →
                                        </div>


                                        <div
                                            class="approval-person"
                                        >

                                            <span
                                                class="approval-avatar beneficiary"
                                            >
                                                ${escapeHtml(
                                                    String(
                                                        beneficiaryName
                                                    ).charAt(0)
                                                )}
                                            </span>

                                            <div>

                                                <span>
                                                    TRANSFER TO
                                                </span>

                                                <strong>
                                                    ${escapeHtml(
                                                        String(
                                                            beneficiaryName
                                                        )
                                                    )}
                                                </strong>

                                                <small>
                                                    ${escapeHtml(
                                                        String(
                                                            bankName
                                                        )
                                                    )}
                                                </small>

                                            </div>

                                        </div>

                                    </div>


                                    <div
                                        class="approval-details-grid"
                                    >

                                        <div
                                            class="approval-detail"
                                        >

                                            <span>
                                                ACCOUNT NUMBER
                                            </span>

                                            <strong>
                                                ${escapeHtml(
                                                    String(
                                                        accountNumber
                                                    )
                                                )}
                                            </strong>

                                        </div>


                                        <div
                                            class="approval-detail amount-detail"
                                        >

                                            <span>
                                                TRANSFER AMOUNT
                                            </span>

                                            <strong>
                                                ₹ ${Number(
                                                    transfer.amount
                                                ).toLocaleString(
                                                    "en-IN",
                                                    {
                                                        minimumFractionDigits: 2
                                                    }
                                                )}
                                            </strong>

                                        </div>


                                        <div
                                            class="approval-detail"
                                        >

                                            <span>
                                                REMARKS
                                            </span>

                                            <strong>
                                                ${escapeHtml(
                                                    String(
                                                        transfer.remarks
                                                        || "No remarks provided"
                                                    )
                                                )}
                                            </strong>

                                        </div>

                                    </div>


                                    <div
                                        class="approval-card-footer"
                                    >

                                        <p>
                                            Review this request carefully.
                                            Your decision will be recorded
                                            in the audit trail.
                                        </p>


                                        <div
                                            class="approval-actions"
                                        >

                                            <button
                                                class="reject-transfer-button"
                                                type="button"
                                                data-transfer-id="${transfer.transferId}"
                                            >
                                                <span>
                                                    ✕
                                                </span>

                                                Reject
                                            </button>


                                            <button
                                                class="approve-transfer-button"
                                                type="button"
                                                data-transfer-id="${transfer.transferId}"
                                            >
                                                <span>
                                                    ✓
                                                </span>

                                                Approve Transfer
                                            </button>

                                        </div>

                                    </div>

                                </article>

                            `;

                        }
                    )
                    .join("");


                container.innerHTML =
                    transferCards;


                document
                    .querySelectorAll(
                        ".approve-transfer-button"
                    )
                    .forEach(
                        function (button) {

                            button.addEventListener(
                                "click",
                                handleApproveTransfer
                            );

                        }
                    );


                document
                    .querySelectorAll(
                        ".reject-transfer-button"
                    )
                    .forEach(
                        function (button) {

                            button.addEventListener(
                                "click",
                                handleRejectTransfer
                            );

                        }
                    );

            }
        )
        .catch(
            function (error) {

                console.error(
                    "Error loading pending transfers:",
                    error
                );


                const container =
                    document.querySelector(
                        "#pending-transfers-container"
                    );


                const countElement =
                    document.querySelector(
                        "#pending-transfer-count"
                    );


                if (countElement) {

                    countElement.textContent =
                        "0";

                }


                container.innerHTML = `
                    <div class="empty-state">

                        <h4>
                            Unable to load transfer requests
                        </h4>

                        <p>
                            ${escapeHtml(
                                error.message
                                || "Please check the server connection."
                            )}
                        </p>

                    </div>
                `;

            }
        );

};
// ================================
// APPROVE TRANSFER
// ================================

// ================================
// APPROVE TRANSFER
// ================================

const handleApproveTransfer = async (
    event
) => {

    const transferId =
        Number(
            event.currentTarget.dataset.transferId
        );


    try {

        const data =
            await approveTransfer(
                transferId,
                applicationState
                    .currentUser
                    .userId
            );


        showNotification(
            data.message
            || MESSAGES.TRANSFER_APPROVED,
            "success"
        );


        renderApprovalsPage();

    }
    catch (
        error
    ) {

        console.error(
            "Approval error:",
            error
        );


        showNotification(
            error.message
            || "Failed to approve transfer.",
            "error"
        );

    }

};
// ================================
// REJECT TRANSFER
// ================================

// ================================
// REJECT TRANSFER
// ================================

const handleRejectTransfer = async (
    event
) => {

    const transferId =
        Number(
            event.currentTarget.dataset.transferId
        );


    const rejectionReason =
        prompt(
            "Enter rejection reason:"
        );


    if (
        rejectionReason === null
        ||
        !rejectionReason.trim()
    ) {

        return;

    }


    try {

        const data =
            await rejectTransfer(
                transferId,
                applicationState
                    .currentUser
                    .userId,
                rejectionReason.trim()
            );


        showNotification(
            data.message
            || MESSAGES.TRANSFER_REJECTED,
            "success"
        );


        renderApprovalsPage();

    }
    catch (
        error
    ) {

        console.error(
            "Rejection error:",
            error
        );


        showNotification(
            error.message
            || "Failed to reject transfer.",
            "error"
        );

    }

};
// ================================
// HISTORY PAGE
// ================================

const renderHistoryPage = async () => {

    pageContentElement.innerHTML = `
        <section class="page-layout">

            <section class="content-card">

                <div class="section-heading">

                    <div>

                        <p class="section-label">
                            ACTIVITY HISTORY
                        </p>

                        <h3>
                            Your banking activity
                        </h3>

                    </div>

                </div>


                <div
                    id="history-container"
                    class="table-wrapper"
                >

                    <div class="empty-state">

                        <p>
                            Loading activity...
                        </p>

                    </div>

                </div>

            </section>

        </section>
    `;


    try {

        const userId =
            applicationState
                .currentUser
                .userId;


        const history =
            await loadUserHistory(
                userId
            );


        const container =
            document.querySelector(
                "#history-container"
            );


        if (
            !Array.isArray(history)
            ||
            history.length === 0
        ) {

            container.innerHTML = `
                <div class="empty-state">

                    <h4>
                        No activity yet
                    </h4>

                    <p>
                        Your banking actions will appear here.
                    </p>

                </div>
            `;

            return;

        }


        const historyRows =
            history.map(
                function (item) {

                    return `
                        <tr>

                            <td>
                                ${item.auditId}
                            </td>

                            <td>
                                ${escapeHtml(
                                    String(
                                        item.actionType
                                        || "-"
                                    )
                                )}
                            </td>

                            <td>
                                ${escapeHtml(
                                    String(
                                        item.entityType
                                        || "-"
                                    )
                                )}
                            </td>

                            <td>
                                ${item.entityId
                                || "-"
                                }
                            </td>

                            <td>
                                ${escapeHtml(
                                    String(
                                        item.status
                                        || "-"
                                    )
                                )}
                            </td>

                            <td>
                                ${escapeHtml(
                                    String(
                                        item.remarks
                                        || "-"
                                    )
                                )}
                            </td>

                        </tr>
                    `;

                }
            )
            .join("");


        container.innerHTML = `

            <table class="data-table">

                <thead>

                    <tr>

                        <th>
                            ID
                        </th>

                        <th>
                            Action
                        </th>

                        <th>
                            Entity
                        </th>

                        <th>
                            Entity ID
                        </th>

                        <th>
                            Status
                        </th>

                        <th>
                            Remarks
                        </th>

                    </tr>

                </thead>

                <tbody>

                    ${historyRows}

                </tbody>

            </table>
        `;

    }
    catch (
        error
    ) {

        console.error(
            "History error:",
            error
        );


        const container =
            document.querySelector(
                "#history-container"
            );


        container.innerHTML = `
            <div class="empty-state">

                <h4>
                    Unable to load activity
                </h4>

                <p>
                    ${escapeHtml(
                        error.message
                        || "Please try again."
                    )}
                </p>

            </div>
        `;

    }

};
// ================================
// PAGE RENDERING
// ================================

const renderCurrentPage = () => {

    updatePageHeader();

    updateActiveNavigation();


    switch (
        applicationState.currentPage
    ) {

        case PAGES.DASHBOARD:

            renderDashboard();

            break;


        case PAGES.BENEFICIARIES:

            renderBeneficiariesPage();

            break;


        case PAGES.TRANSFERS:

            renderTransfersPage();

            break;


        case PAGES.APPROVALS:

            renderApprovalsPage();

            break;


        case PAGES.HISTORY:

            renderHistoryPage();

            break;


        default:

            pageContentElement.innerHTML = `
                <section class="empty-state">

                    <div class="empty-state-icon">
                        ◌
                    </div>

                    <h3>
                        Coming next
                    </h3>

                    <p>
                        This section will be implemented next.
                    </p>

                </section>
            `;

    }

};


// ================================
// ROLE CHANGE
// ================================

const handleRoleChange = (
    event
) => {

    const userKey =
        event.target.value;


    const selectedUser =
        DEMO_USERS[
            userKey
        ];


    if (!selectedUser) {

        return;

    }


    applicationState.currentUserKey =
        userKey;


    applicationState.currentUser =
        selectedUser;


    applicationState.currentRole =
        selectedUser.role;


    applicationState.currentPage =
        PAGES.DASHBOARD;


    updateRoleAccess();

    updateUserDisplay();


    loadBeneficiaries()
        .then(
            function () {

                renderCurrentPage();

            }
        );

};


// ================================
// NAVIGATION EVENT
// ================================

const handleNavigation = (
    event
) => {

    const button =
        event.target.closest(
            ".nav-item"
        );


    if (!button) {

        return;

    }


    const { page } =
        button.dataset;


    if (!page) {

        return;

    }


    applicationState.currentPage =
        page;


   if (
    page === PAGES.BENEFICIARIES
    ||
    page === PAGES.TRANSFERS
    ||
    page === PAGES.APPROVALS
) {

        loadBeneficiaries()
            .then(
                function () {

                    renderCurrentPage();

                }
            );

        return;

    }


    renderCurrentPage();

};


// ================================
// EVENT LISTENERS
// ================================

roleSelectorElement.addEventListener(
    "change",
    handleRoleChange
);


navigationElements.forEach(
    (element) => {

        element.addEventListener(
            "click",
            handleNavigation
        );

    }
);


// ================================
// APPLICATION INITIALIZATION
// ================================

const initializeApplication = () => {

    updateRoleAccess();

    updateUserDisplay();


    loadBeneficiaries()
        .then(
            function () {

                renderCurrentPage();

            }
        );

};


initializeApplication();