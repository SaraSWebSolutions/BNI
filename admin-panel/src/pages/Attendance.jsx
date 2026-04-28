export default function Attendance() {
  const mark = async (userId, status) => {
    await API.post("/attendance", {
      team: team._id,
      meeting: meetingId,
      user: userId,
      status
    });
  };

  return (
    <div className="space-y-2">
      {team.members.map(m => (
        <div key={m.user._id} className="flex justify-between">
          <span>{m.user.name}</span>

          <div className="flex gap-1">
            <button onClick={() => mark(m.user._id, "PRESENT")}>✅</button>
            <button onClick={() => mark(m.user._id, "LATE")}>⏰</button>
            <button onClick={() => mark(m.user._id, "ABSENT")}>❌</button>
          </div>
        </div>
      ))}
    </div>
  );
}