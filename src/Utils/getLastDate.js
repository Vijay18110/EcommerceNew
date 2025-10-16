export const getLastMonth = () => {
  const now = new Date();
  return {
    fromDate: new Date(now.getFullYear(), now.getMonth() - 1, 1),
    toDate: new Date(now.getFullYear(), now.getMonth(), 0),
  };
};
