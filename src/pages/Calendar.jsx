import { useState, useEffect } from 'react';
import { TrendingUp, Award } from 'lucide-react';
import CalendarView from '../components/CalendarView';
import LookCard from '../components/LookCard';
import { getCalendarEntries, getLooks } from '../lib/supabaseHelpers';

const Calendar = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [calendarEntries, setCalendarEntries] = useState([]);
  const [looks, setLooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadCalendarData();
  }, [selectedDate]);

  const loadCalendarData = async () => {
    try {
      setLoading(true);
      // Get calendar entries for the current month
      const startDate = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
      const endDate = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0);
      
      const [entries, looksData] = await Promise.all([
        getCalendarEntries(startDate.toISOString().split('T')[0], endDate.toISOString().split('T')[0]),
        getLooks()
      ]);
      
      setCalendarEntries(entries);
      setLooks(looksData);
    } catch (err) {
      console.error('Error loading calendar data:', err);
      setError('Failed to load calendar data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const selectedDateString = selectedDate.toISOString().split('T')[0];
  const entryForDate = calendarEntries.find(entry => entry.date === selectedDateString);
  const looksForDate = entryForDate?.looks ? [entryForDate.looks] : [];

  if (loading) {
    return (
      <div className="min-h-screen pb-28 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading calendar...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pb-28 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={loadCalendarData}
            className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Calculate stats from calendar entries
  const entriesThisMonth = calendarEntries.length;
  const mostUsedLook = looks.length > 0 ? looks[0] : null;

  return (
    <div className="min-h-screen pb-28">
      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Outfit Calendar</h1>
          <p className="text-gray-600">Track your daily style journey</p>
        </div>

        {/* Summary Banner */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-gradient-to-br from-purple-50 to-white border border-purple-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <TrendingUp className="text-purple-600" size={20} />
              </div>
              <span className="text-sm font-medium text-gray-600">This Month</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{entriesThisMonth} days</h3>
            <p className="text-sm text-gray-500">outfits logged</p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-white border border-orange-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Award className="text-orange-600" size={20} />
              </div>
              <span className="text-sm font-medium text-gray-600">Total Looks</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{looks.length}</h3>
            <p className="text-sm text-gray-500">outfits created</p>
          </div>
        </div>

        {/* Calendar */}
        <div className="mb-8">
          <CalendarView 
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
          />
        </div>

        {/* Selected Date Looks */}
        {looksForDate.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Looks for {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {looksForDate.map((look) => (
                <LookCard key={look.id} look={look} />
              ))}
            </div>
          </div>
        )}

        {/* Empty State for Selected Date */}
        {looksForDate.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-2xl">
            <p className="text-gray-500">No outfits logged for this date</p>
            <button className="mt-4 text-purple-500 hover:text-purple-600 font-medium text-sm">
              + Add an outfit
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Calendar;
