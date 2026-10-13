import useState from "react";
import navBar from "./navBar.css";

export default navBar({ onSearch, onNewTrip, onTabSwitch });
{
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All Trips");

  const tabs = ["All Trips", "Upcoming", "Past"];

  const searchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (onSearch) onSearch(value);
  };

  // need a function to handle a tab changing

  return (
    <navBar className="navbar">
      <div className="navbar-inner">
        <div className="nav-left">
          <div className="nav-title">
            <h1 className="nav-main-title">My Trips</h1>
            <p className="nav-subtile">Your world organised</p>
          </div>
        </div>
      </div>
    </navBar>
  );
}
