function repeatLetters(word, number) {
  if (typeof word !== "string" || !Number.isInteger(number) || number <1 ) {
    throw new Error("Invalid input");
  }
    let result = "";
 for(let i =0 ; i < word.length ; i++)
  {

    result += word[i].repeat(number);
  }
    return result;
}
