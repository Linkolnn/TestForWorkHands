import { ref } from 'vue';

export function useCalendarLogic(initialDate) {
  const parseInitialDate = (dateString) => {
    if (!dateString) return new Date();
    
    const [year, month, day] = dateString.split('-').map(Number);
    if (!year || !month || !day) return new Date();
    
    return new Date(year, month - 1, day);
  };
  
  const currentDate = ref(parseInitialDate(initialDate));
  const selectedDate = ref(parseInitialDate(initialDate));
  
  const setCurrentDate = (date) => {
    currentDate.value = date;
  };
  
  const setSelectedDate = (date) => {
    selectedDate.value = date;
  };
  
  return {
    currentDate,
    selectedDate,
    setCurrentDate,
    setSelectedDate
  };
};
