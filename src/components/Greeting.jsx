// PROPS only: shows a message based on the "name" prop.
function Greeting({ name }) {
  return <h3 className="greeting">Hello, {name || "stranger"}! 👋</h3>;
}

export default Greeting;
