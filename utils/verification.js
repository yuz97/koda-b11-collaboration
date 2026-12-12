const verifyUserInput = {
  menuOption: (input, min, max) => {
    const trimmed = String(input).trim();
    if (trimmed === "") {
      return false;
    }
    const num = Number(trimmed);
    if (Number.isNaN(num) || !Number.isInteger(num) || num < min || num > max) {
      return false;
    }
    return num;
  },
  menuItem: (input, menuLimit) => {
    const inputCode = input;
    if (inputCode === "") {
      return false;
    } else if (Number(inputCode) <= 0 || Number(inputCode) > menuLimit) {
      return false;
    } else {
      return inputCode - 1;
    }
  },
  quantiy: async (userAnswer) => {
    let verify = true;
    while (verify) {
      const input = await userAnswer("How many do you want to order : ");
      const inputCode = Number(input);
      if (
        input === "" ||
        typeof inputCode !== "number" ||
        inputCode <= 0 ||
        inputCode % 1 !== 0
      ) {
        console.log("Invalid input!!");
      } else {
        verify = false;
        return inputCode;
      }
    }
  },

  out: (input) => {
    if (input.trim().toLowerCase() === "keluar") {
      return false;
    } else {
      return true;
    }
  },
  yesNo: (input) => {
    const trimmed = String(input).trim().toLowerCase();
    return trimmed === "y" || trimmed === "n";
  },

  nonEmptyText: (input) => {
    return String(input).trim().length > 0;
  },

  payment: (input, grandTotal) => {
    const trimmed = String(input).trim();
    if (trimmed === "") {
      return false;
    }
    const amount = Number(trimmed);
    if (Number.isNaN(amount) || amount < grandTotal) {
      return false;
    }
    return amount;
  },
};

export default verifyUserInput;
