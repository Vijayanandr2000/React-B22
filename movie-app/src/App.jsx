import React, { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Searchbar from "./components/Searchbar";
import MovieList from "./components/MovieList";
import Pagination from "./components/Pagination";

import MovieProvider from "./context/MovieContext";

function App() {
  const [name, setName] = useState("");
  const [datas, setDatas] = useState([]);
  const [editIdx, setEditIdx] = useState(null);
  return (
    // <MovieProvider>
    //   <Navbar />
    //   <Searchbar />
    //   <MovieList />
    //   <Pagination />
    // </MovieProvider>
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (editIdx) {
            datas[editIdx] = name;
            setDatas([...datas]);
            setEditIdx(null);
            setName("");
            return;
          }
          setDatas([...datas, name]);
        }}
      >
        <input
          type="text"
          onChange={(e) => {
            const value = e.target.value;
            setName(value);
          }}
          // value={editIdx ? datas[editIdx] : name}
        />
        <button type="submit">{editIdx ? "EDIT" : "ADD"}</button>
      </form>
      <br />
      <table border={1}>
        <tr>
          <th>Name</th>
          <th>Action</th>
        </tr>
        {datas.map((data, index) => {
          return (
            <tr key={index}>
              <td>{data}</td>
              <td>
                <button
                  onClick={() => {
                    setEditIdx(index);
                    setName(data);
                  }}
                >
                  Edit
                </button>
              </td>
            </tr>
          );
        })}
      </table>
    </>
  );
}

export default App;
