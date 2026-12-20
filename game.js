const readline = require("node:readline/promises");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Дані персонажа
let player;
let isGameRunning = true;

function showPlayerInfo() {
  console.log("\n--- Характеристики персонажа ---");
  console.log(`Ім'я: ${player.name}`);
  console.log(`Здоров'я: ${player.health}`);
  console.log(`Сила атаки: ${player.attackPower}`);
  console.log(`Золото: ${player.gold}`);
  console.log(`Гра триває: ${isGameRunning ? "так" : "ні"}`);
  console.log("--------------------------------\n");
}

function fightMonster(currentPlayer) {
  const monster = {
    name: "Печерний монстр",
    health: 60,
    attackPower: 10
  };

  console.log(`\nНа вас напав ${monster.name}!`);

  let round = 1;

  while (monster.health > 0 && currentPlayer.health > 0) {
    console.log(`\nРаунд ${round}`);

    // Гравець атакує монстра
    monster.health -= currentPlayer.attackPower;

    if (monster.health < 0) {
      monster.health = 0;
    }

    console.log(`Ви атакували монстра. Його здоров'я: ${monster.health}`);

    // Якщо монстр вижив, він атакує у відповідь
    if (monster.health > 0) {
      currentPlayer.health -= monster.attackPower;

      if (currentPlayer.health < 0) {
        currentPlayer.health = 0;
      }

      console.log(`Монстр атакував вас. Ваше здоров'я: ${currentPlayer.health}`);
    }

    console.log(
      `Поточне здоров'я: герой — ${currentPlayer.health}, монстр — ${monster.health}`
    );

    round++;
  }

  if (currentPlayer.health > 0 && monster.health <= 0) {
    console.log("\nВи перемогли монстра та отримали 30 золота!");
    currentPlayer.gold += 30;
    return true;
  }

  console.log("\nВи програли бій.");
  currentPlayer.isAlive = false;
  return false;
}

function checkGameResult(currentPlayer, completedRooms, totalRooms) {
  console.log("\n========== РЕЗУЛЬТАТ ГРИ ==========");

  if (currentPlayer.health <= 0 || !currentPlayer.isAlive) {
    console.log("Поразка! Ваш персонаж не зміг завершити пригоду.");
  } else if (completedRooms === totalRooms && isGameRunning) {
    console.log("Вітаємо! Ви пройшли всі кімнати та перемогли!");
  } else {
    console.log("Гру завершено. Не всі кімнати пройдено.");
  }

  console.log(`Зібрано золота: ${currentPlayer.gold}`);
  console.log("==================================");
}

async function main() {
  const name = (await rl.question("Введіть ім'я героя: ")).trim() || "Мандрівник";

  player = {
    name: name,
    health: 100,
    attackPower: 20,
    gold: 0,
    isAlive: true
  };

  console.log(`\nВітаємо, ${player.name}!`);
  console.log("Ваша пригода починається!");

  showPlayerInfo();

  const rooms = [
    "Темний коридор",
    "Кімната монстра",
    "Скарбниця"
  ];

  let completedRooms = 0;

  // Послідовне проходження кімнат
  for (let i = 0; i < rooms.length; i++) {
    if (!isGameRunning || player.health <= 0 || !player.isAlive) {
      break;
    }

    const roomNumber = i + 1;
    console.log(`\nВи входите до кімнати: ${rooms[i]}`);

    switch (roomNumber) {
      case 1:
        console.log("Ви знайшли пастку та втратили 15 здоров'я.");
        player.health -= 15;
        break;

      case 2:
        fightMonster(player);
        break;

      case 3:
        console.log("Ви знайшли скарб та отримали 100 золота!");
        player.gold += 100;
        break;

      default:
        console.log("У цій кімнаті нічого не відбувається.");
    }

    if (player.health > 0 && player.isAlive) {
      completedRooms++;
    } else {
      isGameRunning = false;
    }

    showPlayerInfo();
  }

  isGameRunning = false;
  checkGameResult(player, completedRooms, rooms.length);
}

main().catch((error) => {
  console.error("Сталася помилка:", error);
}).finally(() => {
  rl.close();
});
