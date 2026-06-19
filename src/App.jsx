import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./ui/Home";
/**Menu is the default export and {loader } is a function exported but as we will handle many loaders, to dont have
 * conflicts we rename it using "as" keyword update 19 jun 26
 */
import Menu, { loader as menuLoader } from "./features/menu/Menu";
import Cart from "./features/cart/Cart";
import Order, { loader as orderLoader } from "./features/order/Order";
import CreateOrder, {
  action as createOrderAction,
} from "./features/order/CreateOrder";
import AppLayout from "./ui/AppLayout";
import Error from "./ui/Error";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <Error />, //this error will not inherit the appLayout  to do it we need to apply this property
    //to each children route
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/menu",
        element: <Menu />,
        //here we connect the convention loader function to our route (like a constructor)
        loader: menuLoader,
        errorElement: <Error />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/order/new",
        element: <CreateOrder />,
        action: createOrderAction,
      },
      {
        path: "/order/:orderId",
        element: <Order />,
        loader: orderLoader,
        errorElement: <Error />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
  //return <div>hello2</div>;
}

export default App;
