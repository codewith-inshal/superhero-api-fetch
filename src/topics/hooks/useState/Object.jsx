import React, { useState } from "react";

function Object() {
  const [user, setUser] = useState({
    name: "Ali",
    age: 20,
  });

  const updateUser = () => {
    if (user.name === "Ali") {
      setUser({
        name: "Ahmed",
        age: 25,
      });
    } else {
      setUser({
        name: "Ali",
        age: 20,
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-6 rounded-xl shadow-lg w-96">
        <h1 className="text-2xl font-bold mb-4">Object State</h1>

        <p className="mb-2">
          <span className="font-semibold">Name:</span> {user.name}
        </p>

        <p className="mb-4">
          <span className="font-semibold">Age:</span> {user.age}
        </p>

        <button
          onClick={updateUser}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Update User
        </button>
      </div>
    </div>
  );
}

export default Object;
