document.querySelector("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = document.getElementById("username").value;

  try {
    const res = await fetch(`https://api.github.com/users/${username}`);
    const { avatar_url, bio } = await res.json();

    document.getElementById("profile").innerHTML = `
      <div class="card">
        <img src="${avatar_url}" width="100"/>
        <p>${bio || "No bio available."}</p>
      </div>
    `;
  } catch {
    document.getElementById("profile").innerText = "User not found.";
  }
});