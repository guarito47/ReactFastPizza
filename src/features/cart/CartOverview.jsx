import { Link } from 'react-router-dom';

function CartOverview() {
  return (
    /*to sm: works, it need to exist the property to replace in this case was a property p-4 that set px and py
    but as we set sm:px that doesnt work because theres no px to overrride, thats why we destructure as px and py
    md: stands for tablet size, once reach this size we set the text to base = default size
    flex: place the items in a line, items-center place the items center horizontal, justify-between: dive the remaining space
    between the elements*/
    <div className="flex items-center justify-between bg-stone-800 px-4 py-4 text-sm text-stone-200 sm:px-6 md:text-base">
      <p className="space-x-4 font-semibold text-stone-300 sm:space-x-6">
        <span>23 pizzas</span>
        <span>$23.45</span>
      </p>
      <Link to="/cart">Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;
