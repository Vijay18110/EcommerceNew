export const checkIsFileUploaded = (imgUrlFromBackend) => {
    try {
        if (imgUrlFromBackend === "https://erp.ravbiz.in/UploadFile/AssoAdditionalFiles/no-img.png") {
            return false;
        }
        return true;
    } catch (err) {
        console.log(err);
        toast.error(err?.message);
        return true
    }
}