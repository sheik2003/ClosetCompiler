import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { looks } from '../data/looks';

const CalendarView = ({ onDateChange, selectedDate }) => {
  const getLooksForDate = (date) => {
    return looks.filter(look => look.date === date.toISOString().split('T')[0]);
  };

  const tileContent = ({ date, view }) => {
    if (view === 'month') {
      const dateLooks = getLooksForDate(date);
      if (dateLooks.length > 0) {
        return (
          <div className="flex justify-center mt-1">
            <div className="w-6 h-6 rounded-full bg-lavender-400"></div>
          </div>
        );
      }
    }
    return null;
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <Calendar
        onChange={onDateChange}
        value={selectedDate}
        tileContent={tileContent}
        className="w-full border-none"
      />
    </div>
  );
};

export default CalendarView;

