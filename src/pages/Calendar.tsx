import { useState, useMemo } from "react";
import { useAppData } from "@/context/AppContext";
import { AnimatedPage } from "@/components/AnimatedPage";
import { Calendar as CalendarWidget } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, BookOpen, Flame, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  isToday,
  addMonths,
  subMonths,
} from "date-fns";

const Calendar = () => {
  const { tasks, journal, habits } = useAppData();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Build a map of date -> items
  const dateMap = useMemo(() => {
    const map: Record<string, { tasks: typeof tasks; journal: typeof journal; habits: string[] }> = {};

    const addToDate = (dateStr: string) => {
      if (!map[dateStr]) map[dateStr] = { tasks: [], journal: [], habits: [] };
      return map[dateStr];
    };

    tasks.forEach((t) => {
      if (t.dueDate) addToDate(t.dueDate).tasks.push(t);
      else addToDate(t.createdAt.slice(0, 10)).tasks.push(t);
    });

    journal.forEach((j) => {
      addToDate(j.createdAt.slice(0, 10)).journal.push(j);
    });

    habits.forEach((h) => {
      h.completedDates.forEach((d) => {
        addToDate(d).habits.push(h.name);
      });
    });

    return map;
  }, [tasks, journal, habits]);

  const days = useMemo(
    () => eachDayOfInterval({ start: startOfMonth(currentMonth), end: endOfMonth(currentMonth) }),
    [currentMonth]
  );

  const selectedKey = selectedDate ? format(selectedDate, "yyyy-MM-dd") : null;
  const selectedData = selectedKey ? dateMap[selectedKey] : null;

  // Dates that have activity for calendar widget modifiers
  const activeDates = useMemo(() => days.filter((d) => dateMap[format(d, "yyyy-MM-dd")]), [days, dateMap]);

  return (
    <AnimatedPage className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-semibold tracking-tight mb-1">Calendar</h1>
      <p className="text-muted-foreground text-sm mb-6">
        See your tasks, habits, and journal in one timeline.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
        {/* Month Grid */}
        <div className="glass rounded-xl p-4">
          {/* Month nav */}
          <div className="flex items-center justify-between mb-4">
            <Button variant="ghost" size="icon" onClick={() => setCurrentMonth((m) => subMonths(m, 1))}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <h2 className="text-lg font-medium">{format(currentMonth, "MMMM yyyy")}</h2>
            <Button variant="ghost" size="icon" onClick={() => setCurrentMonth((m) => addMonths(m, 1))}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 text-center text-xs text-muted-foreground mb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="py-1">{d}</div>
            ))}
          </div>

          {/* Day cells */}
          <div className="grid grid-cols-7 gap-1">
            {/* Leading blanks */}
            {Array.from({ length: days[0]?.getDay() ?? 0 }).map((_, i) => (
              <div key={`blank-${i}`} />
            ))}

            {days.map((day) => {
              const key = format(day, "yyyy-MM-dd");
              const data = dateMap[key];
              const selected = selectedDate && isSameDay(day, selectedDate);
              const today = isToday(day);

              return (
                <button
                  key={key}
                  onClick={() => setSelectedDate(day)}
                  className={`
                    relative flex flex-col items-center rounded-lg p-1.5 min-h-[60px] text-sm transition-all
                    hover:bg-accent/50
                    ${selected ? "bg-primary/15 ring-1 ring-primary" : ""}
                    ${today && !selected ? "bg-accent/30" : ""}
                  `}
                >
                  <span className={`text-xs font-medium ${today ? "text-primary" : ""}`}>
                    {format(day, "d")}
                  </span>

                  {data && (
                    <div className="flex gap-0.5 mt-1 flex-wrap justify-center">
                      {data.tasks.length > 0 && (
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-500" title={`${data.tasks.length} tasks`} />
                      )}
                      {data.journal.length > 0 && (
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" title={`${data.journal.length} entries`} />
                      )}
                      {data.habits.length > 0 && (
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" title={`${data.habits.length} habits`} />
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex gap-4 mt-4 text-xs text-muted-foreground justify-center">
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-blue-500" /> Tasks</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-500" /> Journal</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Habits</span>
          </div>
        </div>

        {/* Detail Panel */}
        <div className="glass rounded-xl p-5 min-h-[300px]">
          {selectedDate ? (
            <div className="space-y-4">
              <h3 className="font-medium text-sm">
                {format(selectedDate, "EEEE, MMMM d, yyyy")}
              </h3>

              {!selectedData ? (
                <p className="text-muted-foreground text-sm">Nothing logged this day.</p>
              ) : (
                <>
                  {/* Tasks */}
                  {selectedData.tasks.length > 0 && (
                    <section>
                      <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-blue-500" /> Tasks
                      </div>
                      <div className="space-y-1.5">
                        {selectedData.tasks.map((t) => (
                          <div
                            key={t.id}
                            className={`text-sm px-3 py-1.5 rounded-md bg-background/50 flex items-center justify-between ${
                              t.completed ? "line-through text-muted-foreground" : ""
                            }`}
                          >
                            <span>{t.title}</span>
                            <Badge variant="outline" className="text-[10px] capitalize">
                              {t.priority}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Journal */}
                  {selectedData.journal.length > 0 && (
                    <section>
                      <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-2">
                        <BookOpen className="h-3.5 w-3.5 text-amber-500" /> Journal
                      </div>
                      <div className="space-y-1.5">
                        {selectedData.journal.map((j) => (
                          <div key={j.id} className="text-sm px-3 py-2 rounded-md bg-background/50">
                            <div className="flex items-center gap-1.5 mb-1">
                              {j.mood && <span className="text-base">{j.mood}</span>}
                              {j.tags.map((tag) => (
                                <Badge key={tag} variant="outline" className="text-[10px] px-1.5 py-0">
                                  #{tag}
                                </Badge>
                              ))}
                            </div>
                            <p className="text-muted-foreground line-clamp-3">{j.content}</p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Habits */}
                  {selectedData.habits.length > 0 && (
                    <section>
                      <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-2">
                        <Flame className="h-3.5 w-3.5 text-emerald-500" /> Habits completed
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedData.habits.map((name, i) => (
                          <Badge key={`${name}-${i}`} variant="secondary" className="text-xs">
                            {name}
                          </Badge>
                        ))}
                      </div>
                    </section>
                  )}
                </>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
              Select a day to see details
            </div>
          )}
        </div>
      </div>
    </AnimatedPage>
  );
};

export default Calendar;
