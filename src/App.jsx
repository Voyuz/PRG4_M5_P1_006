import React from "react";

function App() {
   return (
      <div
         style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100vh",
            width: "100vw",
            background: "linear-gradient(to bottom right, #6a11cb, #2575fc)",
            color: "#fff",
            fontFamily: "Poppins, sans-serif",
         }}
      >
         <h1>Selamat Datang di Portal App</h1>
         <p>Pilih aplikasi yang ingin dibuka:</p>

         <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
            <a
               href="https://calculator.vercel.app"
               target="_blank"
               rel="noreferrer"
               style={{
                  background: "#fff",
                  color: "#2575fc",
                  padding: "10px 20px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontWeight: "bold",
               }}
            >
               Kalkulator
            </a>

            <a
               href="https://registrasi.vercel.app"
               target="_blank"
               rel="noreferrer"
               style={{
                  background: "#fff",
                  color: "#2575fc",
                  padding: "10px 20px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontWeight: "bold",
               }}
            >
               Registrasi
            </a>
         </div>
      </div>
   );
}

export default App;
