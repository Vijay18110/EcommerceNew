import { toast } from "react-toastify";
// Validate PAN number (10 characters: 5 letters, 4 digits, 1 letter)
const validatePan = (pan) => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return panRegex.test(pan);
};

// Validate Mobile Number (10 digits, starting with 7, 8, or 9);
const validateMobile = (mobile) => {
    const mobileRegex = /^[689][0-9]{9}$/;
    return mobileRegex.test(mobile);
};
// Validate Form
export const validateBussinessAssociateRegistration = (formData) => {
    console.log(formData)
    // Check if each field is empty or invalid
    if (!formData.solutation || formData.solutation.trim() === '') {
        toast.error('Salutation is required');
        return false;
    }
    if (!formData.name || formData.name.trim() === '') {
        toast.error('Name is required');
        return false;
    }
    if (!formData.mobile || formData.mobile.trim() === '') {
        toast.error('Mobile Number is required');
        return false;
    }
    if (!validateMobile(formData.mobile)) {
        toast.error('Invalid Mobile Number');
        return false;
    }
    if (!formData.email || formData.email.trim() === '' || !/\S+@\S+\.\S+/.test(formData.email)) {
        toast.error('Valid Email ID is required');
        return false;
    }
    if (!formData.password || formData.password.trim() === '') {
        toast.error('Password is required');
        return false;
    }
    if (!formData.confirmPassword) {
        toast.error('Confirm Password Required!');
        return false;
    }
    if (formData.password !== formData.confirmPassword) {
        toast.error('Confirm Password must be Same');
        return false;
    }
    if (!formData.panNumber || formData.panNumber.trim() === '') {
        toast.error('pan Number is required');
        return false;
    }
    if (!validatePan(formData.panNumber)) {
        toast.error('Invalid PAN Number');
        return false;
    }

    if (!formData.refferCode || formData.refferCode.trim() === '') {
        toast.error('Refferal code is required');
        return false;
    }
    // if (!formData.refferName || formData.refferName.trim() === '') {
    //     toast.error('Refferal name is required');
    //     return false;
    // }
    // If all validations pass
    return true;
};
