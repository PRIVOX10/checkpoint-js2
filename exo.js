// --- String functions ---

function reverseString(str) {
  var reversed = "";
  for (var i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

function countCharacters(str) {
  return str.length;
}

function capitalizeWords(sentence) {
  var wordsArray = sentence.split(" ");
  var finalSentence = "";

  for (var i = 0; i < wordsArray.length; i++) {
    var word = wordsArray[i];
    var firstLetter = word.charAt(0).toUpperCase();
    var rest = word.slice(1);
    finalSentence += firstLetter + rest + " ";
  }

  return finalSentence.trim();
}

// --- Array functions ---

function findMax(numbers) {
  var maxValue = numbers[0];
  for (var i = 1; i < numbers.length; i++) {
    if (numbers[i] > maxValue) {
      maxValue = numbers[i];
    }
  }
  return maxValue;
}

function findMin(numbers) {
  var minValue = numbers[0];
  for (var i = 1; i < numbers.length; i++) {
    if (numbers[i] < minValue) {
      minValue = numbers[i];
    }
  }
  return minValue;
}

function sumArray(numbers) {
  var total = 0;
  for (var i = 0; i < numbers.length; i++) {
    total = total + numbers[i];
  }
  return total;
}

function filterArray(numbers, condition) {
  var filtered = [];
  for (var i = 0; i < numbers.length; i++) {
    if (condition(numbers[i])) {
      filtered.push(numbers[i]);
    }
  }
  return filtered;
}

// --- Math functions ---

function factorial(n) {
  var product = 1;
  for (var i = 2; i <= n; i++) {
    product = product * i;
  }
  return product;
}

function isPrime(n) {
  if (n < 2) {
    return false;
  }
  for (var divisor = 2; divisor < n; divisor++) {
    if (n % divisor === 0) {
      return false;
    }
  }
  return true;
}

function fibonacci(termsCount) {
  var fibArray = [0, 1];
  for (var i = 2; i < termsCount; i++) {
    var nextTerm = fibArray[i - 1] + fibArray[i - 2];
    fibArray.push(nextTerm);
  }
  return fibArray.slice(0, termsCount);
}
