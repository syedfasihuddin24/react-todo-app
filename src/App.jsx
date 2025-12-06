import React from "react";
import Header from "./components/Header.jsx";
import TaskInput from "./components/TaskInput.jsx";
import TaskList from "./components/TaskList.jsx";
import FilterButtons from "./components/FilterButtons.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="page">
      <main className="layout">
        {/* LEFT CARD */}
        <aside className="leftCard">
          <Header />
          {/* Removed left card name */}
          <div style={{ marginTop: 18 }}>
            <Footer compact />
          </div>
        </aside>

        {/* RIGHT PANEL */}
        <section className="rightPanel">
          <div className="panelCard">
            <TaskInput />
            <FilterButtons />
            <TaskList />
            <div style={{ marginTop: 12 }}>
              <Footer />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;