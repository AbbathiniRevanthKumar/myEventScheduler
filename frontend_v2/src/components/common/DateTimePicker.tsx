
import { useState } from "react";
import { CalendarIcon, Clock, X } from "lucide-react";
import { format } from "date-fns";
import type { ChangeEvent } from "react";

import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "../ui/calendar";
import { Input } from "../ui/input";

type Props = {
  value?: Date;
  onChange: (date?: Date) => void;
};

const DateTimePicker = ({ value, onChange }: Props) => {
  const [open, setOpen] = useState(false);

  const handleDateChange = (selectedDate?: Date) => {
    if (!selectedDate) return;

    // Create a new Date instead of mutating the selected date
    const date = new Date(selectedDate);

    // Preserve existing time when changing the date
    if (value) {
      date.setHours(
        value.getHours(),
        value.getMinutes(),
        0,
        0
      );
    } else {
      date.setSeconds(0, 0);
    }

    onChange(date);
  };

  const handleTimeChange = (e: ChangeEvent<HTMLInputElement>) => {
    const time = e.target.value;

    if (!time) return;

    const [hours, minutes] = time.split(":").map(Number);

    // Use the selected date or today's date
    const date = value ? new Date(value) : new Date();

    date.setHours(hours, minutes, 0, 0);

    onChange(date);
  };

  const handleClear = () => {
    onChange(undefined);
  };

  const selectedTime = value
    ? format(value, "HH:mm")
    : "";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            className="w-full justify-start text-left font-normal"
          >
            <CalendarIcon size={16} className="mr-2 shrink-0" />

            <span className={value ? "text-text-primary" : "text-text-secondary"}>
              {value
                ? format(value, "PPP 'at' HH:mm")
                : "Select date & time"}
            </span>
          </Button>
        }
      />

      <PopoverContent
        className="w-auto p-0"
        align="start"
      >
        <Calendar
          mode="single"
          selected={value}
          onSelect={handleDateChange}
        />

        <div className="border-t border-border p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-text-secondary" />
            <span className="text-sm font-medium text-text-primary">
              Select time
            </span>
          </div>

          <Input
            type="time"
            value={selectedTime}
            onChange={handleTimeChange}
            className="w-full"
          />

          <div className="flex items-center justify-between pt-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleClear}
              disabled={!value}
              className="text-text-secondary"
            >
              <X size={14} className="mr-1" />
              Clear
            </Button>

            <Button
              type="button"
              size="sm"
              onClick={() => setOpen(false)}
              className="bg-accent-primary hover:bg-accent-hover"
            >
              Done
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default DateTimePicker;
