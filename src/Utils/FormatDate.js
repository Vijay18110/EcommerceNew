export const formatDate = (date) => {
  console.log(date)
  if (!date) return;
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();
  const formattedday = day < 10 ? `0${day}` : day;
  const formattedmonth = month < 10 ? `0${month}` : month;

  return `${formattedday}-${formattedmonth}-${year}`;
};
