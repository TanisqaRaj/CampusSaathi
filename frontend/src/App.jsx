import {createBrowserRouter, RouterProvider} from "react-router-dom";
import Landing from "./components/Landing";
function App() {
const router = createBrowserRouter([
{
      path: "/",
      element: (
        <div>
          <Landing />
        </div>
      ),
    },

]);

  return <RouterProvider router={router} />;
}

export default App
