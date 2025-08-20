var services = {
  "Стрижка": "60 грн",
  "Гоління": "80 грн",
  "Миття голови": "100 грн"
};
function price() {
  var total = 0;
  for (var value in services) {
    var str = services[value];
    var num = parseFloat(str);
    total = total + num;
  }
  return total + " грн";
}
function minPrice() {
  var min = null;
  for (var value in services) {
    var num = parseFloat(services[value]);
    if (min === null || num < min) {
      min = num;
    }
  }
  return min + " грн";
}
function maxPrice() {
  var max = 0;
  for (var value in services) {
    var num = parseFloat(services[value]);
    if (num > max) {
      max = num;
    }
  }
  return max + " грн";
}

services["Розбити скло"] = "200 грн";
services["Стрижка + гоління"] = "120 грн";
services["Запізнення на 24 години"] = "240 грн";

console.log("Загальна вартість: " + price());
console.log("Мінімальна вартість: " + minPrice());
console.log("Максимальна вартість: " + maxPrice());