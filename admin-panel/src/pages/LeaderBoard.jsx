export default function Leaderboard() {
    const [data, setData] = useState([]);
  
    useEffect(() => {
      API.get("/leaderboard").then(res => setData(res.data));
    }, []);
  
    return (
      <div className="p-4">
        {data.map((m, i) => (
          <div key={i} className="flex justify-between p-2 border-b">
            <span>#{i + 1}</span>
            <span>{m._id}</span>
            <span>₹{m.tyfcb}</span>
          </div>
        ))}
      </div>
    );
  }