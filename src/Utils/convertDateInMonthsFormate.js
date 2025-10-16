const convertInMonthsFormat = (input) => {
    const [day, month, year] = input.split("-");
    const months = [
        "Jan", "Feb", "March", "April", "May", "June",
        "July", "August", "Sep", "October", "Nov", "Dec"
    ];

    return `${day}-${months[parseInt(month) - 1]}-${year}`
}
export default convertInMonthsFormat;