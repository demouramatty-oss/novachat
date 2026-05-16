import Link from "next/link";

export default function Landing() {
  return (
    <div style={{
      background:"#1e1f22",
      color:"white",
      minHeight:"100vh",
      display:"flex",
      flexDirection:"column",
      alignItems:"center",
      justifyContent:"center",
      fontFamily:"Arial"
    }}>
      <h1 style={{fontSize:"56px"}}>NovaChat</h1>
      <p>Create servers, chat live, and call friends in your browser.</p>

      <Link href="/app">
        <button style={{
          marginTop:"20px",
          padding:"14px 24px",
          borderRadius:"12px",
          border:"none",
          cursor:"pointer"
        }}>
          Open App
        </button>
      </Link>
    </div>
  )
}