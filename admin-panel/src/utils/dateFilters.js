export const getWeekRange = () => {
    const now = new Date();
    const day = now.getDay();
    
    const diffToMonday = now.getDate() - day + (day === 0 ? -6 : 1);
  
    const start = new Date(now.setDate(diffToMonday));
    start.setHours(0, 0, 0, 0);
  
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    end.setHours(23, 59, 59, 999);
  
    return { start, end };
  };
  
  export const getMonthRange = () => {
    const now = new Date();
  
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  
    return { start, end };
  };