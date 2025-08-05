import "./App.css";
import Info from "./modules/Info.jsx";
import About from "./modules/About.jsx";
import Interests from "./modules/Interests.jsx";
import Footer from "./modules/Footer.jsx";

function App() {
  return (
    <>
      <main>
        <Info />
        
        <div>
          <About />
          <Interests />
        </div>
        <Footer />
      </main>
    </>
  );
}

export default App;
