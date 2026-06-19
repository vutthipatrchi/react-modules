import "./App.css";
import {Header} from "./component/Homepage";
import { MainContent } from "./component/Homepage";
import { ProductSection } from "./component/Homepage";
import { Footer } from "./component/Homepage";
import { FAQ } from "./component/Homepage";


function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <ProductSection />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
