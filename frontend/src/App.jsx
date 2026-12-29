import { Route, Routes } from "react-router";
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { useAuthStore } from "./store/authStore";
import Navbar from "./components/Navbar";
import Homepage from "./pages/Homepage";
import Addbook from "./pages/Addbook";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import Footer from "./components/Footer";
import SearchPage from "./pages/SearchPage";
import RedirectAuthenticatedUsers from "./providers/RedirectAuthenticatedUsers";
import RedirectUnAuthenticatedUsers from "./providers/RedirectUnAuthenticatedUsers";
import BookPage from "./pages/BookPage";

function App() {
  const { fetchUser, fetchingUser } = useAuthStore();

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  if (fetchingUser) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <Toaster />
      <Navbar />
      <Routes>
        <Route path={"/"} element={<Homepage />} />
        <Route
          path="/add-book"
          element={
            <RedirectUnAuthenticatedUsers>
              <Addbook />
            </RedirectUnAuthenticatedUsers>
          }
        />
        <Route
          path="/login"
          element={
            <RedirectAuthenticatedUsers>
              <LoginPage />
            </RedirectAuthenticatedUsers>
          }
        />
        <Route
          path="/signup"
          element={
            <RedirectAuthenticatedUsers>
              <SignupPage />
            </RedirectAuthenticatedUsers>
          }
        />
        <Route path={"/search"} element={<SearchPage />} />
        <Route path={"/book/:id"} element={<BookPage />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
