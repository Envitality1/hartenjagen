const PLAYERS = [
  "tamir",
  "koen_thomas",
  "mynk_koen_d",
  "sam_vince",
  "boaz",
  "leon_olivier"
];

const PLAYER_LABELS = {
  tamir: "Tamir",
  koen_thomas: "Koen B + Thomas",
  mynk_koen_d: "Mynk + Koen D",
  sam_vince: "Sam + Vince",
  boaz: "Boaz",
  leon_olivier: "Leon + Olivier"
};

async function loadScores() {
  const res = await fetch("/scores");
  const data = await res.json();

  document.getElementById("scoreboard").innerHTML = `
    <table>
      <tr><th>Team</th><th>Totaal</th></tr>
      ${data.map(r => `
        <tr>
          <td>${PLAYER_LABELS[r.player] ?? r.player}</td>
          <td>${r.total}</td>
        </tr>
      `).join("")}
    </table>
  `;
}

async function loadHistory() {
  const res = await fetch("/history");
  const data = await res.json();

  document.getElementById("history").innerHTML = data.map((row, i) => {
    const entries = Object.entries(row.data)
      .filter(([, v]) => v !== 0)
      .map(([player, points]) => `
        <tr>
          <td>${PLAYER_LABELS[player] ?? player}</td>
          <td>${points > 0 ? "+" + points : points}</td>
        </tr>
      `).join("");

    return `
      <div class="round">
        <strong>Ronde ${data.length - i}</strong>
        <span class="time">
          ${new Date(row.created_at).toLocaleString()}
        </span>
        <table>
          <tr><th>Team</th><th>Punten</th></tr>
          ${entries || `<tr><td colspan="2">Geen punten</td></tr>`}
        </table>
      </div>
    `;
  }).join("");
}

document.getElementById("roundForm").addEventListener("submit", async e => {
  e.preventDefault();

  const scores = {};

  PLAYERS.forEach(player => {
    scores[player] = Number(document.getElementById(player).value);
  });

  try {
    const res = await fetch("/add-round", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ scores })
    });

    if (!res.ok) {
      throw new Error(await res.text());
    }

    PLAYERS.forEach(player => {
      document.getElementById(player).value = 0;
    });

    await loadScores();
    await loadHistory();

  } catch (error) {
    console.error(error);
    alert("Er ging iets mis bij het opslaan: " + error.message);
  }
});

loadScores();
loadHistory();