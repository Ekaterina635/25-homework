//1
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

async function runDelay() {
  console.log("Ожидание...");
  await delay(2000); 
  console.log("Задержка завершена");
};

runDelay();

//2
async function fetchUserData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    
    if (!response.ok) {
      throw new Error("Ошибка при запросе: " + response.status);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Произошла ошибка:", error);
  }
};

async function showUserData() {
  const user = await fetchUserData();
  console.log("Данные пользователя:", user);
};

showUserData();