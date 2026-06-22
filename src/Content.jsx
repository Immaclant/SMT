import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Bounce } from "react-toastify";

function Content() {
  const [ingredient, setIngredient] = useState([
    "Titus",
    "cray-fish",
    "panla",
    "palm-oil",
  ]);
  const [message, setMessage] = useState("");

  function AddIngredient(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const data = formData.get("ingredient")?.toString().trim();
    if (data) {
      setIngredient((prev) => [...prev, data]);
      form.reset();
      toast.success("ingredient Added");
    } else {
      toast.error("invalid Ingredient");
    }
    console.log(data);
  }

  const MappedIngredient = ingredient.map((i) => <li key={i}>{i} </li>);

  function removeToast() {
    return;
  }

  return (
    <main>
      <section>
        <ToastContainer
          position="bottom-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          transition={Bounce}
        />
        <div className="container mx-auto">
          <form
            onSubmit={AddIngredient}
            className="mt-4 flex justify-center space-x-4"
          >
            <div>
              <input
                type="text"
                id="ingredient"
                name="ingredient"
                placeholder="Enter ingredient"
                className="bg-gray-100 px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-200 text-sm
                "
              />
            </div>
            <div>
              <button className="bg-black hover:bg-gray-800 py-2 px-8 rounded-lg text-white font-semibold transition-colors duration-200 text-sm">
                + Add Ingredient
              </button>
            </div>
          </form>
          {ingredient.length > 2 && (
            <div>
              <div className="bg-gray-900 text-gray-100 text-center p-3 text-lg rounded-lg font-extrabold mt-4 lg:w-2/3 mx-auto">
                INGREDIENT AT HAND
              </div>
              <div className="p-4">
                <ul className="list-disc">{MappedIngredient}</ul>
              </div>
            </div>
          )}
          <div></div>
        </div>
      </section>
    </main>
  );
}

export default Content;
