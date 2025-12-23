import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import {Toaster} from "react-hot-toast";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/context/ThemeProvider";
import Home from "@/pages/Home";
import Courses from "@/pages/Courses";
import SpecializedTaining from "@/pages/SpecializedTraining";
import About from "@/pages/About";
import { Admission } from "@/pages/Admission";
import { Contact } from "@/pages/Contact";
import Footer from "@/components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Toaster position="top-center" toastOptions={{ duration: 4000 }} />
        <ScrollToTop />
       <div className=" flex flex-col min-h-screen">
         <Navbar />
        <main className=" flex-1">
          <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/specializedtaining" element={<SpecializedTaining />} />
          <Route path="/about" element={<About />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        </main>
        <Footer />
       </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
