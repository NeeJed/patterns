// Паттерн прототип

const car = {
  wheels: 4,
  init() {
    console.log(`колёс ${this.wheels}, владелец ${this.owner}`);
  },
};

const carWithOwner = Object.create(car, {
  owner: {
    value: "Алекс",
  },
});

carWithOwner.init();
