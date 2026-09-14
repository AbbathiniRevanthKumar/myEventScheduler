import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";

import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "../ui/calendar";
import { Input } from "../ui/input";

type Props = {
  value?: Date;
  onChange: (date?: Date) => void;
};

const DateTimePicker = ({ value, onChange }: Props) => {
  const handleDateChange = (date?: Date) => {
    if (!date) return;

    // Preserve existing time when changing the date
    if (value) {
      date.setHours(value.getHours());
      date.setMinutes(value.getMinutes());
    }

    onChange(date);
  };

  const handleTimeChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const time = e.target.value;

    if (!time) return;

    const [hours, minutes] = time.split(":");

    const date = value ? new Date(value) : new Date();

    date.setHours(Number(hours));
    date.setMinutes(Number(minutes));
    date.setSeconds(0);
    date.setMilliseconds(0);

    onChange(date);
  };

  const selectedTime = value
    ? `${value.getHours().toString().padStart(2, "0")}:${value
        .getMinutes()
        .toString()
        .padStart(2, "0")}`
    : "";

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            className="w-full justify-start text-left font-normal"
          />
        }
      >
        <CalendarIcon size={16} className="mr-2" />

        {value
          ? format(value, "PPP 'at' HH:mm")
          : "Select date & time"}
      </PopoverTrigger>

      <PopoverContent
        className="w-auto p-0"
        align="start"
      >
        {/* Calendar */}

        <Calendar
          mode="single"
          selected={value}
          onSelect={handleDateChange}
        />

        {/* Time */}

        <div className="border-t border-border p-4">
          <div className="mb-2 text-sm font-medium">
            Time
          </div>

          <Input
            type="time" 
            value={selectedTime}
            onChange={handleTimeChange}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default DateTimePicker;