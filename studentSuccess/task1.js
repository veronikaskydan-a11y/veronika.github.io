// Завдання 1: Визначення рівня успішності студента (if...else)

const averageGrade = 85;

if (averageGrade < 0 || averageGrade > 100) {
  console.log("Оцінка має бути від 0 до 100");
} else if (averageGrade < 60) {
  console.log("Незадовільно");
} else if (averageGrade <= 70) {
  console.log("Задовільно");
} else if (averageGrade <= 80) {
  console.log("Добре");
} else if (averageGrade <= 90) {
  console.log("Дуже добре");
} else {
  console.log("Відмінно");
}
