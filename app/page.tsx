import Image from "next/image";
import Redux from "./Components/Redux";
import ThemeRedux from "./Components/ThemeRedux";
import LoginForm from "./Components/LoginForm";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
      <div>
        <Redux />
        
        <hr/>
        <ThemeRedux />
<hr/>
<LoginForm />
      </div>
    </div>
  );
}
