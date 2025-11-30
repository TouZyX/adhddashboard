import React from 'react';
import { CalendarIcon, ClockIcon } from 'lucide-react';
interface CalendarEvent {
  id: string;
  title: string;
  time: string;
  duration: string;
  color: string;
}
interface CalendarWidgetProps {
  events: CalendarEvent[];
}
export function CalendarWidget({
  events
}: CalendarWidgetProps) {
  return <div className="bg-white rounded-xl p-6 border border-neutral-200">
      <div className="flex items-center gap-2 mb-5">
        <CalendarIcon size={20} className="text-neutral-700" />
        <h2 className="text-lg font-semibold text-neutral-900">
          Today's Schedule
        </h2>
      </div>

      {events.length === 0 ? <div className="text-center py-8">
          <p className="text-neutral-500">No events scheduled for today</p>
        </div> : <div className="space-y-3">
          {events.map(event => <div key={event.id} className="flex items-start gap-3 p-3 rounded-lg bg-neutral-50 border border-neutral-200">
              <div className={`w-1 h-full rounded-full ${event.color} mt-1`} />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-neutral-900 truncate">
                  {event.title}
                </p>
                <div className="flex items-center gap-3 mt-1 text-sm text-neutral-600">
                  <span className="flex items-center gap-1">
                    <ClockIcon size={14} />
                    {event.time}
                  </span>
                  <span>•</span>
                  <span>{event.duration}</span>
                </div>
              </div>
            </div>)}
        </div>}
    </div>;
}