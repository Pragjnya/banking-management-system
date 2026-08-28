// ========================================
// BENEFICIARY DATA
// ========================================

let beneficiaries = [];

const API_URL =
    "http://localhost:8082/api/beneficiaries";


// ========================================
// LOAD BENEFICIARIES FROM DATABASE
// ========================================

async function loadBeneficiaries() {

    try {

        const response =
            await fetch(
                API_URL
            );


        if (!response.ok) {

            throw new Error(
                "Failed to fetch beneficiaries"
            );
        }


        const data =
            await response.json();


        beneficiaries =
            data.map(
                function (beneficiary) {

                    return {

                        id:
                            beneficiary.beneficiaryId,

                        name:
                            beneficiary.beneficiaryName,

                        accountNumber:
                            beneficiary.accountNumber,

                        bankName:
                            beneficiary.bankName,

                        ifscCode:
                            beneficiary.ifscCode,

                        status:
                            "ACTIVE"

                    };

                }
            );


        renderBeneficiaryTable();

    } catch (error) {

        console.error(
            "Error loading beneficiaries:",
            error
        );

    }

}


// ========================================
// RENDER BENEFICIARY TABLE
// ========================================

function renderBeneficiaryTable() {

    const tableContainer =
        document.querySelector(
            "#beneficiary-table-container"
        );


    if (beneficiaries.length === 0) {

        tableContainer.innerHTML = `

            <div class="empty-state">

                <div class="empty-state-icon">
                    +
                </div>

                <h4>
                    No beneficiaries yet
                </h4>

                <p>
                    Add a beneficiary to begin creating transfers.
                </p>

            </div>

        `;

        return;
    }


    tableContainer.innerHTML = `

        <table class="data-table">

            <thead>

                <tr>

                    <th>Name</th>

                    <th>Account Number</th>

                    <th>Bank</th>

                    <th>IFSC Code</th>

                    <th>Status</th>

                    <th>Action</th>

                </tr>

            </thead>

            <tbody>

                ${beneficiaries.map(
                    function (beneficiary) {

                        return `

                            <tr>

                                <td>
                                    ${beneficiary.name}
                                </td>

                                <td>
                                    ${beneficiary.accountNumber}
                                </td>

                                <td>
                                    ${beneficiary.bankName}
                                </td>

                                <td>
                                    ${beneficiary.ifscCode}
                                </td>

                                <td>
                                    ${beneficiary.status}
                                </td>

                                <td>

                                    <button
                                        class="delete-beneficiary-button"
                                        type="button"
                                        data-id="${beneficiary.id}"
                                    >
                                        Remove
                                    </button>

                                </td>

                            </tr>

                        `;

                    }
                ).join("")}

            </tbody>

        </table>

    `;


    setupDeleteBeneficiaryEvents();

}


// ========================================
// EVENT LISTENERS
// ========================================

function setupBeneficiaryEvents() {

    const showFormButton =
        document.querySelector(
            "#show-beneficiary-form"
        );


    const formContainer =
        document.querySelector(
            "#beneficiary-form-container"
        );


    const beneficiaryForm =
        document.querySelector(
            "#beneficiary-form"
        );


    // ========================================
    // SHOW / HIDE FORM
    // ========================================

    showFormButton.addEventListener(
        "click",
        function () {

            const isHidden =
                formContainer.style.display ===
                "none";


            formContainer.style.display =
                isHidden
                    ? "block"
                    : "none";


            showFormButton.textContent =
                isHidden
                    ? "Close Form"
                    : "+ Add Beneficiary";

        }
    );


    // ========================================
    // ADD BENEFICIARY
    // ========================================

    beneficiaryForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();


            const name =
                document
                    .querySelector(
                        "#beneficiary-name"
                    )
                    .value
                    .trim();


            const accountNumber =
                document
                    .querySelector(
                        "#account-number"
                    )
                    .value
                    .trim();


            const bankName =
                document
                    .querySelector(
                        "#bank-name"
                    )
                    .value
                    .trim();


            const ifscCode =
                document
                    .querySelector(
                        "#ifsc-code"
                    )
                    .value
                    .trim()
                    .toUpperCase();


            try {

                const response =
                    await fetch(
                        API_URL,
                        {
                            method:
                                "POST",

                            headers: {

                                "Content-Type":
                                    "application/json"

                            },

                            body:
                                JSON.stringify(
                                    {

                                        beneficiaryName:
                                            name,

                                        accountNumber:
                                            accountNumber,

                                        bankName:
                                            bankName,

                                        ifscCode:
                                            ifscCode,

                                        createdBy:
                                            2

                                    }
                                )

                        }
                    );


                const result =
                    await response.json();


                // ========================================
                // ACCOUNT ALREADY EXISTS
                // ========================================

                if (
                    response.status === 409
                ) {

                    alert(
                        result.message ||
                        "Account number already exists."
                    );

                    return;
                }


                // ========================================
                // OTHER ERRORS
                // ========================================

                if (
                    !response.ok
                ) {

                    alert(
                        result.message ||
                        "Failed to add beneficiary."
                    );

                    return;
                }


                // ========================================
                // SUCCESS
                // ========================================

                alert(
                    "Beneficiary added successfully."
                );


                beneficiaryForm.reset();


                formContainer.style.display =
                    "none";


                showFormButton.textContent =
                    "+ Add Beneficiary";


                // Fetch fresh data from database
                await loadBeneficiaries();

            } catch (error) {

                console.error(
                    "Error adding beneficiary:",
                    error
                );


                alert(
                    "Could not connect to the server."
                );

            }

        }
    );

}


// ========================================
// DELETE EVENTS
// ========================================
// Currently this only shows a message because
// your backend does not yet have DELETE API.
// Do not remove from frontend only, otherwise
// it will return after refresh.
// ========================================

function setupDeleteBeneficiaryEvents() {

    const deleteButtons =
        document.querySelectorAll(
            ".delete-beneficiary-button"
        );


    deleteButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    alert(
                        "Remove beneficiary API is not implemented yet."
                    );

                }
            );

        }
    );

}


// ========================================
// INITIALIZE
// ========================================

function initializeBeneficiaries() {

    setupBeneficiaryEvents();

    loadBeneficiaries();

}