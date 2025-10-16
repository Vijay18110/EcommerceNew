export const  getLastThreeMonth=()=>{
    const now = new Date();
     return {
    fromDate: new Date(now.getFullYear(), now.getMonth() - 3, 1),
    toDate: new Date(now.getFullYear(), now.getMonth(), 0),
  };
}