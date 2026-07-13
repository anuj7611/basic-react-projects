import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=8`,
    );
    setUserData(response.data);

    console.log(response.data);
  };

  useEffect(() => {
    getData();
  }, [index]);

  let printData = <h3>Loading...</h3>;

  if (userData.length > 0) {
    printData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <a href={elem.url} target="_blank">
            <div className="w-65 h-60 rounded-xl overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src={elem.download_url}
                alt=""
              />
            </div>
            <h2 className="text-xl font-semibold">{elem.author}</h2>
          </a>
        </div>
      );
    });
  }

  return (
    <div className="p-5 flex flex-col justify-center items-center">
      <div className="text-2xl p-5 flex flex-wrap gap-5 items-center justify-center">
        {printData}
      </div>
      <div className="flex gap-5">
        <button
          onClick={() => {
            console.log("Prev");
            if (index > 1) {
              setIndex(index - 1);
              setUserData([]);
            }
          }}
          className="cursor-pointer bg-amber-800 text-white px-4 py-1 active:scale-95 rounded"
        >
          Prev
        </button>
        <h1>page {index}</h1>
        <button
          onClick={() => {
            console.log("Next");
            setUserData([]);
            setIndex(index + 1);
          }}
          className="cursor-pointer bg-amber-800 text-white px-4 py-1 active:scale-95 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
