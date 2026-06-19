import { useLoaderData } from "react-router-dom";
import { getMenu } from "../../services/apiRestaurant";
import MenuItem from "./MenuItem";

function Menu() {
  /**to use the data fetched from our loader function (already setup in the route as the loader fx, we need to use
   * the hook useLoaderData*/
  const menu = useLoaderData();
  return (
    <ul>
      {menu.map((pizza) => (
        <MenuItem pizza={pizza} key={pizza.id} />
      ))}
    </ul>
  );
}
/**loader is tye convention for modern way to be name the function that fetchs data for each component */
export async function loader() {
  const menu = await getMenu();
  return menu;
}

export default Menu;
