function desabilitarOptions(nomeQuestao) {
  let options = document.getElementsByName(nomeQuestao);
  options.forEach((option) => {
    if (!option.checked) option.disabled = true;
  });
}

function playSound() {
  let clickSound = document.getElementById("selecionaSom");
  clickSound.play();
}

function submitQuiz() {
  const respostasCorretas = {
    q1: "B", // 1992
    q2: "A", // Santos
    q3: "C", // 67'
    q4: "B", // 10
    q5: "D", // Brasil
    q6: "B", // 2017
    q7: "C", // "Eu vou, mas eu volto..."
    q8: "A", // 2
    q9: "A", // Barcelona
    q10: "A", // narração completa
  };

  let form = document.getElementById("quiz-form");
  let pontos = 0;

  for (let key in respostasCorretas) {
    let resposta = form.elements[key].value;
    if (resposta === respostasCorretas[key]) pontos++;
  }

  const result = document.getElementById("result");

  if (pontos <= 3) {
    result.innerHTML = `Você acertou ${pontos}/10. Precisa melhorar!`;
    document.getElementById("perdeuSom").play();
  } else if (pontos <= 7) {
    result.innerHTML = `Você acertou ${pontos}/10. Boa tentativa!`;
    document.getElementById("perdeuSom").play();
  } else if (pontos < 10) {
    result.innerHTML = `Você acertou ${pontos}/10. Muito bem!`;
    document.getElementById("venceuSom").play();
  } else {
    result.innerHTML = `Parabéns! Você acertou todas as questões!`;
    document.getElementById("venceuSom").play();
  }

  document.getElementById("submitQuizId").disabled = true;
  document.getElementById("reset-button").disabled = false;
}

function resetQuiz() {
  let form = document.getElementById("quiz-form");
  form.reset();

  let options = form.querySelectorAll("input[type=radio]");
  options.forEach((option) => {
    option.disabled = false;
  });

  document.getElementById("result").innerHTML = "";

  document.getElementById("reset-button").disabled = true;
  document.getElementById("submitQuizId").disabled = false;
}
