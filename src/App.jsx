import React, { useState } from "react";
import { X } from "lucide-react";

const App = () => {
  const submitHandler = (e) => {
    e.preventDefault();

    if (title === "") {
      return;
    }

    const copyTask = [...task];

    copyTask.push({ title, details });

    setTask(copyTask);
    console.log(task);

    setTitle("");
    setDetails("");
  };

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);

    setTask(copyTask);
  };

  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const [task, setTask] = useState([]);

  return (
    <div className="h-screen overflow-hidden  bg-black  text-white ">
      <div className="flex h-full lg:flex-row sm:flex-col">
        <div className="lg:h-full lg:w-1/2 sm:h-1/2">
          <form
            onSubmit={(e) => {
              submitHandler(e);
            }}
            className="flex p-10 flex-col gap-4 items-start "
          >
            <h1 className="text-4xl font-bold">Add Notes</h1>
            {/* FIRST INPUT FOR HEADING */}
            <input
              type="text"
              placeholder="Enter Notes Heading"
              className="px-5 w-full font-medium  py-2 border-2 outline-none rounded"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
              }}
            />
            {/*DETAILED INPUT*/}
            <textarea
              type="text"
              placeholder="Enter Notes Description"
              className="px-5 w-full font-medium h-32 flex items-start flex-row border-2  py-2 outline-none rounded "
              value={details}
              onChange={(e) => {
                setDetails(e.target.value);
              }}
            />
            <button className="bg-white  font-medium active:scale-95 w-full outline-none text-black px-5 py-2 rounded">
              Add Notes
            </button>
          </form>
        </div>

        <div className="lg:h-full sm:h-1/2 lg:w-1/2 p-10 lg:border-l-2 flex flex-col mb-5">
          <h1 className="text-4xl font-bold">Recent Notes</h1>
          <div className="flex flex-wrap gap-10 overflow-auto flex-1 hide-scrollbar">
            {task.map(function (elem, idx) {
              return (
                <div
                  key="idx"
                  className=" relative h-52 w-40 text-black px-4 py-8 rounded-2xl bg-cover bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')] "
                >
                  <div className=" relative flex  top-35 left-1">
                    <button
                      onClick={() => {
                        deleteNote(idx);
                      }}
                      className=" cursor-pointer active:scale-95  w-full bg-red-500 text-white rounded text-sm font-bold"
                    >
                      Remove
                    </button>
                  </div>
                  <h3 className="leading-tight text-lg font-bold ">
                    {elem.title}
                  </h3>
                  <p className="mt-4 leading-tight text-sm font-medium text-gray-500">
                    {elem.details}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
