async function loadDogs(amount) {
  const grid = document.getElementById("grid");
  grid.innerHTML = "<p>Carregando...</p>";

  try {
    const url = `https://dog.ceo/api/breeds/image/random/${amount}`;
    const res = await fetch(url);
    const data = await res.json();

    if (data.status !== "success") throw new Error("API dog.ceo falhou");

    grid.innerHTML = data.message
      .map(
        (imgUrl) => `
        <div class="card">
          <img src="${imgUrl}" alt="Dog image" loading="lazy" />
        </div>
      `
      )
      .join("");
  } catch (err) {
    grid.innerHTML = `<p>Erro ao carregar imagens: ${err.message}</p>`;
  }
}

document.getElementById("loadBtn").addEventListener("click", () => {
  const amount = document.getElementById("amount").value;
  loadDogs(amount);
});

// Carrega automático ao abrir
loadDogs(6);
