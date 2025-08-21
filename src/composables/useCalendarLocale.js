import { computed, unref } from 'vue';

const locales = {
  en: {
    weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    months: ['January', 'February', 'March', 'April', 'May', 'June', 
             'July', 'August', 'September', 'October', 'November', 'December'],
    firstDayOfWeek: 0
  },
  ru: {
    weekdays: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
    months: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
             'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
    firstDayOfWeek: 1
  }
};

export function useCalendarLocale(locale, currentDate) {
  const currentLocale = computed(() => {
    const localeValue = unref(locale)
    return locales[localeValue] || locales.en
  });
  
  const weekdays = computed(() => currentLocale.value.weekdays);
  
  const monthName = computed(() => {
    const monthIndex = currentDate.value.getMonth()
    return currentLocale.value.months[monthIndex]
  });
  
  const firstDayOfWeek = computed(() => currentLocale.value.firstDayOfWeek);
  
  return {
    weekdays,
    monthName,
    firstDayOfWeek
  };
};
