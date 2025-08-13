import { BrowserRouter, Route, Routes } from "react-router-dom";
import Cart from "./Cart";
import Success from "./Success";
import Failed from "./Failed";



function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Cart />} />
          <Route path="/success" element={<Success/>} />
           <Route path="/failed" element={<Failed/>} />
        </Routes>
      </BrowserRouter>
    </>

  );
}

export default App;
