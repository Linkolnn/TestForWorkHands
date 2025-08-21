<script setup>
import { ref } from 'vue';
import Calendar from './components/Calendar.vue';

const selectedLocale = ref('ru');
const initialDate = ref('');
const selectedDate = ref('');
const calendarKey = ref(0);

const handleDateSelected = (date) => {
  selectedDate.value = date;
};

const updateInitialDate = () => {
  calendarKey.value++;
};
</script>

<template>
  <div class="app">
    <header class="app__header">
      <h1 class="app__title">Календарь</h1>
      <div class="app__controls">
        <label class="app__label">
          Язык:
          <select v-model="selectedLocale" class="app__select">
            <option value="ru">Русский</option>
            <option value="en">English</option>
          </select>
        </label>
        <label class="app__label">
          Начальная дата:
          <input 
            v-model="initialDate" 
            type="date" 
            class="app__input"
            @change="updateInitialDate"
          >
        </label>
      </div>
    </header>
    
    <main class="app__main">
      <Calendar 
        :key="calendarKey"
        :initial-date="initialDate"
        :locale="selectedLocale"
        @date-selected="handleDateSelected"
      />
      
      <div v-if="selectedDate" class="app__selected">
        <h2 class="app__selected-title">Selected Date:</h2>
        <p class="app__selected-date">{{ selectedDate }}</p>
      </div>
    </main>
  </div>
</template>

<style>
.app {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40px 20px;
  font-family: Roboto, sans-serif;
}

.app__header {
  text-align: center;
  margin-bottom: 40px;
}

.app__title {
  color: white;
  font-size: 32px;
  margin-bottom: 20px;
}

.app__controls {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}

.app__label {
  color: white;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.app__select,
.app__input {
  padding: 8px 12px;
  border-radius: 4px;
  border: 1px solid #ddd;
  font-size: 14px;
  background: white;
}

.app__main {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
}

.app__selected {
  background: white;
  padding: 20px 30px;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.app__selected-title {
  font-size: 18px;
  color: #333;
  margin-bottom: 10px;
}

.app__selected-date {
  font-size: 24px;
  color: #007bff;
  font-weight: 600;
}
</style>
