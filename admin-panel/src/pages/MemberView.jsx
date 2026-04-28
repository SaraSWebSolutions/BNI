export default function MemberTeamView({ team }) {
    return (
      <div className="p-4">
  
        <h2 className="font-bold text-xl">{team.name}</h2>
  
        <p>👑 Captain: {team.captain?.name}</p>
  
        <h3 className="mt-3 font-semibold">Members</h3>
  
        {team.members?.map(m => (
          <div key={m.user._id}>
            {m.user.name}
          </div>
        ))}
  
      </div>
    );
  }