export const  getLastSixMonth=()=>{
    const now = new Date();
     return {
    fromDate: new Date(now.getFullYear(), now.getMonth() - 6, 1),
    toDate: new Date(now.getFullYear(), now.getMonth(), 0),
  };
}