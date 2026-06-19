import { useState } from "react";
import { Form, redirect, useActionData, useNavigation } from "react-router-dom";
import { createOrder } from "../../services/apiRestaurant";

// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str,
  );

const fakeCart = [
  {
    pizzaId: 12,
    name: "Mediterranean",
    quantity: 2,
    unitPrice: 16,
    totalPrice: 32,
  },
  {
    pizzaId: 6,
    name: "Vegetale",
    quantity: 1,
    unitPrice: 13,
    totalPrice: 13,
  },
  {
    pizzaId: 11,
    name: "Spinach and Mushroom",
    quantity: 1,
    unitPrice: 15,
    totalPrice: 15,
  },
];

function CreateOrder() {
  // const [withPriority, setWithPriority] = useState(false);
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const cart = fakeCart;
  /**we use this useActionData as a place to save data related with our action function, in this case
   * to store all the error validations, as we return the errors object in case that exist,
   * we retrieve those using this hook, in case that we dont send to the order page that means was an error, we
   * truly can get this object as return using this hook
   */
  const formErrors = useActionData();
  return (
    <div>
      <h2>Ready to order? Lets go!</h2>
      {/* IMPORTANT: form from react dom can handle ONLY post patch and delete */}
      {/* <Form method="POST" action="/order/new"></Form> */}
      {/* we can use the line above and it works, but form its enough smart to find teh closest route */}
      <Form method="POST" action="/order/new">
        <div>
          <label>First Name</label>
          <input type="text" name="customer" required />
        </div>

        <div>
          <label>Phone number</label>
          <div>
            <input type="tel" name="phone" required />
          </div>
          {formErrors?.phone && <p>{formErrors.phone}</p>}
        </div>

        <div>
          <label>Address</label>
          <div>
            <input type="text" name="address" required />
          </div>
        </div>

        <div>
          <input
            type="checkbox"
            name="priority"
            id="priority"
            // value={withPriority}
            // onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label htmlFor="priority">Want to yo give your order priority?</label>
        </div>

        <div>
          <button disabled={isSubmitting}>
            {isSubmitting ? "Placing Order..." : "Order now"}
          </button>
        </div>
        {/* here we send other data along the form, in this case an object that we need to convert to string */}
        <input type="hidden" name="cart" value={JSON.stringify(cart)} />
      </Form>
    </div>
  );
}
/**action is the convention name also has acces to the request obj   */
export async function action({ request }) {
  /**we call now the method formData() to grab all the field data inside the form
   * also notice that we need to add the list of pizzas (arraylist) thats outside the component
   * to add this info available in the action we need to use a trick using the formdata by giving a hidden field
   * that will contain as value this arrays and with that will be available the array alonmg the formdata
   */
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  //here we deconstruct all the data inside formdata and also adding the cart and convert to boolean the priority
  const order = {
    ...data,
    cart: JSON.parse(data.cart),
    priority: data.priority === "on",
  };

  const errors = {};
  if (!isValidPhone(order.phone))
    errors.phone = "please give us a correct phone number";

  if (Object.keys(errors).length > 0) return errors;
  //if eveything validated successfully
  const newOrder = await createOrder(order);
  /**the idea is now with the newOrder back as it is stored in the api server use this one and go to the
   * /order/newOrderId maybe you think to use the hook useNavigate, but remember we only can use hook inside a component
   * in this pure function we will need to use "redirect" from react router, that basically will create a new request
   */
  return redirect(`/order/${newOrder.id}`);
}
export default CreateOrder;
