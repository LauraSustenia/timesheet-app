import { useState } from "react";
// 👉 Importa useState per gestire dati dinamici (stato React)

import * as XLSX from "xlsx";
// 👉 Importa libreria per generare file Excel

function App() {
// 👉 Componente principale dell'app

  const [operatore, setOperatore] = useState("Mario Rossi");
  // 👉 Stato: nome operatore (modificabile in futuro)

  const [progetti, setProgetti] = useState([
    { nome: "Cliente Alfa", ore: 0 },
    { nome: "Cliente Beta", ore: 0 },
    { nome: "Supporto", ore: 0 },
  ]);
  // 👉 Stato: lista progetti con ore iniziali

  const aggiornaOre = (indice, valore) => {
    // 👉 Funzione per aggiornare le ore di un progetto

    const nuoviProgetti = [...progetti];
    // 👉 Copia array per non modificare direttamente lo stato

    nuoviProgetti[indice].ore = Number(valore) || 0;
    // 👉 Aggiorna le ore del progetto selezionato

    setProgetti(nuoviProgetti);
    // 👉 Aggiorna lo stato e ridisegna la UI
  };

  const totale = progetti.reduce((somma, p) => {
    // 👉 Calcola somma totale ore

    return somma + p.ore;
  }, 0);

  const esportaExcel = () => {
    // 👉 Funzione per esportare i dati in Excel

    const dati = progetti.map((p) => ({
      Operatore: operatore,
      Progetto: p.nome,
      Ore: p.ore,
    }));
    // 👉 Converte i dati in formato tabellare

    const worksheet = XLSX.utils.json_to_sheet(dati);
    // 👉 Crea foglio Excel dai dati

    const workbook = XLSX.utils.book_new();
    // 👉 Crea nuovo file Excel

    XLSX.utils.book_append_sheet(workbook, worksheet, "Ore");
    // 👉 Aggiunge il foglio al file

    XLSX.writeFile(workbook, "timesheet.xlsx");
    // 👉 Scarica il file Excel
  };

  return (
    // 👉 Inizio parte visiva (UI)

    <div
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        fontFamily: "Arial",
      }}
    >
      {/* 👉 Contenitore principale pagina */}

      <h1>Registrazione Ore</h1>
      {/* 👉 Titolo app */}

      <div style={{ marginBottom: "20px" }}>
        {/* 👉 Sezione operatore */}

        <label>Operatore: </label>
        <input
          value={operatore}
          onChange={(e) => setOperatore(e.target.value)}
        />
        {/* 👉 Input modificabile operatore */}
      </div>

      <p>
        <strong>Data:</strong>{" "}
        {new Date().toLocaleDateString("it-IT")}
      </p>
      {/* 👉 Mostra data odierna */}

      {progetti.map((progetto, indice) => (
        // 👉 Ciclo che crea una riga per ogni progetto

        <div
          key={progetto.nome}
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "10px",
          }}
        >
          {/* 👉 Riga progetto */}

          <span>{progetto.nome}</span>
          {/* 👉 Nome progetto */}

          <input
            type="number"
            step="0.5"
            min="0"
            value={progetto.ore}
            onChange={(e) => aggiornaOre(indice, e.target.value)}
            style={{ width: "80px" }}
          />
          {/* 👉 Input ore progetto */}
        </div>
      ))}

      <hr />
      {/* 👉 Separatore */}

      <h2>Totale: {totale} ore</h2>
      {/* 👉 Totale ore lavorate */}

      <div style={{ marginTop: "20px" }}>
        {/* 👉 Sezione bottoni */}

        <button onClick={esportaExcel}>
          Esporta Excel
        </button>
        {/* 👉 Bottone vero export Excel */}

        <button
          onClick={() => alert("Salvataggio da implementare")}
          style={{ marginLeft: "10px" }}
        >
          Salva
        </button>
        {/* 👉 Bottone finto salvataggio */}
      </div>
    </div>
  );
}

export default App;
// 👉 Esporta componente per React