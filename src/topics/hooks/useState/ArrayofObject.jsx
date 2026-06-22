import React, { useState } from "react";

function ArrayofObject() {
  const [users] = useState([
    { id: 1, name: "Ali", age: 20 },
    { id: 2, name: "Ahmed", age: 25 },
    { id: 3, name: "Usman", age: 22 },
  ]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-6 rounded-xl shadow-lg w-96">
        <h1 className="text-2xl font-bold mb-4">Array of Objects</h1>

        {users.map((user) => (
          <div key={user.id} className="border p-3 rounded-lg mb-3">
            <h2 className="font-bold">{user.name}</h2>
            <p>Age: {user.age}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ArrayofObject;
