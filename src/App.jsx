import "./App.css";
import Dashboard from "./pages/dashboard/dashboard.jsx";
import NavBar from "./components/nav/navbar.jsx";
// had button & dashboard here but removed for now to test just the navBar
// and button was affecting the nav displaying, will fix later

// navbar with these specific tabs are here atm for presentation purposes
// but they will be on the actual dashboard page
function App() {
  const handleSearch = (query) => console.log("Searching for:", query);
  const handleNewTrip = () => console.log("Create New Trip clicked!");
  const handleTabSwitch = (tab) => console.log("Switched to tab:", tab);

  return (
    <main>
      <div>
        <NavBar
          onSearch={handleSearch}
          onNewTrip={handleNewTrip}
          onTabSwitch={handleTabSwitch}
        />
      </div>
    </main>
  );
}

export default App;
