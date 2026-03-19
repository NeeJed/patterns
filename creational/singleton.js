// Паттерн одиночка

class Database {
  constructor(data) {
    if (Database.instance) {
      return Database.instance;
    }

    Database.instance = this;
    this.data = data;
  }

  getData() {
    return this.data;
  }
}

const mongo = new Database("MongoDB");
console.log(mongo.getData());

const mySQL = new Database("MySQL");
console.log(mySQL.getData());
