import { rl } from "../index.js";

const exitMenu = () => {
  console.clear();
  console.log("\nThanks For Coming!, see you in another time \n");
  rl.close();
  process.exit(0);
};

export default exitMenu;
