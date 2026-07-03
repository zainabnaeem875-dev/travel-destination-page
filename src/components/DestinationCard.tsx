function DestinationCard({ destination }) {
    const {
        placeName,
        country,
        budget,
        duration,
        season,
    } = destination;

return (
    <div className="w-80 bg-white border-2 border-blue-300 rounded-2xl shadow-xl p-6 hover:scale-105 transition duration-300">
        <h2 className="text2xl font-bold mb-4">{placeName}</h2>
        <p>{country}</p>
        <p>Budget: {budget}</p>
        <p>Duration: {duration}</p>
        <p>Season: {season}</p>
        <span>
            {budget < 50000
                ? "Budget Friendly"
                : "Luxury Trip"}
        </span>
        
    </div>
);
}
export default DestinationCard;