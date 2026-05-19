import { useState } from "react";
import "./InputBox.css";
function InputBox({ search, setSearch }) {
  return (
    <div className="inputContainer">
      <input
        type="text"
        placeholder="Search movies...."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
        }}
      />
    </div>
  );
}
export default InputBox;
