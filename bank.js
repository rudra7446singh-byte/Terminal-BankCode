const prompt = require("prompt-sync")();

const account = {
  name: "",
  email: "",
  phoneNo: "",
  balance: 0,
  accountNumber: null,
  loan: [],
};

const loanRates = {
  car: 10,
  home: 8,
  personal: 12,
};

const loanConfig = {
  car: { minAmount: 50000, maxAmount: 2000000, minTenor: 1, maxTenor: 7 },
  home: { minAmount: 500000, maxAmount: 10000000, minTenor: 5, maxTenor: 30 },
  personal: { minAmount: 10000, maxAmount: 500000, minTenor: 1, maxTenor: 5 },
};

function createAccount() {
  const emailValidation = /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/;
  const phoneValidation = /^\d{10}$/;

  console.log("**----------------   welcome to a jholachap bank");
  account.name = prompt("Enter your name:");
  account.email = prompt("Enter your email:");
  if (!emailValidation.test(account.email)) {
    console.log("**----- Enter valid EMail -----**");
    account.email = prompt("Enter email again:");
    if (!emailValidation.test(account.email)) {
      console.log("**----- Enter valid EMail -----**");
      account.email = prompt("Enter email again:");
      if (!emailValidation.test(account.email)) {
        console.log("**----- Enter valid EMail -----**");
        account.email = prompt("Enter email again:");
        return;
      }
    }
  }
  account.phoneNo = prompt("Enter your phone number:");
  if (!phoneValidation.test(account.phoneNo)) {
    console.log("**---- Enter valid Phone number");
    account.phoneNo = prompt("Enter your phone number again:");
    if (!phoneValidation.test(account.phoneNo)) {
      console.log("**---- Enter valid Phone number");
      account.phoneNo = prompt("Enter your phone number again:");
    }
    if (!phoneValidation.test(account.phoneNo)) {
      console.log("**---- Enter valid Phone number");
      account.phoneNo = prompt("Enter your phone number again:");
      return;
    }
  }
  account.accountNumber = Math.floor(Math.random() * 1000000);
  account.balance = parseFloat(prompt("Enter initial balance:"));

  if (isNaN(account.balance) || account.balance <= 0) {
    console.log(
      `**------------------ Enter valid amount -------------------**`
    );
    account.balance = 0;
  }

  console.log(
    `**-------------------- Account created successfully! Account number: ${account.accountNumber} `
  );
}

function accountDetail() {
  if (!account.accountNumber) {
    console.log(
      `**------------------------- No account found! -----------------------------------***`
    );
    return;
  }
  let accNumber = parseFloat(prompt(`**  Enter account number:`));
  if (account.accountNumber == accNumber) {
    console.log(
      `**---------------------------- Account Details:\nName: ${account.name}\nEmail: ${account.email}\nPhone Number: ${account.phoneNo}\nAccount Number: ${account.accountNumber}\nBalance: ${account.balance} -----------------------------------***`
    );

    if (account.loan.length === 0) {
      console.log(`**---------- No loan Active -------------**`);
    } else {
      console.log(`**-------- Loans:`);
      account.loan.forEach((loan) => {
        console.log(`Loan Type: ${loan.type.toUpperCase()}`);
        console.log(`Loan Amount: ₹${loan.amount}`);
        console.log(`Tenor: ${loan.tenor} years`);
        console.log(`Interest Rate: ${loan.interestRate}% per annum`);
        console.log(`Total Payable: ₹${loan.totalPayable}`);
        console.log(`Status: ${loan.status}`);
        console.log(`Your monthly EMI is: ${emi}`);
        console.log(`Tenor (in months): ${tenorM}`);
        console.log("----------------------------------------");
      });
    }
  } else {
    console.log(
      `***------------------------------ Enter valid account number ------------------------------------***`
    );
  }
}

function viewBalance() {
  if (!account.accountNumber) {
    console.log(
      `**--------------------------------   No account found! ---------------------------------- ********`
    );
    return;
  }
  let accNumber = parseInt(prompt(`**  Enter your account number:`));
  if (account.accountNumber == accNumber) {
    console.log(
      `** -----------------------------      current balance is: ${account.balance} --------------------------- -------***`
    );
  } else {
    console.log(
      `**-------------------------------------------   Enter valid account number ---------------------------------***--`
    );
    return;
  }
}

function addBalance() {
  if (!account.accountNumber) {
    console.log(
      `**-----------------------------------     No account found!  -------------------------------------*****`
    );
    return;
  }
  let accNumber = parseFloat(prompt(`**  Enter account number:`));
  if (account.accountNumber == accNumber) {
    const amount = parseFloat(prompt("**  Enter deposit amount:"));
    if (amount > 0) {
      account.balance += amount;
      console.log(
        `**----------------------------  Your bank balance is: ${account.balance}  -----------------------------------------**`
      );
    } else {
      console.log(`enter amount`);
    }
  } else {
    console.log(
      `**---------------------------------  Enter valid account number  ---------------------------------**`
    );
  }
}

function withdrawBalance() {
  if (!account.accountNumber) {
    console.log(
      `**-----------------------------------     No account found!  -------------------------------------*****`
    );
    return;
  }
  let accNumber = parseFloat(prompt(`**  Enter account number:`));
  if (account.accountNumber == accNumber) {
    const amount = parseFloat(prompt(`**  Enter withdraw Amount:`));
    if (account.balance > amount) {
      account.balance -= amount;
      console.log(
        `** ==================   Your amount withdraw successfully of: ${amount}! current balance: ${account.balance}`
      );
    } else {
      console.log(
        `**-------------------------------   Invalid balance! ------------------------------------**`
      );
    }
  } else {
    console.log(
      `**-------------------------------------    Enter valid account number -----------------------------8**`
    );
  }
}

function loanServices() {
  if (!account.accountNumber) {
    console.log(
      `**------------------------- No account found! -----------------------------------***`
    );
    return;
  }

  const accNumber = prompt("** Enter your account number:");
  //   console.log(`object 1`);
  //   console.log(accNumber);
  // console.log(account)
  if (account.accountNumber != accNumber) {
    // console.log(`object 2`);
    console.log("**---- Enter valid account number ----**");
    return;
  }
  // console.log(`object 3`);

  console.log(
    "------****---- loan Interests(minimum interests) ----****-------"
  );

  console.log("*1. Car loan (Interest rate 10%)");
  console.log("*2. Home loan (Interest rate 8%)");
  console.log("*3. Personal loan (Interest rate 12%)");
  console.log("*4. Current loans");

  const choice = prompt("Select loan type (1-4):");
  switch (choice) {
    case "1":
      applyForLoan("car");
      break;
    case "2":
      applyForLoan("home");
      break;
    case "3":
      applyForLoan("personal");
      break;
    case "4":
      currentLoans();
      break;
    default:
      console.log("**----- Invalid choice -----**");
  }

  function applyForLoan(loanType) {
    console.log(
      `\n**------ ${loanType.toUpperCase()} Loan application ------**`
    );

    const config = loanConfig[loanType];
    const InterestRate = loanRates[loanType];

    const amount = parseFloat(
      prompt(`Enter loan amount (${config.minAmount} - ${config.maxAmount}):`)
    );

    if (amount < config.minAmount || amount > config.maxAmount) {
      console.log(
        `**------- Amount must be between ${config.minAmount} and ${config.maxAmount} ------- ** `
      );
      return;
    }

    const tenor = parseFloat(
      prompt(`Enter loan tenor (${config.minTenor} - ${config.maxTenor}):`)
    );

    if (tenor < config.minTenor || tenor > config.maxTenor) {
      console.log(
        `**--------- Tenor must between ${config.minTenor} and ${config.maxTenor} years ----------**`
      );
      return;
    }

    const totalPayable = amount + (amount * InterestRate * tenor) / 100;
    const totalInterest = totalPayable - amount;

    const emi = totalPayable / (tenor * 12);
    const tenorM = tenor * 12;

    console.log(`Loan Type: ${loanType.toUpperCase()}`);
    console.log(`Loan Amount: ${amount}`);
    console.log(`Tenor: ${tenor} years`);
    console.log(`Interest Rate: ${InterestRate}% per annum`);
    console.log(`Total Payable: ${totalPayable}`);
    console.log(`Your monthly EMI is: ${emi}`);
    console.log(`Tenor (in months): ${tenorM}`);

    const newLoan = {
      type: loanType,
      amount: amount,
      tenor: tenor,
      interestRate: InterestRate,
      totalPayable: totalPayable,
      emi: emi,
      tenorM: tenorM,
      status: "approved",
    };

    account.loan.push(newLoan);

    account.balance += amount;

    console.log(
      `**-------- Loan approved of amount! ₹${amount} has been credited to your account --------**`
    );
  }

  function currentLoans() {
    if (account.loan.length === 0) {
      console.log(`**------- No active loans --------**`);
      return;
    }

    account.loan.forEach((loan) => {
      console.log(`Loan Type: ${loan.type.toUpperCase()}`);
      console.log(`Loan Amount: ₹${loan.amount}`);
      console.log(`Tenor: ${loan.tenor} years`);
      console.log(`Interest Rate: ${loan.interestRate}% per annum`);
      console.log(`Total Payable: ₹${loan.totalPayable}`);
      console.log(`Status: ${loan.status}`);
      console.log(`Your monthly EMI is: ${loan.emi}`);
      console.log(`Tenor (in months): ${loan.tenorM}`);
      console.log("----------------------------------------");
    });
  }
}

function payLoan() {
  if (!account.accountNumber) {
    console.log(
      `**------------------------- No account found! -----------------------------------***`
    );
    return;
  }

  const accNumber = prompt("** Enter your account number:");
  if (account.accountNumber !== accNumber) {
    console.log("**---- Enter valid account number ----**");
    return;
  }

  if (account.loan.length === 0) {
    console.log(
      `**------------------------ No active loan to pay -------------------------**`
    );
    return;
  }

  account.loan.forEach((loan) => {
    console.log(
      `${loan.type} Loan | \nRemaining: ${loan.remainingBalance} | \nLoan Status: ${loan.status}`
    );
  });

  const loan = account.loan[account.loan.length - 1];
  const totalAmt = loan.totalPayable;
  const tenore = loan.tenor;

  const trnoreM = tenore * 12;

  const emi = totalAmt / (tenore * 12);
  if (account.balance > emi) {
    const pay = prompt(`** You want to pay your EMI(Yes / No): `);

    if (pay == "yes" || pay == "y") {
      account.balance -= emi;
      const remainAmt = (loan.totalPayable -= emi);
      const remainingTenor = trnoreM - 1;
      console.log(`**----------- You paid EMI of rs${emi}`);
      console.log(`**--------- Now your current balance is ${account.balance}`);
      console.log(`**--------- Your reminding amount is ${remainAmt}`);
      console.log(`**----------- Your remaining tenor is ${remainingTenor}`);
    } else {
      console.log(`**-------- Pay your emi of ${emi} ------------**`);
    }
  } else {
    console.log(`**-------------- Invalid Bank Balance ------------------**`);
  }
}

function main() {
  let select;
  do {
    select = prompt(
      `Welcome to Jholachaap Bank!\n1. Create account.\n2. Account Details.\n3. View Balance.\n4. Add Balance.\n5. Withdraw Balance.\n6. Get Loan.\n7. Pay EMI.\n8. Exit.\nSelect between (1-8)`
    );
    switch (select) {
      case "1":
        createAccount();
        break;
      case "2":
        accountDetail();
        break;
      case "3":
        viewBalance();
        break;
      case "4":
        addBalance();
        break;
      case "5":
        withdrawBalance();
        break;
      case "6":
        loanServices();
        break;
      case "7":
        payLoan();
        break;
      case "8":
        console.log(`Exit`);
        break;
      default:
        console.log(`Invalid choice`);
    }
  } while (select <= 7);
}

main();
