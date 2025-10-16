import React from 'react';

import { toast } from 'react-toastify';

// Validation function using React Toastify
export function validateRegASSo(data) {
    // console.log(data)
    let errors = {};
    // Validate Solutation
    if (!data.solutation) {
        errors.solutation = "Salutation is required.";
    }
    // Validate Name
    if (!data.name) {
        errors.name = "Name is required.";
    }
    // Validate Mobile number (example for 10 digits)
    const mobilePattern = /^[6-9][0-9]{9}$/;
    if (!data.mobile) {
        errors.mobile = "Mobile number is required.";
    } else if (!mobilePattern.test(data.mobile)) {
        errors.mobile = "Mobile number should be 10 digits and start with 6, 7, 8, or 9.";
    }


    // Validate Email ID (simple regex check for email format)
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!data.email) {
        errors.email = "Email ID is required.";
    } else if (!emailPattern.test(data.email)) {
        errors.email = "Invalid email format.";
    }

    // Validate PAN number (example of 10 alphanumeric characters)
    const panPattern = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!data.panNumber) {
        errors.panNumber = "PAN number is required.";
    } else if (!panPattern.test(data.panNumber)) {
        errors.panNumber = "Invalid PAN number.";
    }

    // Validate Password (example: minimum 8 characters, at least 1 letter and 1 number)
    const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!data.password) {
        errors.password = "Password is required.";
    }
    // Validate Confirm Password
    if (data.password !== data.confirmPassword) {
        errors.confirmPassword = "Confirm Password should be same!";
    }

    // Validate IP address (simple pattern to validate IPv4)
    // const ipPattern = /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    // if (!data.StrIP) {
    //     errors.StrIP = "IP Address is required.";
    // } else if (!ipPattern.test(data.StrIP)) {
    //     errors.StrIP = "Invalid IP address format.";
    // }

    // Validate RefAssoID (assuming it’s alphanumeric and required)
    if (!data.refferCode) {
        errors.refferCode = "Referral Associate ID is required.";
    }
    if (!data.refferName) {
        errors.refferName = "Referral Associate AssociateName is required.";
    }

    // If errors exist, show toast error and return false
    if (Object.keys(errors).length > 0) {
        // Display each error using Toastify (react-toastify)
        for (let key in errors) {
            toast.error(errors[key], {
                toastId: errors[key]
            });
        }
        return false; // Return false to indicate validation failure
    }

    return true; // Validation passed
}