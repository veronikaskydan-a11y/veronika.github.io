const readline = require("node:readline/promises");

// Базовий клас Character
class Character {
  #name;
  #health;
  #attackPower;

  constructor(name, health, attackPower) {
    if (new.target === Character) {
      throw new Error("Character — базовий клас, його не можна створювати напряму.");
    }

    this.#name = name;
    this.#health = health;
    this.#attackPower = attackPower;
  }

  get name() {
    return this.#name;
  }

  get health() {
    return this.#health;
  }

  get attackPower() {
    return this.#attackPower;
  }

  get isAlive() {
    return this.#health > 0;
  }

  takeDamage(damage) {
    this.#health = Math.max(0, this.#health - damage);
  }

  attack(target) {
    target.takeDamage(this.#attackPower);
  }

  showInfo() {
    console.log(`Ім'я: ${this.#name}`);
    console.log(`Здоров'я: ${this.#health}`);
    console.log(`Сила атаки: ${this.#attackPower}`);
  }
}

// Клас Player успадковує Character
class Player extends Character {
  #gold;

  constructor(name) {
    super(name, 100, 20);
    this.#gold = 0;
  }

  get gold() {
    return this.#gold;
  }

  addGold(amount) {
    this.#gold += amount;
  }

  showInfo() {
    console.log("\n--- Характеристики героя ---");
    super.showInfo();
    console.log(`Золото: ${this.#gold}`);
    console.log("-----------------------------\n");
  }
}

// Клас Monster успадковує Character
class Monster extends Character {
  constructor() {
    super("Печерний монстр", 60, 10);
  }

  showInfo() {
    console.log("\n--- Характеристики монстра ---");
    super.showInfo();
    console.log("-------------------------------");
  }

  takeDamage(damage) {
    super.takeDamage(damage);
    console.log(`Монстр отримав ${damage} шкоди. Здоров'я монстра: ${this.health}`);
  }
}

// Клас Game керує ігровим процесом
class Game {
  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    this.player = null;
    this.isGameRunning = true;
    this.completedRooms = 0;

    this.rooms = [
      "Темний коридор",
      "Кімната монстра",
      "Скарбниця"
    ];
  }

  async start() {
    try {
      const name = (await this.rl.question("Введіть ім'я героя: ")).trim() || "Мандрівник";
      this.player = new Player(name);

      console.log(`\nВітаємо, ${this.player.name}!`);
      console.log("Ваша пригода починається!");

      this.player.showInfo();
      this.runRooms();
      this.checkGameResult();
    } catch (error) {
      console.error("Сталася помилка:", error);
    } finally {
      this.rl.close();
    }
  }

  runRooms() {
    for (let i = 0; i < this.rooms.length; i++) {
      if (!this.isGameRunning || !this.player.isAlive) {
        break;
      }

      const roomNumber = i + 1;
      console.log(`\nВи входите до кімнати: ${this.rooms[i]}`);

      switch (roomNumber) {
        case 1:
          console.log("Ви знайшли пастку та втратили 15 здоров'я.");
          this.player.takeDamage(15);
          break;

        case 2:
          this.fightMonster();
          break;

        case 3:
          console.log("Ви знайшли скарб та отримали 100 золота!");
          this.player.addGold(100);
          break;

        default:
          console.log("У цій кімнаті нічого не відбувається.");
      }

      if (this.player.isAlive) {
        this.completedRooms++;
      } else {
        this.isGameRunning = false;
      }

      this.player.showInfo();
    }
  }

  fightMonster() {
    const monster = new Monster();
    let round = 1;

    console.log(`\nНа вас напав ${monster.name}!`);
    monster.showInfo();

    while (monster.isAlive && this.player.isAlive) {
      console.log(`\nРаунд ${round}`);

      // Герой атакує першим
      this.player.attack(monster);

      if (monster.isAlive) {
        monster.showInfo();
        monster.attack(this.player);
        console.log(`Ваше здоров'я: ${this.player.health}`);
      }

      console.log(
        `Поточне здоров'я: герой — ${this.player.health}, монстр — ${monster.health}`
      );

      round++;
    }

    if (this.player.isAlive && !monster.isAlive) {
      console.log("\nВи перемогли монстра та отримали 30 золота!");
      this.player.addGold(30);
    } else {
      console.log("\nВи програли бій.");
      this.isGameRunning = false;
    }
  }

  checkGameResult() {
    console.log("\n========== РЕЗУЛЬТАТ ГРИ ==========");

    if (!this.player.isAlive) {
      console.log("Поразка! Ваш персонаж не зміг завершити пригоду.");
    } else if (this.completedRooms === this.rooms.length) {
      console.log("Вітаємо! Ви пройшли всі кімнати та перемогли!");
    } else {
      console.log("Гру завершено. Не всі кімнати пройдено.");
    }

    console.log(`Зібрано золота: ${this.player.gold}`);
    console.log("==================================");
  }
}

const game = new Game();
game.start();
