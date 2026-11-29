// Objects inheriting from objects; own properties shadow inherited ones
const vehicle = { wheels: 4, info() { return `${this.wheels} wheels`; } };
const bike = Object.create(vehicle, { wheels: { value: 2 } });
console.log(vehicle.info(), "/", bike.info()); // => 4 wheels / 2 wheels
vehicle.honk = () => "beep"; // visible to children immediately (live link)
console.log(bike.honk()); // => beep
