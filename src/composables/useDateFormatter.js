import { unref } from 'vue';

const monthNames = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 
       'July', 'August', 'September', 'October', 'November', 'December'],
  ru: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
       'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь']
};

function getMonthName(date, locale) {
  const names = monthNames[locale] || monthNames.en;
  return names[date.getMonth()];
};

export function useDateFormatter(locale) {
  const formatMonthYear = (date) => {
    const localeValue = unref(locale);
    const month = getMonthName(date, localeValue);
    return `${month} ${date.getFullYear()}`;
  };
  
  return {
    formatMonthYear
  };
};