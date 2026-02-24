import "./App.css";
import Layout from "./components/Layout";
import Home from "./components/sections/Home";
import Skills from "./components/sections/Skills";
import Portfolio from "./components/sections/Portfolio";
import Journey from "./components/sections/Journey";
import Contact from "./components/sections/Contect";
import Scroll from "./components/Scroll";
import AboutVideo from "./components/sections/AboutVideo";

export default function App() {
  return (
    <>
      <Layout>
        <Home />
        <Skills />
        <Portfolio />
        <Journey />
        <AboutVideo />
        <Contact />
      </Layout>
      <Scroll />
    </>
  );
}
