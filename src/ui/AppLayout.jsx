import Header from './Header';
import CartOverview from '../features/cart/CartOverview';
import { Outlet, useNavigation } from 'react-router-dom';
import Loader from './Loader';

function AppLayout() {
  /**IMPORTANT: useNavigation grab a kind of isLoading internal from react router in order to use to show
   * loading spinner, values"idle", "loading", "submitting"
   */
  const navigation = useNavigation();
  const isLoading = navigation.state === 'loading';
  return (
    /*gris is like a table, we define each element like a height(altura) with custom value of 50 h-[500px]
    grid-rows its like defining how to spread the space between the elements already present, header=auto
    main= 1fr, cart overview auto, also h-screen will giove us the entire height of the view */
    <div className="grid h-screen grid-rows-[auto_1fr_auto]">
      {/* we will show loader when isloading is true, but anuways will show the rest mo matter if its true or not */}
      {isLoading && <Loader />}
      <Header />
      {/* overflow-scroll when the page is very small this allows to dont move footer out of the 
      view to enforce to scroll to see the footer, this keeps the footer by giving this main scrolleable*/}
      <main className="overflow-scroll">
        {/* REMEMBER:Outlet show the content of a nested route, our parent is the appLayout and the nested is the 
        destination where we want to go  */}
        <Outlet></Outlet>
      </main>
      <CartOverview></CartOverview>
    </div>
  );
}

export default AppLayout;
