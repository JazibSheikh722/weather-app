import React, { useState } from "react";

const App = () => {
  const [city, setcity] = useState("");
  const [wdetails, setwdetails] = useState();
  const [isloading, setisloading] = useState(false);
  const getdata = (event) => {
    setisloading(true);
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=0ae566538e1e8d7cc6c298bcbea67e18&units=metric`
    )
      .then((res) => res.json())
      .then((finalres) => {
        if (finalres.cod == 404) {
          setwdetails(undefined);
        } else {
          setwdetails(finalres);
        }
        setisloading(false);
      });
    event.preventDefault();
    setcity("");
  };
  return (
    <div className="w-[100%] h-[100vh] bg-[#4aacb1]">
      <div className="max-w-[1320px] mx-auto">
        <h1 className="text-[40px] font-bold py-[50] text-white">
          simple weather app
        </h1>
        <form onSubmit={getdata} action="">
          <input
            type="text"
            value={city}
            onChange={(e) => {
              setcity(e.target.value);
            }}
            className="w-[300px] h-[40px] pi-3 bg-white"
            placeholder="city name"
          />
          <button className="bg-blue-600 h-[40px] px-4">submit</button>
        </form>

        <div className="w-[400px] mx-auto bg-white shadow-lg mt-[40px] p-[25px] relative">
          <img
            src="https://i.gifer.com/ZKZg.gif"
            width={100}
            className={`absolute left-[40%] ${isloading ? "" : "hidden"}`}
            alt=""
          />
          {wdetails !== undefined ? (
            <>
              <h3 className="font-bold text-[30px]">
                {wdetails.name}{" "}
                <span className="bg-[yellow]">{wdetails.sys.country}</span>
              </h3>
              <h2 className="fint-bold text-[40px]">{wdetails.main.temp}</h2>
              <img
                src={`https://openweathermap.org/img/wn/${wdetails.weather[0].icon}.png`}
                alt=""
              />
              <p>{wdetails.weather[0].description}</p>
            </>
          ) : (
            "No data"
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
