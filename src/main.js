async function getData() {
  try {
    const response = await fetch(
      "https://v1.appbackend.io/v1/rows/M0ZrV1boJnVZ",
    );
    const responseJson = await response.json();
    return responseJson;
  } catch (error) {
    return { data: [] };
  }
}

async function main() {
  const res = await getData();
  if (res.status === "error" || res.data.length === 0) {
    document.body.innerText = "Error fetching data";
  }

  res.data.forEach((element) => {
    const p = document.createElement("div");

    const title = document.createElement("h2");
    title.textContent = element.title;

    const name = document.createElement("h3");
    name.textContent = element.name;

    document.body.appendChild(title);
    document.body.appendChild(name);
  });

  console.log(res);
}

main();
