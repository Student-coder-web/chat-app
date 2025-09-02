import { useEffect, useRef, useState } from "react";



function App(){
  const [Message,setMessage] = useState(["hi there","hello"]);
  const [input, setInput] = useState("");
  const wsref = useRef();
  useEffect(()=>{
    const ws = new WebSocket("ws://localhost:8080");
    ws.onmessage= (event)=>{
      setMessage(m=>[...m ,event.data])
    }
    wsref.current = ws;

    ws.onopen = () =>{
       ws.send(JSON.stringify({
            type:"join",
            payload:{
              room:"red"
            }

          }))
    }
      return () => {
      ws.close();
    };
  },[])
   const sendMessage = () => {
    if (!input.trim()) return;

    wsref.current.send(
      JSON.stringify({
        type: "chat",
        payload: {
          message: input,
        },
      })
    );
    setInput("");
  }
  return( 
    <>
    <div className="h-screen bg-black text-red-50 ">
      <br></br>
      <div className="h-[95vh]">
     {Message.map(Message =><div className="m-10">
      <span className="bg-white text-black rounded p-4 ">{Message}</span>
      </div>)}
      </div>
      <div className="w-full  bg-white flex p-4">
        <input value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 text-black p-2 rounded border"
          placeholder="Type a message..."
        />
        <button onClick={sendMessage}className="bg-purple-600 text-white p-4">
          Send Message
        </button>
      </div>
      </div>
      
      </>
  )
}

export default App;