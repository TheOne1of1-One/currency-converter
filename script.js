const converterForm = document.getElementById("converter-form");
const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const amountInput = document.getElementById("amount");
const resultDiv = document.getElementById("result");

window.addEventListener("load", fetchCurrencies);

converterForm.addEventListener("submit", convertCurrency);

async function fetchCurrencies() {
  try {
    const response = await fetch("https://v6.exchangerate-api.com/v6/8a45f46cfdfaf9440dbd24ed/latest/USD");
    const data = await response.json();

    console.log(data);

    // Use conversion_rates instead of rates
    if (data && data.conversion_rates) {
      const currencyOptions = Object.keys(data.conversion_rates);

      currencyOptions.forEach((currency) => {
        const option1 = document.createElement("option");
        option1.value = currency;
        option1.textContent = currency;
        fromCurrency.appendChild(option1);

        const option2 = document.createElement("option");
        option2.value = currency;
        option2.textContent = currency;
        toCurrency.appendChild(option2);
      });

      // Default selection
      fromCurrency.value = "USD";
      toCurrency.value = "EUR";
    } else {
      console.error("API response did not contain currency rates:", data);
    }
  } catch (error) {
    console.error("Error fetching currency data:", error);
  }
}

async function convertCurrency(e) {
  e.preventDefault();

  const amount = parseFloat(amountInput.value);
  const fromCurrencyValue = fromCurrency.value;
  const toCurrencyValue = toCurrency.value;

  if (isNaN(amount) || amount <= 0) {
    alert("Please enter a valid amount");
    return;
  }

  try {
    const response = await fetch(
      `https://v6.exchangerate-api.com/v6/8a45f46cfdfaf9440dbd24ed/latest/${fromCurrencyValue}`
    );
    const data = await response.json();

    if (data && data.conversion_rates) {
      const rate = data.conversion_rates[toCurrencyValue];
      const convertedAmount = (amount * rate).toFixed(2);

      resultDiv.textContent = `${amount} ${fromCurrencyValue} = ${convertedAmount} ${toCurrencyValue}`;
    } else {
      resultDiv.textContent = "Error: Could not fetch conversion rates.";
    }
  } catch (error) {
    console.error("Error converting currency:", error);
    resultDiv.textContent = "Error: Could not convert currency.";
  }
}

// Dark mode toggle
const toggleBtn = document.getElementById("toggle-theme");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    toggleBtn.textContent = "☀︎";
  } else {
    localStorage.setItem("theme", "light");
    toggleBtn.textContent = "⏾";
  }
});

window.addEventListener("load", () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    toggleBtn.textContent = "☀︎";
  } else {
    toggleBtn.textContent = "⏾";
  }
});


