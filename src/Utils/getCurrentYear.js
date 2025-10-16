export const  getCurrentYear=()=>{
    const now = new Date();
     return {
    fromDate: new Date(now.getFullYear(), 0, 1),
    toDate: new Date(),
  };
}