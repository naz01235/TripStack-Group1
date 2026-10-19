To use the NavBar make sure to install the react-router-dom library & lucide-react icon components.

```
npm install lucide-react
npm install react-router-dom
```

Secondly, import the custom layout and main navBar file:

### EXAMPLE

```
import NavBar from "./components/nav/navBar.jsx";
import NavLayout from "./components/nav/navLayout.jsx";
```

To add custom buttons in the NavBar, define an array variable with the name and URL path parameters of
the links:

### EXAMPLE

```

export default function NewPage() {
    const newTabs = [
        {name: "Profile", path: "/users/profile"},
        { name: "Settings", path: "/newpage/settings" },
        { name: "About", path: "/newpage/about" },
    ];

    return <NavBar links={newTabs} />;
}

```

To get these to change dynamically and act as sub tabs that change depending on the route, add the same array as a variable to the navBar.jsx, a check if you're on that page and a code block to hide or show those tabs.

```

// array variable
const newTabs = [
    { name: "Username", path: "/newpage/username" },
    { name: "Settings", path: "/newpage/settings" },
    { name: "About", path: "/newpage/about" },
  ];

// a check if your on that page, returns true if you are
 const isOnNewPage = location.pathname.startsWith("/newpage");

// add the active condition to the main tabs so this new tab is visible from home page
 <div className="nav-links">
        {dashboardTabs.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              isActive ||
              (link.path === "/trips" && isOnTrips) ||
              (link.path === "/boards" && isOnBoards) ||
              (link.path === "/newpage" && isOnNewPage)
                ? "nav-item active"
                : "nav-item"
            }
            end={link.path === "/"}
          >
            {link.name}
          </NavLink>
        ))}

    // add sub links that hide or show if you're on the active route
    {isOnNewPage && (
          <>
            <span className="nav-divider">|</span>
            {newTabs.map((subLink) => (
              <NavLink
                key={subLink.path}
                to={subLink.path}
                className={({ isActive }) =>
                  isActive ? "nav-item active" : "nav-item"
                }
                end={subLink.path === "/newpage"}
              >
                {subLink.name}
              </NavLink>
            ))}
          </>
        )}
      </div>
```

Play around and change the NavBar, its layout or it's css to your preference! I'm pretty sure there's a better way of doing
this so refactoring is welcome but as of now, I think this is okay to match our basic wireframe.

To change the main title or subtitle, target the ".nav-title":

### EXAMPLE

```
<div className="nav-title">
    <h1>My Flights</h1>
    <p>Bookings</p>
</div>

```

To add the button, drop this function inside your file:

### EXAMPLE

```
const handleButtonClick = () => {
    console.log("Button clicked!");
  };
```

And then call this function inside your main or body etc inside your file

### EXAMPLE

```

<Button onClick={handleButtonClick}>Click me!</Button>

```

Here is a full example of using the NavBar & button in a new file.

### EXAMPLE

```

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
          <Route index element={<Navigate to="username" replace />} />

          <Route path="username" element={<div>Username Page</div>} />
          <Route path="settings" element={<div>Settings Page</div>} />
          <Route path="about" element={<div>About Page</div>} />
        </Route>
      </Routes>

      <div>
        <Button onClick={handleButtonClick}>Click me!</Button>
      </div>
    </div>
  );
}

// The line here "Route index element={<Navigate to="username" replace />} />" is just making sure it never lands on a "blank page", it's not completely necessary

```

TDLR if you want to use these:
You import NavBar and NavLayout
You need an array and routes for new buttons inside the navbar

## TLDR if you want to use these:

- You import NavBar and NavLayout inside your page file, usually just the NavLayout is needed but import both to be sure

* You need an array config block and route components for new **NAV** buttons

- You need to declare a button function handler

- You need to call the function
