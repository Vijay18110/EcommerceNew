export const  getCurrentMonth=()=>{
    const now = new Date();
    return {fromDate:new Date(now.getFullYear(),now.getMonth(),1),toDate:new Date()}
}