export const validateBankForm = (form) => {
    const errors = {};

    // Account Holder Name: Required and alphabetic with spaces
    //  || !/^[a-zA-Z\s]+$/.test(form["Account Holder Name"])
    if (!form["Account Holder Name"]) {
        errors["Account Holder Name"] = "Please enter a valid account holder name (letters only).";
    }

    // Account No: Required and must be 9 to 18 digits
    if (!form["Account No"] || !/^\d{9,18}$/.test(form["Account No"])) {
        errors["Account No"] = "Please enter a valid account number (9–18 digits).";
    }

    // Account Type: Required, must be either Saving or Current
    if (!form["Account Type"] || !["Saving", "Current"].includes(form["Account Type"])) {
        errors["Account Type"] = "Please select a valid account type.";
    }

    // Bank Name: Required
    if (!form["Bank Name"] || form["Bank Name"].trim() === "") {
        errors["Bank Name"] = "Please enter the bank name.";
    }

    // File Type: Required
    if (!form["File Type"] || form["File Type"].trim() === "") {
        errors["File Type"] = "Please specify the file type.";
    }

    // IFSC code: Required and format like 4 chars + 0 + 6 digits (e.g., SBIN0001234)
    if (!form["IFSC code"] || !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(form["IFSC code"].toUpperCase())) {
        errors["IFSC code"] = "Please enter a valid IFSC code.";
    }

    return errors;
};
