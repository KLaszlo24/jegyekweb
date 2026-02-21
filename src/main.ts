import type { Ticket } from "./models/Tickets.ts"

const form = document.getElementById("JegyekForm") as HTMLFormElement;
const jegyvalaszt = document.getElementById("esemenyKivalasztas") as HTMLSelectElement;
const numberinput = document.getElementById("numberInput") as HTMLInputElement;
const nev = document.getElementById("nevInput") as HTMLInputElement;
const tablebody = document.getElementById("tableBody") as HTMLTableSectionElement;
const teljesosszeg = document.getElementById("TeljesOsszeg") as HTMLTableCellElement;

let jegyek: Ticket[] = [];
let vegeosszeg: number = 0;

async function Betoltes() {
  const response = await fetch("/tickets.json")
  jegyek = await response.json();

  jegyek.forEach((jegy, i) => {
    const valasztas = document.createElement("option")
    valasztas.value = i.toString();
    valasztas.textContent = `${jegy.name} (${jegy.price} Ft)`
    jegyvalaszt.appendChild(valasztas)
  })
  updateMax();
}
function updateMax() {
  const kivalasztottindex = parseInt(jegyvalaszt.value);
  if (!isNaN(kivalasztottindex)) {
    numberinput.max = jegyek[kivalasztottindex].max.toString();
  }
}
jegyvalaszt.addEventListener("change", updateMax);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const selectedIndex = parseInt(jegyvalaszt.value);
  const ticket = jegyek[selectedIndex];
  const quantity = parseInt(numberinput.value);
  const customerName = nev.value;
  const ar = ticket.price * quantity;
  vegeosszeg += ar;
  
  const row = document.createElement("tr");
  row.innerHTML = `
  <td>${customerName}</td>
  <td>${ticket.name} (${quantity} db)</td>
  <td>${ar} Ft</td>
    `;
  tablebody.appendChild(row);
  teljesosszeg.textContent = `${vegeosszeg} Ft`;
  form.reset();
});
Betoltes();