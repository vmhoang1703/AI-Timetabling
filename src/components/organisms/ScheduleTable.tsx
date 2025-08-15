import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { cn } from "@/utils/utils";

const schedule = [
  {
    day: "Mon",
    slots: [
      "0100",
      "0100",
      "",
      "",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "",
      "",
      "",
      "0101",
    ],
  },
  {
    day: "Tue",
    slots: [
      "0100",
      "0100",
      "0101",
      "0101",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
    ],
  },
  {
    day: "Wed",
    slots: [
      "0100",
      "0100",
      "",
      "",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "",
      "",
      "0101",
      "0101",
      "0101",
      "0101",
      "",
      "",
      "",
      "0101",
    ],
  },
  {
    day: "Thu",
    slots: [
      "0100",
      "0100",
      "0101",
      "0101",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
    ],
  },
  {
    day: "Fri",
    slots: [
      "0100",
      "0100",
      "",
      "",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "0100",
      "",
      "",
      "",
      "",
      "",
      "0101",
    ],
  },
];

type TimeSlot = [string, string];

const parseTime = (str: string): Date => {
  const period = str.slice(-1).toLowerCase(); // 'a' or 'p'
  const [hourStr, minuteStr] = str.slice(0, -1).split(":");
  let hours = parseInt(hourStr, 10);
  const minutes = parseInt(minuteStr || "0", 10);

  if (period === "p" && hours < 12) hours += 12;
  if (period === "a" && hours === 12) hours = 0;

  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
};

const formatTime = (date: Date): string => {
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const period = hours >= 12 ? "p" : "a";

  hours = hours % 12; // strict 0-11 hours

  return `${hours}:${minutes.toString().padStart(2, "0")}${period}`;
};

const generateTimeSlots = (start: string, end: string, intervalMinutes: number): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const startDate = parseTime(start);
  const endDate = parseTime(end);

  if (endDate <= startDate) {
    endDate.setDate(endDate.getDate() + 1);
  }

  while (startDate < endDate) {
    const from = formatTime(new Date(startDate));
    startDate.setMinutes(startDate.getMinutes() + intervalMinutes);
    const to = formatTime(new Date(startDate));

    if (startDate <= endDate) {
      slots.push([from, to]);
    }
  }
  return slots;
};

const times: TimeSlot[] = generateTimeSlots("0:00a", "0:00a", 30);

const ScheduleTable = () => {
  return (
    <div className="overflow-x-auto">
      <Table className="w-full h-80 border border-zinc-200 rounded-md">
        {/* // <div className="overflow-x-auto">
        //     <Table className="w-full h-80 table-fixed border border-zinc-200 rounded-md"> */}
        {/* <Table className="table-fixed border-collapsed"> */}
        <TableHeader>
          <TableRow>
            <TableHead className="px-4 py-0 bg-slate-100 font-medium text-sm text-zinc-500 tracking-normal text-center border border-b-0 border-zinc-200">
              From <br /> To
            </TableHead>
            {times.map(([from, to]) => (
              <TableHead
                key={`${from}-${to}`}
                className="px-1 py-0 bg-slate-100 font-medium text-sm text-zinc-500 tracking-normal text-center border border-b-0 border-zinc-200">
                {from} <br /> {to}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {schedule.map((row) => (
            <TableRow key={row.day}>
              <TableCell className="px-4 py-0 bg-white font-medium text-sm text-zinc-950 tracking-normal border border-t-0 border-zinc-200">
                {row.day}
              </TableCell>
              {row.slots.map((slot, index) => (
                <TableCell
                  key={`${row.day}-${index}`}
                  className={cn(
                    "border border-zinc-200",
                    slot === "0100" && "bg-purple-500",
                    slot === "0101" && "bg-sky-500",
                  )}></TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex flex-wrap gap-4 mt-4 text-xs">
        <div className="flex items-center gap-1">
          <div className="w-4 h-4 bg-purple-500" />
          <span>0100 - Central Office (EXT: Large Lecture Room)</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-4 h-4 bg-sky-500" />
          <span>0101 - Student Instructional Planning</span>
        </div>
      </div>
    </div>
  );
};

export default ScheduleTable;
