import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [numAll, setNumAll] = useState(false);
  const [characterAll, setCharacterAll] = useState(false);
  const [passwd, setPasswd] = useState("");

  //useRef hook
  const passwdRef = useRef(null)

  const passwdGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numAll) str += "0123456789";
    if (characterAll) str += "!@#$%^&*_+-={}[]~`";

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }
    setPasswd(pass);
  }, [length, numAll, characterAll]);

  const copyPasswordToClipboard = useCallback(() => {
    passwdRef.current?.select()
    // passwdRef.current?.setSelectionRange(0,3)
    window.navigator.clipboard.writeText(passwd)
  }, [passwd])

  useEffect(() => {
    passwdGenerator();
  }, [length, numAll, characterAll, passwdGenerator]);

  return (
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-gray-500 bg-gray-700">
      <h1 className="text-white text-center my-3">Password Generator</h1>

      <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input
          type="text"
          value={passwd}
          className="outline-none w-full py-1 px-3 bg-white"
          placeholder="Password"
          readOnly
          ref={passwdRef}
        />
        <button
          onClick={copyPasswordToClipboard}
          className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 cursor-pointer"
        >
          Copy
        </button>
      </div>

      <div className="flex flex-col gap-y-2 text-sm">
        <div className="flex items-center gap-x-2">
          <input
            type="range"
            min={8}
            max={100}
            value={length}
            className="cursor-pointer"
            onChange={(e) => setLength(Number(e.target.value))}
          />
          <label className="text-white">Length: {length}</label>
        </div>

        <div className="flex items-center gap-x-2">
          <input
            type="checkbox"
            checked={numAll}
            onChange={() => setNumAll((prev) => !prev)}
          />
          <label className="text-white">Numbers</label>
        </div>

        <div className="flex items-center gap-x-2">
          <input
            type="checkbox"
            checked={characterAll}
            onChange={() => setCharacterAll((prev) => !prev)}
          />
          <label className="text-white">Characters</label>
        </div>
      </div>
    </div>
  );
}

export default App;
