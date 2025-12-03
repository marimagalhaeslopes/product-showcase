import { DetailsPokemon } from './pages/DetailsPokemon';
import Home from './pages/Home'
import "./styles.css"
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    
  },
  {
    path: "/details",
    element: <DetailsPokemon />,
  }
]);

function App() {

  return (
    <RouterProvider router={router} />
  )
}

export default App
