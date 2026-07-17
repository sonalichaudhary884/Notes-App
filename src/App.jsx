import React from "react";

const App = () => {
  const submitHandler = (e) => {
    e.preventDefault();
    console.log("Form Submitted");
  };

  return (
    <div className="h-screen bg-black flex text-white justify-center items-center ">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex p-20 flex-col gap-5"
      >
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="px-5 py-2 border-5 rounded"
        />
        <textarea
          type="text"
          placeholder="Enter Notes Description"
          className="px-5 py-2 border-5 rounded h-20"
        />
        <button className="bg-white text-black px-5 py-2 rounded">
          Add Notes
        </button>

        <img
          className=" w-32 h-32"
          src="https://pngimg.com/uploads/sticky_note/sticky_note_PNG18964.png"
        />
      </form>
      <div>
        <div className="h-32 w-32 rounded-2xl bg-white"></div>
      </div>
    </div>
  );
};

export default App;
