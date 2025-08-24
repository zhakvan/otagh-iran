import "./App.css";
import Header from "./components/Header";
import Stories from "./components/Stories";
import MainBanner from "./components/MainBanner";
import Categories from "./components/Categories";
import AllNews from "./components/AllNews";

function App() {
  return (
    <div dir="rtl" className="font-sans">
      <Header />
      <Stories />
      <MainBanner />
      <Categories />
      <AllNews />
    </div>
  );
}

export default App;
