async function loadRecalls() {
  await fetch("/api/recalls")
    .then((result) => result.json())
    .then((resultJson) => {
      console.log("Result JSON", resultJson);
      const container = document.getElementById("recallContainer");
      const search = document.getElementById("search");
      const filter = document.getElementById("filter");
      function displayRecalls() {
        container.innerHTML = "";
        const keyword = search.value.toLowerCase().trim();
        resultJson.forEach((recall) => {
          if (!recall["field_title"].toLowerCase().includes(keyword)) {
            return;
          }
          if (
            filter.value !== "All" &&
            recall["field_recall_type"] !== filter.value
          ) {
            return;
          }
          const title = document.createElement("h3");
          title.textContent = recall["field_title"];
          container.appendChild(title);
          const date = document.createElement("p");
          date.textContent = recall["field_recall_date"];
          container.appendChild(date);

          const type = document.createElement("p");
          type.textContent = recall["field_recall_type"];
          container.appendChild(type);

          const button = document.createElement("button");
          button.textContent = "Save to Watchlist";
          container.appendChild(button);

          button.onclick = async function () {
            const item = {
              title: recall["field_title"],
              recall_date: recall["field_recall_date"],
              url: recall["field_recall_url"],
            };

            button.disabled = true;

            try {
              const response = await fetch("/api/watchlist", {
                method: "POST",
                body: JSON.stringify(item),
                headers: {
                  "content-type": "application/json",
                },
              });

              if (response.ok) {
                button.textContent = "Saved!";
              } else {
                button.disabled = false;
                alert("Could not save recall.");
              }
            } catch (error) {
              button.disabled = false;
              alert("Could not save recall.");
            }
          };
        });
      }
      search.oninput = displayRecalls;
      filter.onchange = displayRecalls;

      displayRecalls();

      let active = 0;
      let closed = 0;
      let alerts = 0;

      resultJson.forEach((recall) => {
        if (recall["field_recall_type"] === "Active Recall") {
          active++;
        }

        if (recall["field_recall_type"] === "Closed Recall") {
          closed++;
        }

        if (recall["field_recall_type"] === "Public Health Alert") {
          alerts++;
        }
      });
      const ctx = document.getElementById("recallChart");
      new Chart(ctx, {
        type: "bar",
        data: {
          labels: ["Active Recall", "Closed Recall", "Public Health Alert"],
          datasets: [
            {
              label: "Number of Notices",
              data: [active, closed, alerts],
              borderWidth: 1,
            },
          ],
        },
        options: {
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        },
      });
    });
}

window.onload = loadRecalls;
