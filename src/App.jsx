
import './App.css'
import Header from "./components/Header.jsx";
import Main from "./components/Main.jsx";
import Main1 from "./components/Main1.jsx";
import Main2 from "./components/Main2.jsx";
import Main3 from "./components/Main3.jsx";
import Main4 from "./components/Main4.jsx";
import Main5 from "./components/Main5.jsx";
import Main6 from "./components/Main6.jsx";
import Main7 from "./components/Main7.jsx";
import Main8 from "./components/Main8.jsx";
import Main9 from "./components/Main9.jsx";
import Main10 from "./components/Main10.jsx";
import Main11 from "./components/Main11.jsx";

function App() {


  return (
    <>
      <div>
          <div className="bg-blue-900 h-[490px] sm:h-[380px] md:min-h-[380px] lg:min-h-[380px] xl:min-h-[380px]">
              <div className={"max-w-[1300px] mx-auto px-2 sm:px-2 lg:px-2"}>
                  <Header/>
              </div>
          </div>
          <div className={"max-w-[1300px] mx-auto px-4 sm:px-2 lg:px-2"}>
              <Main/>
              <Main1/>
              <Main2/>
              <Main3/>
              <Main4/>
              <Main5/>
              <Main6/>
              <Main7/>
              <Main8/>
              <Main9/>
              <Main10/>
          </div>
        <div className={"bg-gray-100"}>
            <div className={"max-w-[1300px] mx-auto px-4 sm:px-2 lg:px-2 "}>
                <Main11/>
            </div>
        </div>
      </div>
    </>
  )
}

export default App
