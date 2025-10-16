import { toast } from "react-toastify";
// Validate PAN number (10 characters: 5 letters, 4 digits, 1 letter)
const validatePan = (pan) => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return panRegex.test(pan);
};
// Validate Aadhar number (12 digits)
const validateAadhar = (aadhar) => {
    const aadharRegex = /^\d{12}$/;
    return aadharRegex.test(aadhar);
};
const validatePincode = (pincode) => {
    const pincodeRegex = /^[1-9][0-9]{5}$/;
    return pincodeRegex.test(pincode);
};
// Validate Mobile Number (10 digits, starting with 7, 8, or 9);
const validateMobile = (mobile) => {
    const mobileRegex = /^[689][0-9]{9}$/;
    return mobileRegex.test(mobile);
};
// Validate Form
export const validateBussinessCustomerRegistration = (formData) => {
    // Check if each field is empty or invalid
    console.log(formData)
    if (!formData?.solutation || formData?.solutation?.trim() === '') {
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
    if (!formData.aadharNumber || formData.aadharNumber.trim() === '') {
        toast.error('Aadhar Number is required');
        return false;
    }
    if (!validateAadhar(formData.aadharNumber)) {
        toast.error('Invalid Aadhar Number');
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
    if (!formData.pinCode || formData.pinCode.trim() === '') {
        toast.error('Pincode is required');
        return false;
    }
    if (!validatePincode(formData.pinCode)) {
        toast.error('Invalid Pincode Number');
        return false;
    }
    if (!formData.city || formData.city.trim() === '') {
        toast.error('City is required');
        return false;
    }
    if (!formData.state || formData.state.trim() === '') {
        toast.error('State is required');
        return false;
    }
    if (!formData.address || formData.address.trim() === '') {
        toast.error('Address is required');
        return false;
    }
    // If all validations pass
    return true;
};
