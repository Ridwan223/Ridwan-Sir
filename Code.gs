const SHEET_NAME = "Orders";

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('RIDWAN_SIR (PANDIT TRADERS CIRCLE ROAD PUL 192301) KASHMIRI DRY FRUIT')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function saveOrder(orderData) {

  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);

    sheet.appendRow([
      "Date",
      "Customer Name",
      "Phone",
      "Address",
      "Products",
      "Total Amount"
    ]);
  }

  sheet.appendRow([
    new Date(),
    orderData.name,
    orderData.phone,
    orderData.address,
    JSON.stringify(orderData.cart),
    orderData.total
  ]);

  return {
    success: true,
    message: "Order Submitted Successfully"
  };
}

function getProducts() {

  return [
    {
      id: 1,
      name: "Kashmiri Pure Saffron",
      price: 480,
      unit: "Gram",
      image: "https://images.lifestyleasia.com/wp-content/uploads/sites/7/2023/02/07141814/Saffron-hero-1600x900.jpg?tr=w-1600"
    },
    {
      id: 2,
      name: "Almond Giri (Best Quality)",
      price: 1450,
      unit: "Kg",
      quantities: "[1, 2, 3, 5, 10]",
      image: "https://m.media-amazon.com/images/I/61MBIP+dEUL._SY300_SX300_QL70_FMwebp_.jpg"
    },
    {
      id: 3,
      name: "Walnut Giri (Premium Quality)",
      price: 1750,
      unit: "Kg",
      quantities: "[1, 2, 3, 5, 10]",
      image: "https://images-na.ssl-images-amazon.com/images/I/61EW2iOvd6L._SL1000_.jpg"
    }
  ];
}