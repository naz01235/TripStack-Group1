<<<<<<< HEAD
To use the NavBar inside your file you can do the following:

```
npm install lucide-react
```

Secondly, import the custom layout and main navBar file:
=======
# Hello! Instructions on how to use NavBar, routes & button

Firstly, make sure to install React-router-dom

```
npm install react-router-dom

```

To use the NavBar inside your file you can do the following, import the custom layout and main config file:
>>>>>>> 1b9024e311d84071ee0ee5b5cab07b718a561b9c

### EXAMPLE

```
import NavBar from "./components/nav/navBar.jsx";
import NavLayout from "./components/nav/navLayout.jsx";
```

To add custom buttons in the NavBar, define an array variable with the name and URL path parameters of
the links:

### EXAMPLE

```

export default function Users() {
    const userTabs = [
        {name: "Profile", path: "/users/profile"}
    ];

    return <NavBar links={userTabs} />;
}

```

To change the main title or subtitle, target the ".nav-title":

### EXAMPLE

```
<div className="nav-title">
    <h1>My Flights</h1>
    <p>Bookings</p>
</div>

```

Play around and change the NavBar, its layout or it's css to your preference! I'm pretty sure there's a better way of doing
this so refactoring is welcome but as of now, I think this is okay to match our basic wireframe.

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

// The line here "Route index element={<Navigate to="username" replace />} />" is just making sure it never lands on a "blank page"

```

<<<<<<< HEAD
TDLR if you want to use these:
You import NavBar and NavLayout
You need an array and routes for new buttons inside the navbar
=======
## TLDR if you want to use these:
>>>>>>> 1b9024e311d84071ee0ee5b5cab07b718a561b9c

- You import NavBar and NavLayout

- You need an array and routes for new **NAV** buttons

- You need to declare a button function handler

- You need to call the function
