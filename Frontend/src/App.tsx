import { ShortnerForm } from "./components/ShortnerForm.tsx";
import "./App.css";
import { Link } from "lucide-react";

function App() {
  return (
    <main>
      <h1>Shortner <Link size={20} /></h1>
      <ShortnerForm />
    </main>
  );
}

export default App;
