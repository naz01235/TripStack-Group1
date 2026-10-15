import { Routes, Route, Navigate } from "react-router-dom";
import Button from "../components/button/button.jsx";
import NavLayout from "../components/nav/navLayout.jsx";

export default function NewPage() {
  const newTabs = [
    { name: "Username", path: "/newpage/username" },
    { name: "Settings", path: "/newpage/settings" },
    { name: "About", path: "/newpage/about" },
  ];

  const handleButtonClick = () => {
    console.log("Button clicked!");
  };

  return (
    <div>
      <Routes>
        <Route element={<NavLayout links={newTabs} />}>
          <Route index element={<Navigate to="" replace />} />

          <Route path="/username" element={<div>Username Page</div>} />
          <Route path="/settings" element={<div>Settings Page</div>} />
          <Route path="/about" element={<div>About Page</div>} />
        </Route>
      </Routes>

      <div>
        <Button onClick={handleButtonClick}>Click me!</Button>
      </div>
    </div>
  );
}
