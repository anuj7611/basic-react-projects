import React, { useState } from "react";

const App = () => {
  const [tittle, setTittle] = useState("");
  const [detailedTittle, setDetailedTittle] = useState("");

  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    // console.log(tittle);
    // console.log(detailedTittle);

    const copyTask = [...task];

    copyTask.push({ tittle, detailedTittle });
    setTask(copyTask);

    setTittle("");
    setDetailedTittle("");
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Form Section */}
      <form
        onSubmit={submitHandler}
        className="
          w-full
          lg:w-1/2
          min-h-screen
          flex
          justify-center
          items-center
          bg-gray-300
          p-5
          md:p-10
        "
      >
        <div
          className="
            w-full
            max-w-md
            flex
            flex-col
            gap-4
            p-6
            md:p-8
            rounded-2xl
            bg-gray-100
            shadow-lg
          "
        >
          <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-800">
            Add Notes
          </h1>

          <input
            type="text"
            value={tittle}
            onChange={(e) => {
              setTittle(e.target.value);
            }}
            placeholder="Enter note heading"
            className="
              border
              px-4
              py-3
              rounded-md
              outline-none
              focus:ring-2
              focus:ring-blue-400
            "
          />

          <textarea
            value={detailedTittle}
            onChange={(e) => {
              setDetailedTittle(e.target.value);
            }}
            placeholder="Write your note here..."
            className="
              border
              px-4
              py-3
              h-36
              rounded-md
              resize-none
              outline-none
              focus:ring-2
              focus:ring-blue-400
            "
          />

          <button
            type="submit"
            className="
              bg-blue-500
              hover:bg-blue-600
              transition
              text-white
              py-3
              rounded-md
              font-semibold
              active:scale-95
            "
          >
            Add Note
          </button>
        </div>
      </form>

      {/* Notes Section */}
      <div
        className="
    w-full
    lg:w-1/2
    h-screen
    p-5
    md:p-10
    flex
    flex-col
    bg-gray-900
  "
      >
        <h1 className="text-white font-bold text-2xl md:text-3xl mb-5">
          Your Notes
        </h1>

        <div
          className="
      flex-1
      overflow-y-auto
      grid
      grid-cols-1
      sm:grid-cols-2
      md:grid-cols-3
      gap-6
    "
        >
          {task.map((elem, idx) => {
            return (
              <div key={idx} className="h-52 w-40 bg-white rounded p-4 flex flex-col gap-3">
                <h3 className="font-bold text-black leading-5 text-lg">{elem.tittle}</h3>
                <p className="text-gray-700 text-xs">{elem.detailedTittle}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
