
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Gamepad2,
  Trophy,
  Brain,
  Film,
  Timer,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  CheckCircle,
  XCircle,
  Zap,
  Star,
  Lightbulb,
  Crown,
  Target,
  Home,
} from "lucide-react";

import "./GameZone.css";

/* =====================================
   GAME 01 — SRK TRIVIA
===================================== */

const quizQuestions = [
  {
    question: "Which television series marked one of Shah Rukh Khan's earliest major acting appearances?",
    options: ["Circus", "Fauji", "Wagle Ki Duniya", "Byomkesh Bakshi"],
    answer: "Fauji",
  },
  {
    question: "Which film marked Shah Rukh Khan's Bollywood film debut?",
    options: ["Raju Ban Gaya Gentleman", "Chamatkar", "Deewana", "Dil Aashna Hai"],
    answer: "Deewana",
  },
  {
    question: "What is Shah Rukh Khan's character name in Dilwale Dulhania Le Jayenge?",
    options: ["Rahul Khanna", "Raj Malhotra", "Raj Aryan", "Vikram"],
    answer: "Raj Malhotra",
  },
  {
    question: "In Swades, what profession does Mohan Bhargava pursue?",
    options: ["Army Officer", "Doctor", "NASA Project Manager", "Journalist"],
    answer: "NASA Project Manager",
  },
  {
    question: "Who directed the critically acclaimed film Chak De! India?",
    options: ["Ashutosh Gowariker", "Shimit Amin", "Farah Khan", "Karan Johar"],
    answer: "Shimit Amin",
  },
  {
    question: "Which character does Shah Rukh Khan portray in Kal Ho Naa Ho?",
    options: ["Aman Mathur", "Rohit Patel", "Rahul Khanna", "Aman Mehra"],
    answer: "Aman Mathur",
  },
  {
    question: "What is the name of Shah Rukh Khan's character in My Name Is Khan?",
    options: ["Rizwan Khan", "Raees Alam", "Kabir Khan", "Mohan Bhargava"],
    answer: "Rizwan Khan",
  },
  {
    question: "In the 2006 film Don, which two identities does Shah Rukh Khan portray?",
    options: ["Don and Vijay", "Don and Roma", "Vijay and Jasjit", "Don and Malik"],
    answer: "Don and Vijay",
  },
  {
    question: "Who directed the 2002 historical drama Devdas?",
    options: ["Sanjay Leela Bhansali", "Yash Chopra", "Subhash Ghai", "Mani Ratnam"],
    answer: "Sanjay Leela Bhansali",
  },
  {
    question: "Which filmmaker directed Shah Rukh Khan's Jawan?",
    options: ["Siddharth Anand", "Atlee", "Rajkumar Hirani", "Farah Khan"],
    answer: "Atlee",
  },
];

/* =====================================
   GAME 02 — GUESS THE MOVIE
===================================== */

const moviePuzzles = [
  {
    emoji: "🚂 ❤️ 🇮🇳",
    hint: "A young man travels across India and rediscovers his connection with his homeland.",
    options: ["Swades", "Veer-Zaara", "Chennai Express", "Jab Harry Met Sejal"],
    answer: "Swades",
  },
  {
    emoji: "🏑 🇮🇳 🏆",
    hint: "A disgraced former captain returns to lead a national women's team towards glory.",
    options: ["Chak De! India", "Iqbal", "Lagaan", "Dhan Dhana Dhan Goal"],
    answer: "Chak De! India",
  },
  {
    emoji: "🎭 🔥 🕺",
    hint: "A junior artist becomes entangled in a story of reincarnation, revenge and stardom.",
    options: ["Om Shanti Om", "Billu", "Fan", "Duplicate"],
    answer: "Om Shanti Om",
  },
  {
    emoji: "🏔️ 💌 ❤️",
    hint: "A cross-border romance unfolds through letters, sacrifice and a decades-long wait.",
    options: ["Veer-Zaara", "Dil Se..", "Pardes", "Mohabbatein"],
    answer: "Veer-Zaara",
  },
  {
    emoji: "👨‍👩‍👦 🏡 💔",
    hint: "A family drama explores separation, tradition and the meaning of coming home.",
    options: [
      "Kabhi Khushi Kabhie Gham",
      "Kal Ho Naa Ho",
      "Kabhi Alvida Naa Kehna",
      "Hum Tumhare Hain Sanam",
    ],
    answer: "Kabhi Khushi Kabhie Gham",
  },
  {
    emoji: "🎮 🤖 ⚡",
    hint: "A digital antagonist escapes a virtual world and threatens the real one.",
    options: ["Ra.One", "Krrish", "Robot", "Happy New Year"],
    answer: "Ra.One",
  },
  {
    emoji: "🕵️ 🏦 💎",
    hint: "An international criminal mastermind plans an elaborate heist across Europe.",
    options: ["Don 2", "Pathaan", "Jawan", "Raees"],
    answer: "Don 2",
  },
  {
    emoji: "👨‍🦽 ✈️ 🌍",
    hint: "A man living with a rare condition embarks on a journey to meet the woman he loves.",
    options: ["My Name Is Khan", "Zero", "Swades", "Fan"],
    answer: "My Name Is Khan",
  },
  {
    emoji: "🧔 🪞 ⭐",
    hint: "An obsessive fan's admiration for a superstar turns into a dangerous fixation.",
    options: ["Fan", "Billu", "Duplicate", "Baazigar"],
    answer: "Fan",
  },
  {
    emoji: "🚂 💃 ❤️",
    hint: "A journey on a train connects a businessman with a spirited young woman from Tamil Nadu.",
    options: ["Chennai Express", "Dil Se..", "Jab Harry Met Sejal", "Raees"],
    answer: "Chennai Express",
  },
];

/* =====================================
   GAME 03 — SPEED ROUND
===================================== */

const challengeQuestions = [
  {
    question: "Which production company was co-founded by Shah Rukh Khan and Gauri Khan?",
    options: ["Red Chillies Entertainment", "Dharma Productions", "Yash Raj Films", "Excel Entertainment"],
    answer: "Red Chillies Entertainment",
  },
  {
    question: "Who directed the romantic drama Veer-Zaara?",
    options: ["Aditya Chopra", "Yash Chopra", "Karan Johar", "Sanjay Leela Bhansali"],
    answer: "Yash Chopra",
  },
  {
    question: "What is the superhero alter ego of Shah Rukh Khan's character in Ra.One?",
    options: ["G.One", "Ra.One", "Krrish", "Robot"],
    answer: "G.One",
  },
  {
    question: "Which film features Shah Rukh Khan as a man named Bauua Singh?",
    options: ["Zero", "Fan", "Jab Harry Met Sejal", "Raees"],
    answer: "Zero",
  },
  {
    question: "Who directed the 2007 reincarnation drama Om Shanti Om?",
    options: ["Farah Khan", "Zoya Akhtar", "Gauri Shinde", "Kiran Rao"],
    answer: "Farah Khan",
  },
  {
    question: "Which film features Shah Rukh Khan as a hockey coach named Kabir Khan?",
    options: ["Chak De! India", "Darr", "Swades", "Jawan"],
    answer: "Chak De! India",
  },
  {
    question: "What is Shah Rukh Khan's character name in Raees?",
    options: ["Raees Alam", "Samar", "Vijay", "Charlie"],
    answer: "Raees Alam",
  },
  {
    question: "Which filmmaker directed the 2023 film Dunki?",
    options: ["Rajkumar Hirani", "Atlee", "Siddharth Anand", "Imtiaz Ali"],
    answer: "Rajkumar Hirani",
  },
  {
    question: "In Kabhi Khushi Kabhie Gham, what is Rahul's relationship to Yash Raichand?",
    options: ["Adopted son", "Younger brother", "Nephew", "Business partner"],
    answer: "Adopted son",
  },
  {
    question: "Which director collaborated with Shah Rukh Khan on Pathaan?",
    options: ["Siddharth Anand", "Atlee", "Farah Khan", "Anand L. Rai"],
    answer: "Siddharth Anand",
  },
];

/* =====================================
   GAME CARD DATA
===================================== */

const games = [
  {
    id: "quiz",
    number: "01",
    title: "SRK TRIVIA",
    description:
      "Test your knowledge of iconic characters, films, directors and cinematic milestones.",
    icon: Brain,
    label: "FILM KNOWLEDGE",
    count: "10 QUESTIONS",
  },
  {
    id: "movie",
    number: "02",
    title: "GUESS THE MOVIE",
    description:
      "Decode iconic movie titles through visual clues and cinematic hints.",
    icon: Film,
    label: "MOVIE PUZZLE",
    count: "10 PUZZLES",
  },
  {
    id: "challenge",
    number: "03",
    title: "SPEED ROUND",
    description:
      "Take on 10 rapid-fire questions and prove your knowledge against the clock.",
    icon: Zap,
    label: "60-SECOND MODE",
    count: "60 SECONDS",
  },
];

function GameZone() {
  const [activeGame, setActiveGame] = useState(null);

  // QUIZ STATE
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [quizFinished, setQuizFinished] = useState(false);

  // MOVIE PUZZLE STATE
  const [movieIndex, setMovieIndex] = useState(0);
  const [movieScore, setMovieScore] = useState(0);
  const [movieAnswer, setMovieAnswer] = useState(null);
  const [hintVisible, setHintVisible] = useState(false);
  const [movieFinished, setMovieFinished] = useState(false);

  // SPEED CHALLENGE STATE
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [challengeScore, setChallengeScore] = useState(0);
  const [challengeTime, setChallengeTime] = useState(60);
  const [challengeActive, setChallengeActive] = useState(false);
  const [challengeFinished, setChallengeFinished] = useState(false);

  // PERSONAL BEST SCORES
  const [bestScores, setBestScores] = useState({
    quiz: 0,
    movie: 0,
    challenge: 0,
  });

  const updateBestScore = (game, score) => {
    setBestScores((previous) => ({
      ...previous,
      [game]: Math.max(previous[game], score),
    }));
  };

  /* =====================================
     START GAME
  ===================================== */

  const startGame = (game) => {
    setActiveGame(game);

    if (game === "quiz") {
      setQuizIndex(0);
      setQuizScore(0);
      setQuizAnswer(null);
      setQuizFinished(false);
    }

    if (game === "movie") {
      setMovieIndex(0);
      setMovieScore(0);
      setMovieAnswer(null);
      setHintVisible(false);
      setMovieFinished(false);
    }

    if (game === "challenge") {
      setChallengeIndex(0);
      setChallengeScore(0);
      setChallengeTime(60);
      setChallengeFinished(false);
      setChallengeActive(true);
    }
  };

  const backToArena = () => {
    setActiveGame(null);
    setChallengeActive(false);
  };

  /* =====================================
     SPEED CHALLENGE TIMER
  ===================================== */

  useEffect(() => {
    if (!challengeActive) return;

    if (challengeTime <= 0) {
      setChallengeActive(false);
      setChallengeFinished(true);
      updateBestScore("challenge", challengeScore);
      return;
    }

    const timer = setTimeout(() => {
      setChallengeTime((previous) => previous - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [challengeActive, challengeTime, challengeScore]);

  /* =====================================
     QUIZ ANSWERS
  ===================================== */

  const handleQuizAnswer = (option) => {
    if (quizAnswer !== null) return;

    setQuizAnswer(option);

    if (option === quizQuestions[quizIndex].answer) {
      setQuizScore((previous) => previous + 1);
    }
  };

  const nextQuizQuestion = () => {
    if (quizIndex + 1 < quizQuestions.length) {
      setQuizIndex((previous) => previous + 1);
      setQuizAnswer(null);
    } else {
      setQuizFinished(true);
      updateBestScore("quiz", quizScore);
    }
  };

  /* =====================================
     MOVIE PUZZLE ANSWERS
  ===================================== */

  const handleMovieAnswer = (option) => {
    if (movieAnswer !== null) return;

    setMovieAnswer(option);

    if (option === moviePuzzles[movieIndex].answer) {
      setMovieScore((previous) => previous + 1);
    }
  };

  const nextMovieQuestion = () => {
    if (movieIndex + 1 < moviePuzzles.length) {
      setMovieIndex((previous) => previous + 1);
      setMovieAnswer(null);
      setHintVisible(false);
    } else {
      setMovieFinished(true);
      updateBestScore("movie", movieScore);
    }
  };

  /* =====================================
     SPEED CHALLENGE ANSWERS
  ===================================== */

  const handleChallengeAnswer = (option) => {
    if (!challengeActive) return;

    const current = challengeQuestions[challengeIndex];

    if (!current) return;

    const isCorrect = option === current.answer;

    const nextScore = challengeScore + (isCorrect ? 1 : 0);
    const nextIndex = challengeIndex + 1;

    setChallengeScore(nextScore);
    setChallengeIndex(nextIndex);

    if (nextIndex >= challengeQuestions.length) {
      setChallengeActive(false);
      setChallengeFinished(true);
      updateBestScore("challenge", nextScore);
    }
  };

  /* =====================================
     CURRENT QUESTIONS
  ===================================== */

  const currentQuiz = quizQuestions[quizIndex];
  const currentMovie = moviePuzzles[movieIndex];
  const currentChallenge = challengeQuestions[challengeIndex];

  /* =====================================
     REUSABLE ANSWER OPTIONS
  ===================================== */

  const renderOptions = (options, selected, answer, onSelect) => (
    <div className="arena-options">
      {options.map((option, index) => {
        const isCorrect = option === answer;
        const isSelected = selected === option;

        let className = "arena-option";

        if (selected !== null && isCorrect) {
          className += " correct";
        }

        if (isSelected && !isCorrect) {
          className += " incorrect";
        }

        return (
          <button
            key={option}
            className={className}
            onClick={() => onSelect(option)}
            disabled={selected !== null}
          >
            <span className="option-letter">
              {String.fromCharCode(65 + index)}
            </span>

            <span className="option-text">{option}</span>

            {selected !== null && isCorrect && (
              <CheckCircle size={18} />
            )}

            {isSelected && !isCorrect && (
              <XCircle size={18} />
            )}
          </button>
        );
      })}
    </div>
  );

  /* =====================================
     RESULT SCREEN
  ===================================== */

  const renderResult = (score, total, title, onReplay) => (
    <motion.div
      className="arena-result"
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
    >
      <div className="result-trophy">
        <Trophy size={44} />
      </div>

      <span className="result-eyebrow">
        CHALLENGE COMPLETED
      </span>

      <h3>{title}</h3>

      <div className="result-score">
        <strong>{score}</strong>
        <span>/ {total}</span>
      </div>

      <p>
        {score === total && total > 0
          ? "PERFECT SCORE. YOU KNOW YOUR CINEMA."
          : score >= total / 2
          ? "IMPRESSIVE PERFORMANCE. THE SHOW GOES ON."
          : "EVERY FILM IS ANOTHER CHANCE TO IMPROVE. TRY AGAIN."}
      </p>

      <div className="result-actions">
        <button
          className="arena-primary-btn"
          onClick={onReplay}
        >
          <RotateCcw size={17} />
          PLAY AGAIN
        </button>

        <button
          className="arena-secondary-btn"
          onClick={backToArena}
        >
          <Home size={17} />
          ARENA HOME
        </button>
      </div>
    </motion.div>
  );

  /* =====================================
     MAIN RENDER
  ===================================== */

  return (
    <section className="game-zone section-padding" id="game-zone">
      <div className="game-container">

        {/* SECTION HEADING */}

        <motion.div
          className="game-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">
            <Gamepad2 size={17} />
            KING | THE FAN ARENA
          </span>

          <h2>
            THE <span>KINGDOM ARENA</span>
          </h2>

          <p>
            Test your knowledge of Shah Rukh Khan's filmography.
            Take on movie puzzles, trivia and a race against time.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!activeGame ? (
            <motion.div
              key="home"
              className="arena-home"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >

              {/* WELCOME PANEL */}

              <div className="arena-welcome">
                <div className="arena-welcome-icon">
                  <Crown size={34} />
                </div>

                <div>
                  <span>WELCOME TO THE FAN ARENA</span>

                  <h3>THE SPOTLIGHT IS YOURS.</h3>

                  <p>
                    Choose a game mode, put your film knowledge
                    to the test and set your personal high score.
                  </p>
                </div>
              </div>

              {/* ARENA STATISTICS */}

              <div className="arena-stats">
                <div className="arena-stat">
                  <Trophy size={20} />

                  <div>
                    <strong>
                      {bestScores.quiz +
                        bestScores.movie +
                        bestScores.challenge}
                    </strong>

                    <span>TOTAL BEST POINTS</span>
                  </div>
                </div>

                <div className="arena-stat">
                  <Target size={20} />

                  <div>
                    <strong>03</strong>
                    <span>GAME MODES</span>
                  </div>
                </div>

                <div className="arena-stat">
                  <Star size={20} />

                  <div>
                    <strong>
                      {Math.max(
                        bestScores.quiz,
                        bestScores.movie,
                        bestScores.challenge
                      )}
                    </strong>

                    <span>PERSONAL BEST</span>
                  </div>
                </div>
              </div>

              {/* GAME CARDS */}

              <div className="arena-game-grid">
                {games.map((game, index) => {
                  const Icon = game.icon;
                  const best = bestScores[game.id];

                  return (
                    <motion.button
                      key={game.id}
                      className="arena-game-card"
                      onClick={() => startGame(game.id)}
                      whileHover={{ y: -7 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, y: 25 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="game-card-top">
                        <span>{game.number}</span>

                        <span className="game-card-label">
                          {game.label}
                        </span>
                      </div>

                      <div className="game-card-icon">
                        <Icon size={31} />
                      </div>

                      <h3>{game.title}</h3>

                      <p>{game.description}</p>

                      <div className="game-card-footer">
                        <span>
                          BEST: {best} <small>• {game.count}</small>
                        </span>

                        <span className="game-play-link">
                          PLAY NOW <ArrowRight size={16} />
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* ARENA FOOTER */}

              <div className="arena-note">
                <Zap size={17} />

                <span>
                  THREE GAME MODES. THIRTY QUESTIONS. YOUR CHALLENGE.
                </span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={activeGame}
              className="arena-play-area"
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >

              <button
                className="arena-back-btn"
                onClick={backToArena}
              >
                <ArrowLeft size={17} />
                BACK TO ARENA
              </button>

              {/* =====================================
                  GAME 01 — SRK TRIVIA
              ===================================== */}

              {activeGame === "quiz" && (
                <div className="arena-panel">
                  <div className="arena-panel-header">
                    <span>
                      <Brain size={18} />
                      SRK TRIVIA
                    </span>

                    <strong>
                      {quizIndex + 1} / {quizQuestions.length}
                    </strong>
                  </div>

                  {!quizFinished ? (
                    <>
                      <div className="arena-progress">
                        <div
                          style={{
                            width: `${
                              ((quizIndex + 1) / quizQuestions.length) * 100
                            }%`,
                          }}
                        />
                      </div>

                      <div className="arena-question">
                        <span>
                          QUESTION {String(quizIndex + 1).padStart(2, "0")}
                        </span>

                        <h3>{currentQuiz.question}</h3>
                      </div>

                      {renderOptions(
                        currentQuiz.options,
                        quizAnswer,
                        currentQuiz.answer,
                        handleQuizAnswer
                      )}

                      {quizAnswer !== null && (
                        <div className="arena-feedback">
                          {quizAnswer === currentQuiz.answer
                            ? "CORRECT ANSWER! +1 POINT"
                            : `CORRECT ANSWER: ${currentQuiz.answer}`}
                        </div>
                      )}

                      {quizAnswer !== null && (
                        <button
                          className="arena-primary-btn arena-next-btn"
                          onClick={nextQuizQuestion}
                        >
                          {quizIndex === quizQuestions.length - 1
                            ? "VIEW RESULTS"
                            : "NEXT QUESTION"}

                          <ArrowRight size={17} />
                        </button>
                      )}
                    </>
                  ) : (
                    renderResult(
                      quizScore,
                      quizQuestions.length,
                      "SRK TRIVIA",
                      () => startGame("quiz")
                    )
                  )}
                </div>
              )}

              {/* =====================================
                  GAME 02 — GUESS THE MOVIE
              ===================================== */}

              {activeGame === "movie" && (
                <div className="arena-panel">
                  <div className="arena-panel-header">
                    <span>
                      <Film size={18} />
                      GUESS THE MOVIE
                    </span>

                    <strong>
                      {movieIndex + 1} / {moviePuzzles.length}
                    </strong>
                  </div>

                  {!movieFinished ? (
                    <>
                      <div className="arena-progress">
                        <div
                          style={{
                            width: `${
                              ((movieIndex + 1) / moviePuzzles.length) * 100
                            }%`,
                          }}
                        />
                      </div>

                      <div className="movie-puzzle">
                        <span>DECODE THE MOVIE</span>

                        <div className="movie-emoji">
                          {currentMovie.emoji}
                        </div>

                        <button
                          className="hint-btn"
                          onClick={() =>
                            setHintVisible((previous) => !previous)
                          }
                        >
                          <Lightbulb size={17} />

                          {hintVisible ? "HIDE HINT" : "REVEAL HINT"}
                        </button>

                        <AnimatePresence>
                          {hintVisible && (
                            <motion.p
                              className="movie-hint"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                            >
                              {currentMovie.hint}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      {renderOptions(
                        currentMovie.options,
                        movieAnswer,
                        currentMovie.answer,
                        handleMovieAnswer
                      )}

                      {movieAnswer !== null && (
                        <div className="arena-feedback">
                          {movieAnswer === currentMovie.answer
                            ? "YOU GOT IT! +1 POINT"
                            : `THE ANSWER IS: ${currentMovie.answer}`}
                        </div>
                      )}

                      {movieAnswer !== null && (
                        <button
                          className="arena-primary-btn arena-next-btn"
                          onClick={nextMovieQuestion}
                        >
                          {movieIndex === moviePuzzles.length - 1
                            ? "VIEW RESULTS"
                            : "NEXT PUZZLE"}

                          <ArrowRight size={17} />
                        </button>
                      )}
                    </>
                  ) : (
                    renderResult(
                      movieScore,
                      moviePuzzles.length,
                      "MOVIE MASTER",
                      () => startGame("movie")
                    )
                  )}
                </div>
              )}

              {/* =====================================
                  GAME 03 — SPEED ROUND
              ===================================== */}

              {activeGame === "challenge" && (
                <div className="arena-panel">
                  <div className="arena-panel-header">
                    <span>
                      <Zap size={18} />
                      SPEED ROUND
                    </span>

                    <strong
                      className={
                        challengeTime <= 10 ? "timer-danger" : ""
                      }
                    >
                      <Timer size={16} />
                      {challengeTime}s
                    </strong>
                  </div>

                  {!challengeFinished ? (
                    <>
                      <div className="challenge-live-stats">
                        <div>
                          <span>YOUR SCORE</span>
                          <strong>{challengeScore}</strong>
                        </div>

                        <div>
                          <span>QUESTION</span>
                          <strong>
                            {Math.min(
                              challengeIndex + 1,
                              challengeQuestions.length
                            )}/{challengeQuestions.length}
                          </strong>
                        </div>
                      </div>

                      <div className="arena-progress challenge-progress">
                        <div
                          style={{
                            width: `${(challengeTime / 60) * 100}%`,
                          }}
                        />
                      </div>

                      <div className="arena-question">
                        <span>QUICK FIRE QUESTION</span>

                        <h3>{currentChallenge?.question}</h3>
                      </div>

                      {currentChallenge && renderOptions(
                        currentChallenge.options,
                        null,
                        currentChallenge.answer,
                        handleChallengeAnswer
                      )}

                      <p className="challenge-tip">
                        <Zap size={15} />

                        Answer quickly! Each correct answer earns one point.
                      </p>
                    </>
                  ) : (
                    renderResult(
                      challengeScore,
                      challengeQuestions.length,
                      "SPEED ROUND",
                      () => startGame("challenge")
                    )
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default GameZone;
