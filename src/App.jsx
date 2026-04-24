import { RouterProvider } from "react-router";
import { routers } from "./routers";
import LoginContext from "./context";
import { useState } from "react";

function App() {
  const [isLogged, setIsLogged] = useState(
    localStorage.getItem("isLogged") === "true",
  );
console.log(isLogged);

  return (
    <>
      <LoginContext.Provider value={{ isLogged, setIsLogged }}>
        <RouterProvider router={routers} /> 
      </LoginContext.Provider>
    </>
  );
}

export default App;
