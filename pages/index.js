import {useState} from "react";

export default function Home() {
  const [quote, setQuote] = useState("Click a language to get a quote!");

  async function fetchQuote(lang) {
    const res = await fetch(`/api/quotes?lang=${lang}`);
    const data = await res.json();
    setQuote(data.text);
  }

  return (
    <div className="container" style = {{ width:"100vw", height:"100vh", display:"flex", flexDirection:"column", gap: "5px", alignItems:"center", justifyContent:"center"}}>
      <h1>🌍 Multilingual Quote Generator</h1>
      <h3>Quote:</h3>
      <p style={{fontSize: "20px"}}>{quote}</p>

      <style jsx>
        {`

        .container {
          text-align: center;
          background: linear-gradient(135deg, #ff9a00, #ffdd00, #ff0000);
          color: black;
          font-family: Arial, sans-serif;
        }
        .quote-btn {
          cursor: pointer;
          padding: 10px 20px;
          margin: 8px;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          background: linear-gradient(90deg, #4facfe, #00f2fe);
          color: black;
          transition: all 0.3s ease-in-out;
        }

        .quote-btn:hover {
          transform: scale(1.1); /* Magnify */
          background: linear-gradient(90deg, #43e97b, #38f9d7); /* Gradient change */
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }
      `}
      </style>

      <div style={{ marginTop: "20px", display:"flex", flexDirection:"row", gap: "5px", alignItems:"center", justifyContent:"center"}}>
        <button className="quote-btn" style={{width:"100px", height:"40px", borderRadius:"20px", cursor:"pointer"}} onClick={() => fetchQuote("en")}>English</button>
        <button className="quote-btn" style={{width:"100px", height:"40px", borderRadius:"20px", cursor:"pointer"}} onClick={() => fetchQuote("hi")}>Hindi</button>
        <button className="quote-btn" style={{width:"100px", height:"40px", borderRadius:"20px", cursor:"pointer"}} onClick={() => fetchQuote("fr")}>French</button>
        <button className="quote-btn" style={{width:"100px", height:"40px", borderRadius:"20px", cursor:"pointer"}} onClick={() => fetchQuote("es")}>Spanish</button>
      </div>
    </div>
  )
}