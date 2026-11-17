/*DOM Elements Selection */

const elements = {
  passwordOutput: document.querySelector("#passwordOutput"),
  characterCount: document.querySelector("#characterCount"),

  passwordLength: document.querySelector("#passwordLength"),
  lengthValue: document.querySelector("#lengthValue"),

  includeUppercase: document.querySelector("#includeUppercase"),
  includeLowercase: document.querySelector("#includeLowercase"),
  includeNumbers: document.querySelector("#includeNumbers"),
  includeSymbols: document.querySelector("#includeSymbols"),

  excludeAmbiguous: document.querySelector("#excludeAmbiguous"),
  resetButton: document.querySelector("#resetButton"),

  generateButton: document.querySelector("#generateButton"),
  inlineCopyButton: document.querySelector("#inlineCopyButton"),
  copyButton: document.querySelector("#copyButton"),

  statusMessage: document.querySelector("#statusMessage"),
  errorMessage: document.querySelector("#errorMessage"),
};

/*Default Application Settings */

const DEFAULT_SETTINGS = Object.freeze({
  length: 16,
  includeUppercase: true,
  includeLowercase: true,
  includeNumbers: true,
  includeSymbols: true,
  excludeAmbiguous: false,
});

/*Application State */

const settings = {
  ...DEFAULT_SETTINGS,
};

/*Initialize The Interface */

function initializeApp() {
  // Restore the default password length
  elements.passwordLength.value = DEFAULT_SETTINGS.length;

  //Restore default character selections.
  elements.includeUppercase.checked = DEFAULT_SETTINGS.includeUppercase;
  elements.includeLowercase.checked = DEFAULT_SETTINGS.includeLowercase;
  elements.includeNumbers.checked = DEFAULT_SETTINGS.includeNumbers;
  elements.includeSymbols.checked = DEFAULT_SETTINGS.includeSymbols;
  elements.excludeAmbiguous.checked = DEFAULT_SETTINGS.excludeAmbiguous;

  //Updated the displayed password length
  elements.lengthValue.textContent = DEFAULT_SETTINGS.length;

  //Initialize the password output
  elements.passwordOutput.textContent = "Your password will appear here";
  elements.characterCount.textContent = "0 characters";

  //Disable copy button until a password exists
  elements.inlineCopyButton.disabled = true;
  elements.copyButton.disabled = true;

  //clear feedback messages
  elements.statusMessage.textContent = "";
  elements.errorMessage.textContent = "";

  //Synchronize application state with the interface
  updateSettingsFromControls();
}

/*Synchronize Application Settings */

function updateSettingsFromControls() {
  settings.length = Number(elements.passwordLength.value);
  settings.includeUppercase = elements.includeUppercase.checked;
  settings.includeLowercase = elements.includeLowercase.checked;
  settings.includeNumbers = elements.includeNumbers.checked;
  settings.includeSymbols = elements.includeSymbols.checked;
  settings.excludeAmbiguous = elements.excludeAmbiguous.checked;
}

/*Password Configuration Validation */

function validateSettings() {
  //Check the password length is valid
  const validLength =
    Number.isInteger(settings.length) &&
    settings.length >= 8 &&
    settings.length <= 64;

  if (!validLength) {
    return {
      isValid: false,
      message: "Password length must be between 8 and 64.",
    };
  }

  //Check whether at least one character category is enabled
  const hasSelectedCategory =
    settings.includeUppercase ||
    settings.includeLowercase ||
    settings.includeNumbers ||
    settings.includeSymbols;

  if (!hasSelectedCategory) {
    return {
      isValide: false,
      message: "Please enable at least one character category.",
    };
  }

  //The confirmation has passed validation
  return {
    isValid: true,
    message: "",
  };
}

/*Display validation feedback */

function clearFeedback() {
  elements.statusMessage.textContent = "";
  elements.errorMessage.textContent = "";
}

function handleGenerateRequest() {
  //Read the latest settings from the interface
  updateSettingsFromControls();

  //Remove feedback from anh previous attempt
  clearFeedback();

  //Validate the current configuration
  const validation = validateSettings();

  if (!validation.isValid) {
    elements.errorMessage.textContent = validation.message;
    return;
  }

  elements.statusMessage.textContent = "Your password settings are valid.";
}

/*Handle Settings Changes */

function handleCharacterOptionChange() {
  updateSettingsFromControls();
  clearFeedback();
}

/*Update the Password Length Display */

function handleLengthChange() {
  updateSettingsFromControls();
  elements.lengthValue.textContent = settings.length;
  clearFeedback();
}

/*The Events Listeners */

// Update the displayed length while the slider moves.
elements.passwordLength.addEventListener("input", handleLengthChange);

elements.includeUppercase.addEventListener(
  "change",
  handleCharacterOptionChange,
);
elements.includeLowercase.addEventListener(
  "change",
  handleCharacterOptionChange,
);
elements.includeNumbers.addEventListener("change", handleCharacterOptionChange);
elements.includeSymbols.addEventListener("change", handleCharacterOptionChange);
elements.excludeAmbiguous.addEventListener(
  "change",
  handleCharacterOptionChange,
);
elements.generateButton.addEventListener("click", handleGenerateRequest);

/*Start The Application */
initializeApp();
