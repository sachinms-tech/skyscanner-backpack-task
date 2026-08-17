import React, { useState } from 'react';
import BpkButton from '@skyscanner/backpack-web/bpk-component-button';
import BpkCalendar from '@skyscanner/backpack-web/bpk-component-calendar';

import './App.scss';

const daysOfWeek = [
  { name: 'Monday', abbr: 'Mon' },
  { name: 'Tuesday', abbr: 'Tue' },
  { name: 'Wednesday', abbr: 'Wed' },
  { name: 'Thursday', abbr: 'Thu' },
  { name: 'Friday', abbr: 'Fri' },
  { name: 'Saturday', abbr: 'Sat' },
  { name: 'Sunday', abbr: 'Sun' },
];

const formatDateFull = (date) =>
  date.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

const formatMonth = (date) =>
  date.toLocaleDateString('en-GB', {
    month: 'long',
    year: 'numeric',
  });

function App() {
  const today = new Date();

  const [selectedDate, setSelectedDate] = useState(today);
  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const handleDateSelect = (event, { date }) => {
    setSelectedDate(date);
  };

  const handleMonthChange = (event, { month }) => {
    setCurrentMonth(month);
  };

  return (
    <div className="App">
      <h1>Flight Schedule</h1>

      <BpkCalendar
        id="flight-schedule-calendar"
        daysOfWeek={daysOfWeek}
        weekStartsOn={1}
        formatDateFull={formatDateFull}
        formatMonth={formatMonth}
        changeMonthLabel="Change month"
        nextMonthLabel="Next month"
        previousMonthLabel="Previous month"
        month={currentMonth}
        onMonthChange={handleMonthChange}
        onDateSelect={handleDateSelect}
        date={selectedDate}
      />

      <BpkButton onClick={() => {}}>
        Continue
      </BpkButton>
    </div>
  );
}

export default App;