import React, {useState} from "react";

interface Props {
    onSearch: (city: string) => void;
}

const Search: React.FC<Props> = ({onSearch}) => {
    const [city, setCity] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!city.trim()) return;
        onSearch(city);
        setCity("");
    };

    return (
        <form onSubmit={handleSubmit} style={{
            display: "flex",
            gap: 8
        }}> 
        <input 
        type="text"
        value={city}
        placeholder="Enter a city..."
        onChange={(e) => setCity(e.target.value)}
        style={{
            padding: "10px",
            flex: 1,
            borderRadius: 6,
            border: "1px solid #ccc"
        }}/>
        <button 
        type="submit"
        style={{
            padding: "10px 20px",
            borderRadius: 6,
            border: "none",
            background: "#2563eb",
            color: "white",
            cursor: "pointer",
        }}>Serach</button></form>
    );
};

export default Search;