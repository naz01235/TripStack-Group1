import "./App.css";
import "./pages/dashboard/dashboard.jsx";
import "./components/nav/navbar.jsx";

function App() {
  return (
    <main>
      <div>
        <navBar />
        <Dashboard />
      </div>
    </main>
  );
}

export default App;
