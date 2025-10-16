import { toast } from "react-toastify";

export const validateAddress = (address) => {
    const errors = {
        personal: {},
        communication: {},
    };
    // Validate personal address
    if (!/^\d{6}$/.test(address.personal.pincode)) {
        toast.error("Enter a valid 6-digit pincode", {
            toastId: "err"
        })
        errors.personal.pincode = "Enter a valid 6-digit pincode";
        return false
    }
    if (!address.personal.city.trim()) {
        toast.error("City is required", {
            toastId: "err"
        });
        errors.personal.city = "City is required";
        return false

    }
    if (!address.personal.state.trim()) {
        toast.error("State is required", {
            toastId: "err"
        });

        errors.personal.state = "State is required";
        return false

    }
    if (!address.personal.fullAddress.trim()) {
        toast.error("Full address is required", {
            toastId: "err"
        });

        errors.personal.fullAddress = "Full address is required";
        return false

    }

    // Validate communication address (if not same as personal)
    if (!address.communication.sameAsPersonal) {
        if (!/^\d{6}$/.test(address.communication.pincode)) {
            toast.error("Enter a valid 6-digit pincode", {
                toastId: "err"
            })
            errors.communication.pincode = "Enter a valid 6-digit pincode";
            return false

        }
        if (!address.communication.city.trim()) {
            toast.error("City is required", {
                toastId: "err"
            });

            errors.communication.city = "City is required";
            return false

        }
        if (!address.communication.state.trim()) {
            toast.error("State is required", {
                toastId: "err"
            });

            errors.communication.state = "State is required";
            return false

        }
        if (!address.communication.fullAddress.trim()) {
            toast.error("Full address is required", {
                toastId: "err"
            });

            errors.communication.fullAddress = "Full address is required";
            return false

        }
    }

    // Return errors and isValid flag
    const isValid =
        Object.keys(errors.personal).length === 0 &&
        Object.keys(errors.communication).length === 0;

    return { isValid, errors };
};
