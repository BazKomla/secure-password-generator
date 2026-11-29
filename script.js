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

/*Character Set Definitions */

const CHARACTER_SETS = Object.freeze({
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?",
});

/*Ambiguous Characters */

const AMBIGUOUS_CHARACTERS = "O0Il1";

/*Application State */

const settings = {
  ...DEFAULT_SETTINGS,
};

// Store the currently generated password temporarily in memory
let generatedPassword = "";

let copyOperationId = 0;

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

  // Clear the previously generated password
  generatedPassword = "";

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
      isValid: false,
      message: "Please enable at least one character category.",
    };
  }

  //The confirmation has passed validation
  return {
    isValid: true,
    message: "",
  };
}

/*Remove Ambiguous Character */

function removeAmbiguousCharacters(characters) {
  return characters
    .split("")
    .filter((characters) => !AMBIGUOUS_CHARACTERS.includes(characters))
    .join("");
}

/*Build Available Character Pools */

function buildCharacterPools() {
  const pools = [];

  //Uppercase character pool
  if (settings.includeUppercase) {
    let characters = CHARACTER_SETS.uppercase;

    if (settings.excludeAmbiguous) {
      characters = removeAmbiguousCharacters(characters);
    }

    pools.push({
      name: "uppercase",
      characters,
    });
  }

  //lowercase character pool
  if (settings.includeLowercase) {
    let characters = CHARACTER_SETS.lowercase;

    if (settings.excludeAmbiguous) {
      characters = removeAmbiguousCharacters(characters);
    }

    pools.push({
      name: "lowercase",
      characters,
    });
  }

  //Numeric character pool
  if (settings.includeNumbers) {
    let characters = CHARACTER_SETS.numbers;

    if (settings.excludeAmbiguous) {
      characters = removeAmbiguousCharacters(characters);
    }

    pools.push({
      name: "numbers",
      characters,
    });
  }

  //Symbol character pool
  if (settings.includeSymbols) {
    const characters = CHARACTER_SETS.symbols;

    pools.push({
      name: "symbols",
      characters,
    });
  }

  return pools;
}

/*Cryptographically Secure Random Selection  */

function getSecureRandomIndex(maxExclusive) {
  //Validate the requested range
  if (
    !Number.isInteger(maxExclusive) ||
    maxExclusive < 1 ||
    maxExclusive > 256
  ) {
    throw new RangeError(
      "The random index limit must be an integer between 1 and 256.",
    );
  }

  //Check wether secure random generation is available
  if (
    typeof crypto === "undefined" ||
    typeof crypto.getRandomValues !== "function"
  ) {
    throw new Error(
      "Secure random number generation is unavailable in this browser.",
    );
  }

  //Calculate the largest acceptable range
  const limit = Math.floor(256 / maxExclusive) * maxExclusive;

  //Create a one-byte array
  const randomValues = new Uint8Array(1);

  //Keep generating bytes until an acceptable value is found
  while (true) {
    try {
      crypto.getRandomValues(randomValues);
    } catch {
      throw new Error("Secure random number generation failed.");
    }

    const randomByte = randomValues[0];

    // Reject values that would introduce modulo bias
    if (randomByte >= limit) {
      continue;
    }

    // Return an unbiased random index
    return randomByte % maxExclusive;
  }
}

/*Select Guaranteed Characters */

function selectGuaranteedCharacters(characterPools) {
  return characterPools.map((characterPool) => {
    const characters = characterPool.characters;

    const randomIndex = getSecureRandomIndex(characters.length);

    return characters[randomIndex];
  });
}

/*Build a Combined Character Pool */

function buildCombinedCharacterPool(characterPools) {
  return characterPools
    .map((characterPool) => characterPool.characters)
    .join("");
}

/* Fill Remaining Password Positions */

function fillRemainingCharacters(
  guaranteedCharacters,
  combinedCharacterPool,
  passwordLength,
) {
  const remainingCount = passwordLength - guaranteedCharacters.length;

  const passwordCharacters = [...guaranteedCharacters];

  for (let i = 0; i < remainingCount; i++) {
    const randomIndex = getSecureRandomIndex(combinedCharacterPool.length);

    const selectedCharacter = combinedCharacterPool[randomIndex];

    passwordCharacters.push(selectedCharacter);
  }

  return passwordCharacters;
}

/* Cryptographically Secure Fisher-Yates Shuffle */

function shufflePasswordCharacters(passwordCharacters) {
  const shuffledCharacters = [...passwordCharacters];

  for (let i = shuffledCharacters.length - 1; i > 0; i--) {
    const randomIndex = getSecureRandomIndex(i + 1);

    [shuffledCharacters[i], shuffledCharacters[randomIndex]] = [
      shuffledCharacters[randomIndex],
      shuffledCharacters[i],
    ];
  }

  return shuffledCharacters;
}

/*Assemble The Final Password  */

function generatePassword(passwordLength, characterPools) {
  //Select one character from every enabled category
  const guaranteedCharacters = selectGuaranteedCharacters(characterPools);

  //Combine all available characters into one pool
  const combinedCharacterPool = buildCombinedCharacterPool(characterPools);

  //Fill the remaining password positions
  const passwordCharacters = fillRemainingCharacters(
    guaranteedCharacters,
    combinedCharacterPool,
    passwordLength,
  );

  //Randomize the arrangement of all characters
  const shuffledCharacters = shufflePasswordCharacters(passwordCharacters);

  //Convert the shuffled character array into a string
  return shuffledCharacters.join("");
}

/* Verify Generated Password Requirements */

function verifyGeneratedPassword(password, passwordLength, characterPools) {
  // Confirm that the generated password is a string
  const isPasswordString = typeof password === "string";

  if (!isPasswordString) {
    return {
      isValid: false,
      hasCorrectLength: false,
      containsOnlyPermittedCharacters: false,
      includesEveryEnabledCategory: false,
    };
  }

  // Convert the password into an array of characters
  const passwordCharacters = [...password];

  // Verify the exact password length
  const hasCorrectLength = password.length === passwordLength;

  // Verify that every character belongs to an enabled pool
  const containsOnlyPermittedCharacters = passwordCharacters.every(
    (character) =>
      characterPools.some((pool) => pool.characters.includes(character)),
  );

  // Verify that every enabled category is represented
  const includesEveryEnabledCategory = characterPools.every((pool) =>
    passwordCharacters.some((character) => pool.characters.includes(character)),
  );

  // Determine whether all requirements have been satisfied
  const isValid =
    hasCorrectLength &&
    containsOnlyPermittedCharacters &&
    includesEveryEnabledCategory;

  return {
    isValid,
    hasCorrectLength,
    containsOnlyPermittedCharacters,
    includesEveryEnabledCategory,
  };
}

/*Display validation feedback */

function clearFeedback() {
  elements.statusMessage.textContent = "";
  elements.errorMessage.textContent = "";
}

/*Invalidate Previously Generated Password */

function invalidateGeneratedPassword() {
  // Invalidate any pending clipboard operation
  copyOperationId++;

  // Remove the previous password from application memory
  generatedPassword = "";

  // Restore the password output placeholder
  elements.passwordOutput.textContent = "Your password will appear here";

  // Reset the displayed character count
  elements.characterCount.textContent = "0 characters";

  // Disable both copy buttons
  elements.inlineCopyButton.disabled = true;
  elements.copyButton.disabled = true;
}

function handleGenerateRequest() {
  // Read the latest settings from the interface
  updateSettingsFromControls();

  // Remove feedback from any previous attempt
  clearFeedback();

  // Invalidate any pending clipboard operation
  copyOperationId++;

  // Clear the previous generated password
  generatedPassword = "";

  // Disable copy buttons until a new password is verified
  elements.inlineCopyButton.disabled = true;
  elements.copyButton.disabled = true;

  // Clear the previous password before starting a new attempt
  elements.passwordOutput.textContent = "Your password will appear here";
  elements.characterCount.textContent = "0 characters";

  // Validate the current configuration
  const validation = validateSettings();

  if (!validation.isValid) {
    elements.errorMessage.textContent = validation.message;
    return;
  }

  try {
    // Build the available character pools
    const characterPools = buildCharacterPools();

    // Generate a password using the requested length
    const password = generatePassword(settings.length, characterPools);

    // Verify that the generated password meets all requirements
    const verification = verifyGeneratedPassword(
      password,
      settings.length,
      characterPools,
    );

    // Stop if the generated password fails verification
    if (!verification.isValid) {
      throw new Error("Generated password verification failed.");
    }

    // Display the verified password
    elements.passwordOutput.textContent = password;

    // Store the verified password temporarily in memory
    generatedPassword = password;

    // Enable both copy buttons
    elements.inlineCopyButton.disabled = false;
    elements.copyButton.disabled = false;

    // Display the generated password length
    elements.characterCount.textContent = `${password.length} characters`;

    // Inform the user that generation was successful
    elements.statusMessage.textContent =
      "Your secure password has been generated.";
  } catch (error) {
    // Display a general error without exposing technical details
    elements.errorMessage.textContent =
      "Unable to generate a secure password. Please try again.";
  }
}
/*Copy Generated Password to Clipboard */
async function copyPassword() {
  // Assign a unique identifier to this copy operation
  const currentCopyOperationId = ++copyOperationId;

  // Clear feedback from any previous action
  clearFeedback();

  // Confirm that a generated password exists
  if (!generatedPassword) {
    elements.errorMessage.textContent =
      "Please generate a password before copying.";
    return;
  }

  // Check whether the browser supports clipboard access
  if (
    !navigator.clipboard ||
    typeof navigator.clipboard.writeText !== "function"
  ) {
    elements.errorMessage.textContent =
      "Clipboard access is unavailable in this browser.";
    return;
  }

  // Preserve the password associated with this operation
  const passwordToCopy = generatedPassword;

  try {
    // Copy the generated password to the clipboard
    await navigator.clipboard.writeText(passwordToCopy);

    // Ignore feedback from an outdated copy operation
    if (currentCopyOperationId !== copyOperationId) {
      return;
    }

    // Confirm that copying was successful
    elements.statusMessage.textContent = "Password copied to clipboard.";
  } catch {
    // Ignore errors from an outdated copy operation
    if (currentCopyOperationId !== copyOperationId) {
      return;
    }

    // Handle clipboard failures without exposing technical details
    elements.errorMessage.textContent =
      "Unable to copy the password. Please try again.";
  }
}

/*Handle Settings Changes */

/*Handle Application Reset */

function handleResetRequest() {
  // Restore the default password length
  elements.passwordLength.value = DEFAULT_SETTINGS.length;

  // Restore default character selections
  elements.includeUppercase.checked = DEFAULT_SETTINGS.includeUppercase;
  elements.includeLowercase.checked = DEFAULT_SETTINGS.includeLowercase;
  elements.includeNumbers.checked = DEFAULT_SETTINGS.includeNumbers;
  elements.includeSymbols.checked = DEFAULT_SETTINGS.includeSymbols;
  elements.excludeAmbiguous.checked = DEFAULT_SETTINGS.excludeAmbiguous;

  // Update the displayed password length
  elements.lengthValue.textContent = DEFAULT_SETTINGS.length;

  // Synchronize application state with the restored interface
  updateSettingsFromControls();

  // Remove the previously generated password
  invalidateGeneratedPassword();

  // Clear previous feedback messages
  clearFeedback();
}

function handleCharacterOptionChange() {
  // Synchronize application settings with the interface
  updateSettingsFromControls();

  // Invalidate the previously generated password
  invalidateGeneratedPassword();

  // Remove previous feedback messages
  clearFeedback();
}

/*Update the Password Length Display */

function handleLengthChange() {
  // Synchronize application settings with the interface
  updateSettingsFromControls();

  // Update the displayed password length
  elements.lengthValue.textContent = settings.length;

  // Invalidate the previously generated password
  invalidateGeneratedPassword();

  // Remove previous feedback messages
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

// Restore the application's default configuration
elements.resetButton.addEventListener("click", handleResetRequest);

// Copy the generated password using either copy button
elements.inlineCopyButton.addEventListener("click", copyPassword);
elements.copyButton.addEventListener("click", copyPassword);

/*Start The Application */
initializeApp();
