import { useCallback, useState } from "react";
import "./App.css";
import Child from "./components/child";
import ChildMemo from "./components/childMemo";

function App() {
  const [count, setCount] = useState(0);
  const [countOther, setCountOther] = useState(0);
  const [showMemo, setShowMemo] = useState(false);

  console.log("Parent", "render");

  const onClick = useCallback(() => {
    setCountOther((v) => v + 1);
  }, []);
  return (
    <section className="flex flex-col items-center justify-center h-screen">
      <div className="w-2xl bg-gray-50 p-5 rounded-2xl flex flex-col items-center gap-2">
        <h1 className="text-3xl font-bold mb-3">
          <span className="text-red-700">React</span> RENDER
        </h1>
        <h1 className="text-amber-600 font-bold">Component Parent</h1>
        <h1
          className="bg-amber-500 w-20 h-20 rounded-full 
        flex items-center justify-center font-bold text-2xl text-amber-700"
          style={{
            border: `${count}px solid #fcd34d`,
          }}
        >
          {count}
        </h1>
        <section className="flex flex-col items-center bg-red-200 p-10 rounded-2xl shadow my-5 gap-2">
          <h1 className="text-red-400 font-bold">
            Component Child {showMemo ? "with Memo" : "without memo"}
          </h1>
          <h1
            className="bg-red-500 w-20 h-20 rounded-full 
        flex items-center justify-center font-bold text-2xl text-red-700"
            style={{
              border: `${countOther}px solid #f87171`,
            }}
          >
            {countOther}
          </h1>

          {showMemo ? (
            <ChildMemo onClick={onClick} />
          ) : (
            <Child onClick={onClick} />
          )}
        </section>

        <button
          type="button"
          className="px-5 py-2 bg-amber-500 rounded-2xl text-white font-bold cursor-pointer hover:bg-amber-700"
          onClick={() => setCount((count) => count + 1)}
        >
          Count from parent
        </button>
        <div className="flex items-center gap-2 mt-5">
          <input
            type="checkbox"
            checked={showMemo}
            onChange={(e) => setShowMemo(e.target.checked)}
            className="w-5 h-5"
          />
          <label className="font-bold">
            Activer le composant Child avec Memo
          </label>
        </div>
      </div>
    </section>
  );
}

export default App;
