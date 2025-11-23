import { useState, useEffect, createContext } from "react";
import Page1 from "./Pages/Page1";

export const UserContext = createContext();

function App({ name }) {
  // let count = 0;
  let [count, setCount] = useState(0);

  function add() {
    // count = count + 1;
    setCount((prev) => {
      return prev + 1;
    });

    console.log(count);
  }

  useEffect(() => {
    console.log("mounting");

    return () => {
      console.log("unmounting");
    };
  }, [count]);

  return (
    <UserContext.Provider value={count}>
      {/* <h1>{count}</h1> */}
      <button onClick={add}>Add</button>
      <Page1 />
    </UserContext.Provider>
  );
}

export default App;
