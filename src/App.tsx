import destination from "./data/destination.js";
import DestinationCard from "./components/DestinationCard.tsx";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-wrap justify-center gap-8 p-10">
      {destination.map((item) => (
        <DestinationCard
          key={item.id}
          destination={item} />
      ))}


    </div>
  );
}

export default App