import React, { useState } from "react";
import "../App.css";
const AddTasks = () => {
  const [text, setText] = useState("");

  const handleSubmit = () => {};

  return (
    <div>
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="input "
        />
        <button type="submit">submit</button>
      </form>
    </div>
  );
};

export default AddTasks;
