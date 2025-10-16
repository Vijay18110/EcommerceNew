import { toast } from "react-toastify";

export const createReqSitevalidation = (data) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const phoneRegex = /^[0-9]{10}$/; // Assuming a 10-digit phone number format
    // Get today's date and tomorrow's date
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    // Format date to 'yyyy-mm-dd' for comparison
    const formatDate = (date) => date.toISOString().split('T')[0];
    const minDate = formatDate(today);      // Today’s date
    const maxDate = formatDate(tomorrow);   // Tomorrow’s date
    // Validation for each field

    for (let key in data) {
        // Check if any field is empty
        if (data[key] === "" || key != 'date' && data[key]?.trim() === "") {
            toast.error(`${key} is required`);
            return false;
        }
        // Validate Email
        if (key === "visitorEmail" && !emailRegex.test(data.visitorEmail)) {
            toast.error("Invalid Email ID.");
            return false;
        }
        // Validate Phone Number
        if (key === "visitorContactNumber" && !phoneRegex.test(data.visitorContactNumber)) {
            toast.error("Invalid phone number.");
            return false;
        }
        // Validate SitVisitDate to ensure it's today or tomorrow
        if (key === "date") {
            const selectedDate = data.date;
            if (selectedDate < minDate || selectedDate > maxDate) {
                toast.error("Visit date must be today or tomorrow.");
                return false;
            }
        }
        if (data.location === "0") {
            toast.error("Location Is Required !");
            return false;
        }
        if (data.noOfPersions > 10) {
            toast.error("Maximum 10 Person Only Allowed");
            return false;
        }
        if (data.timeSlots === "0") {
            toast.error("Time Slot Required !");
            return false;
        }

    }

    return true;
};
