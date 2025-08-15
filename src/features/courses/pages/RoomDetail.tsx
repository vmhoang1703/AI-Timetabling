import ScheduleTable from "@/components/organisms/ScheduleTable";
import { useParams } from "react-router-dom";

type RoomDetailParams = {
  roomId: string; // it's a string in the URL even if it's a number
};

function RoomDetail() {
  const { roomId } = useParams<RoomDetailParams>();
  return (
    <div>
      <h1>Room {roomId}</h1>
      <ScheduleTable />
    </div>
  );
}

export default RoomDetail;
