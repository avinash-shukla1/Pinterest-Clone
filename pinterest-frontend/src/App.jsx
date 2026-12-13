import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  NavLink,
} from "react-router-dom";
import { Aperture, Plus, Bookmark } from "lucide-react";
import Board from "./components/Board";
import Editor from "./components/Editor";
function validSession() {
  try {
    const data = JSON.parse(sessionStorage.getItem("pinboard.user"));
    return data?.token && data?._id ? data : null;
  } catch {
    return null;
  }
}
function App() {
  const [user, setUser] = useState(validSession);
  function signIn(data) {
    setUser(data);
    try {
      sessionStorage.setItem("pinboard.user", JSON.stringify(data));
    } catch {
      /* in-memory session */
    }
  }
  return (
    <BrowserRouter>
      <header>
        <nav>
          <Link className="brand" to="/">
            <Aperture size={30} strokeWidth={2.6} />
            Pinboard
          </Link>
          <NavLink to="/saved">
            <Bookmark size={17} />
            Saved
          </NavLink>
          {user ? (
            <>
              <Link className="primary" to="/create">
                <Plus size={16} />
                Create
              </Link>
              <Link to="/" onClick={() => signIn(null)}>
                Sign out
              </Link>
            </>
          ) : (
            <>
              <Link to="/login">Sign in</Link>
              <Link className="primary" to="/register">
                Join
              </Link>
            </>
          )}
        </nav>
      </header>
      <Routes>
        {["/", "/home", "/saved"].map((path) => (
          <Route
            key={path}
            path={path}
            element={
              <Board
                key={path + (user?._id || "guest")}
                user={user}
                savedOnly={path === "/saved"}
              />
            }
          />
        ))}
        {["login", "register", "create"].map((mode) => (
          <Route
            key={mode}
            path={"/" + mode}
            element={
              mode === "create" && !user ? (
                <Navigate to="/login" replace />
              ) : (
                <Editor key={mode} mode={mode} user={user} signIn={signIn} />
              )
            }
          />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
