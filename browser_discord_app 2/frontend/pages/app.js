import { useEffect, useState } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:4000");

export default function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("receive-message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });
  }, []);

  const sendMessage = () => {
    if (!message) return;
    socket.emit("send-message", message);
    setMessage("");
  };

  return (
    <div style={{
      display:"flex",
      height:"100vh",
      background:"#313338",
      color:"white"
    }}>

      <div style={{
        width:"80px",
        background:"#1e1f22",
        padding:"10px"
      }}>
        <div style={{
          width:"50px",
          height:"50px",
          borderRadius:"16px",
          background:"#5865F2",
          display:"flex",
          alignItems:"center",
          justifyContent:"center",
          marginBottom:"10px"
        }}>
          N
        </div>
      </div>

      <div style={{
        width:"240px",
        background:"#2b2d31",
        padding:"20px"
      }}>
        <h3>Channels</h3>
        <div># general</div>
        <div># gaming</div>
        <div># media</div>

        <button style={{
          marginTop:"20px",
          width:"100%",
          padding:"10px",
          borderRadius:"10px",
          border:"none",
          cursor:"pointer"
        }}>
          Start Call
        </button>
      </div>

      <div style={{
        flex:1,
        display:"flex",
        flexDirection:"column"
      }}>
        <div style={{
          padding:"20px",
          borderBottom:"1px solid #444"
        }}>
          # general
        </div>

        <div style={{
          flex:1,
          overflow:"auto",
          padding:"20px"
        }}>
          {messages.map((msg, i) => (
            <div key={i} style={{
              marginBottom:"12px",
              background:"#383a40",
              padding:"10px",
              borderRadius:"10px"
            }}>
              {msg}
            </div>
          ))}
        </div>

        <div style={{
          display:"flex",
          padding:"20px",
          gap:"10px"
        }}>
          <input
            value={message}
            onChange={(e)=>setMessage(e.target.value)}
            placeholder="Message #general"
            style={{
              flex:1,
              padding:"14px",
              borderRadius:"12px",
              border:"none"
            }}
          />

          <button
            onClick={sendMessage}
            style={{
              padding:"14px 24px",
              borderRadius:"12px",
              border:"none",
              cursor:"pointer"
            }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  )
}