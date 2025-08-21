<template>
  <article class="calendar">
    <div class="calendar__header">
      <button 
        class="calendar__nav-button calendar__nav-button--prev" 
        @click="navigateToPreviousMonth"
      >
        ‹
      </button>
      <div class="calendar__month-year">
        {{ formattedMonthYear }}
      </div>
      <button 
        class="calendar__nav-button calendar__nav-button--next" 
        @click="navigateToNextMonth"
      >
        ›
      </button>
    </div>
    
    <div class="calendar__weekdays">
      <div 
        v-for="weekday in weekdays" 
        :key="weekday"
        class="calendar__weekday"
      >
        {{ weekday }}
      </div>
    </div>
    
    <div class="calendar__days">
      <div 
        v-for="day in calendarDays" 
        :key="day.key"
        class="calendar__day"
        :class="{
          'calendar__day--other-month': !day.isCurrentMonth,
          'calendar__day--selected': isSelectedDay(day),
          'calendar__day--today': isToday(day)
        }"
        @click="selectDate(day)"
      >
        {{ day.date }}
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed, toRef } from 'vue';
import { useCalendarLogic } from '../composables/useCalendarLogic';
import { useCalendarLocale } from '../composables/useCalendarLocale';
import { useDateFormatter } from '../composables/useDateFormatter';

const props = defineProps({
  initialDate: {
    type: String,
    default: null
  },
  locale: {
    type: String,
    default: 'ru'
  }
});

const emit = defineEmits(['date-selected']);

const { currentDate, selectedDate, setCurrentDate, setSelectedDate } = useCalendarLogic(props.initialDate);
const localeRef = toRef(props, 'locale');
const { weekdays, firstDayOfWeek } = useCalendarLocale(localeRef, currentDate);
const { formatMonthYear } = useDateFormatter(localeRef);

const formattedMonthYear = computed(() => formatMonthYear(currentDate.value));

const calendarDays = computed(() => {
  const year = currentDate.value.getFullYear();
  const month = currentDate.value.getMonth();
  const firstDay = new Date(year, month, 1);
  const startDate = new Date(firstDay);
  
  const dayOfWeek = firstDay.getDay();
  const daysToSubtract = (dayOfWeek - firstDayOfWeek.value + 7) % 7;
  startDate.setDate(startDate.getDate() - daysToSubtract);
  
  const days = [];
  const current = new Date(startDate);
  
  for (let i = 0; i < 42; i++) {
    days.push({
      date: current.getDate(),
      month: current.getMonth(),
      year: current.getFullYear(),
      isCurrentMonth: current.getMonth() === month,
      key: `${current.getFullYear()}-${current.getMonth()}-${current.getDate()}`
    });
    current.setDate(current.getDate() + 1);
  }
  
  return days
});

const navigateToPreviousMonth = () => {
  const newDate = new Date(currentDate.value);
  newDate.setMonth(newDate.getMonth() - 1);
  setCurrentDate(newDate);
};

const navigateToNextMonth = () => {
  const newDate = new Date(currentDate.value);
  newDate.setMonth(newDate.getMonth() + 1);
  setCurrentDate(newDate);
};

const selectDate = (day) => {
  if (!day.isCurrentMonth) {
    const newDate = new Date(day.year, day.month, day.date);
    setCurrentDate(newDate);
  };
  
  const selected = new Date(day.year, day.month, day.date);
  setSelectedDate(selected);
  
  const formattedDate = `${day.year}-${String(day.month + 1).padStart(2, '0')}-${String(day.date).padStart(2, '0')}`;
  emit('date-selected', formattedDate);
};

const isSelectedDay = (day) => {
  if (!selectedDate.value) return false;
  return day.date === selectedDate.value.getDate() &&
         day.month === selectedDate.value.getMonth() &&
         day.year === selectedDate.value.getFullYear();
};

const isToday = (day) => {
  const today = new Date();
  return day.date === today.getDate() &&
         day.month === today.getMonth() &&
         day.year === today.getFullYear();
};
</script>

<style>
.calendar {
  width: 320px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 16px;
  font-family: Roboto, sans-serif;
  background: white;
}

.calendar__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.calendar__nav-button {
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 20px;
  color: #333;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.calendar__nav-button:hover {
  background-color: #f0f0f0;
}

.calendar__month-year {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.calendar__weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-bottom: 8px;
}

.calendar__weekday {
  text-align: center;
  font-size: 12px;
  font-weight: 600;
  color: #666;
  padding: 8px 0;
}

.calendar__days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
}

.calendar__day {
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 4px;
  font-size: 14px;
  color: #333;
  transition: background-color 0.2s;
}

.calendar__day:hover {
  background-color: #f0f0f0;
}

.calendar__day--other-month {
  color: #ccc;
}

.calendar__day--selected {
  background-color: #007bff;
  color: white;
}

.calendar__day--selected:hover {
  background-color: #0056b3;
}

.calendar__day--today {
  border: 2px solid #007bff;
}
</style>
