import { useContext } from "react";
import { UserContext } from "../App";
const Page3 = () => {
  const count = useContext(UserContext);

  return <h1>Page3 - {count} </h1>;
};

export default Page3;
