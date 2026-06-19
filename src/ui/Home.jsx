import CreateUser from '../features/user/CreateUser';
function Home() {
  return (
    // all properties is applied to mobile FinalizationRegistry, then if it grows then replace from ms: properties
    <div className="my-10 text-center sm:my-16">
      {/* mb stand for margin bottom, mt fro margin top
      my stand for bottom and top, "y" means y axis , padding-x to reserve a space before text touch the limit of screen*/}
      <h1 className="mb-8 px-4 text-xl font-semibold md:text-3xl">
        The best pizza.
        <br />
        <span className="text-yellow-500">
          Straight out of the oven, straight to you.
        </span>
      </h1>
      <CreateUser />
    </div>
  );
}

export default Home;
