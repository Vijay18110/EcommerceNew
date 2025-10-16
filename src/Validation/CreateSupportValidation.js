import { toast } from "react-toastify";

export const validateCreateSupport = (formData) => {
    // Check if each field is empty or invalid
    if (!formData.supportFor || formData.supportFor.trim() === '') {
        toast.error('SupportFor is required');
        return false;
    }
    if (!formData.supportType || formData.supportType.trim() === '') {
        toast.error('Support Type is required');
        return false;
    }
    if (!formData.subject || formData.subject.trim() === '') {
        toast.error('Subject is required');
        return false;
    }
    if (!formData.priority || formData.priority.trim() === '') {
        toast.error('Priority is required');
        return false;
    }
   
    // If all validations pass
    return true;
};
