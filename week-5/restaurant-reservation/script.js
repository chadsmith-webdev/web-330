/*
  Pragmatic JavaScript
  Chapter 2
  Programming Assignment

  Author: Chad Smith
  Date: 2026-11-19
  Filename: script.js
*/

// Create an in-memory object array for each table in the restaurant
let tables = [
  // Add your table objects here
  {
    tableNumber: 1,
    capacity: 4,
    isReserved: true,
  },
  {
    tableNumber: 2,
    capacity: 6,
    isReserved: false,
  },
  {
    tableNumber: 3,
    capacity: 8,
    isReserved: false,
  },
  {
    tableNumber: 4,
    capacity: 10,
    isReserved: true,
  },
  {
    tableNumber: 5,
    capacity: 12,
    isReserved: false,
  },
];

// Create a function reserveTable
function reserveTable(tableNumber, callback, time) {
  // Add your code here
  const table = tables.find(
    (table) => table.tableNumber === Number(tableNumber),
  );

  if (!table) {
    callback(`Error: Table ${tableNumber} was not found.`);
    return;
  }

  if (table.isReserved) {
    callback(`Error: ${tableNumber} is already reserved.`);
    return;
  }

  table.isReserved = true;

  setTimeout(() => {
    callback(`Success: Table ${tableNumber} is reserved.`);
  }, time);
}

// When the form is submitted, call the reserveTable function
document
  .getElementById('reservationForm')
  .addEventListener('submit', function (e) {
    // Add your code here
    e.preventDefault();

    const tableNumber = document.getElementById('tableNumber').value;

    reserveTable(
      tableNumber,
      function (message) {
        document.getElementById('message').textContent = message;
      },
      2000,
    );
  });
