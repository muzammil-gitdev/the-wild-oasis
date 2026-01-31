"use client";
import { useState } from "react";

function Counter({ users }) {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>There are {users.length} users</p>
      <button
        className="px-4 py-1 bg-neutral-300 rounded-xl outline-stone-600 outline "
        onClick={() => setCount((c) => c + 1)}
      >
        {count}
      </button>
    </div>
  );
}

export default Counter;
