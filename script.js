const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {

    let prices = document.querySelectorAll(".prices");
    let total = 0;

    prices.forEach((price) => {
        total += Number(price.textContent);
    });

    let row = document.createElement("tr");
    let cell = document.createElement("td");

    cell.colSpan = 2;
    cell.textContent = "Total Price: " + total;

    row.appendChild(cell);

    document.querySelector("table").appendChild(row);

};

getSumBtn.addEventListener("click", getSum);