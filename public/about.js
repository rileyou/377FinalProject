async function loadWatchlist() {
  await fetch("/api/watchlist")
    .then((result) => result.json())
    .then((resultJson) => {
      const container = document.getElementById("watchlist");
      if (resultJson.length === 0) {
        container.textContent = "No saved recalls.";
        return;}
      resultJson.forEach((recall) => {
        const title = document.createElement("h3");
        title.textContent = recall["title"];
        container.appendChild(title);
        const date = document.createElement("p");
        date.textContent = recall["recall_date"];
        container.appendChild(date);
        const url = (recall["url"] || "").replace("http://", "https://");
        if(url.startsWith("https://www.fsis.usda.gov/recalls-alerts/")) {
          const link = document.createElement("a");
          link.textContent = "View Official Notice";
          link.href = url;
          container.appendChild(link);
        }
      });
    });
}

window.onload = loadWatchlist;
