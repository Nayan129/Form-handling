import React, { useEffect, useState } from "react";

const App = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [edit, setEdit] = useState(null);

  const [formData, setFormData] = useState(
    JSON.parse(localStorage.getItem("formData")) || [],
  );

  // handling form submition
  function handleSubmit(e) {
    e.preventDefault();

    if (edit !== null) {
      const copy = [...formData];
      copy[edit] = { name, age };
      setFormData(copy);
      setEdit(null);
    } else {
      const newArr = [...formData];
      newArr.push({ name, age });
      setFormData(newArr);
      console.log(newArr);
      setName("");
      setAge("");
    }
  }

  // handling user Deletion
  function handleDelete(idx) {
    const deleteData = [...formData];
    deleteData.splice(idx, 1);
    setFormData(deleteData);
  }

  function handleUpdate(idx) {
    const editFormData = [...formData];
    console.log("edit button click");
  }

  // this is for storing data into local storage
  useEffect(() => {
    localStorage.setItem("formData", JSON.stringify(formData));
  }, [formData]);

  return (
    <div className="bg-neutral-700 h-screen text-white">
      <form
        onSubmit={handleSubmit}
        className="flex justify-center flex-col items-center gap-2"
      >
        <input
          className="border p-2 items-center m-1 w-1/3 rounded text-white"
          type="text"
          placeholder="enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="border p-2 items-center m-1 w-1/3 rounded text-white"
          type="text"
          placeholder="enter name"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <button className="border p-2 items-center m-1 w-1/3 rounded text-white cursor-pointer bg-blue-400 font-bold active:scale-95">
          Submit
        </button>
      </form>

      <div className="flex gap-2 bg-neutral-600 flex-wrap">
        {formData.map((item, idx) => {
          return (
            <div
              key={idx}
              className="border p-2 rounded flex flex-col items-center"
            >
              <h1>{item.name}</h1>
              <h5>{item.age}</h5>

              <div className="flex gap-2">
                <button
                  onClick={() => handleDelete(idx)}
                  className="bg-red-600 mt-3 px-2 rounded-md cursor-pointer active:scale-95 "
                >
                  delete
                </button>

                <button
                  onClick={() => {
                    setName(item.name);
                    setAge(item.age);
                    setEdit(idx);
                  }}
                  className="bg-green-600 mt-3 px-2 rounded-md cursor-pointer active:scale-95 "
                >
                  update
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
