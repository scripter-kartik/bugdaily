type FindBugStage = {
  type: "find-bug";
  question: string;
  code: string[];
  correctAnswer: number;
  correctCode: string;
  explanation: string;
};

type PredictOutputStage = {
  type: "predict-output";
  question: string;
  code: string[];
  correctAnswer: string;
  explanation: string;
};

type Stage = FindBugStage | PredictOutputStage;

interface DailyChallenge {
  id: number;
  language: string;
  difficulty: "easy" | "medium" | "hard"; 
  stages: Stage[];
}

export const firstPuzzle: DailyChallenge = {
  id: 1,
  language: "python",
  difficulty: "easy",
  stages: [
    {
      type: "find-bug",
      question: "Find the incorrect line.",
      code: [
        "numbers = [1, 2, 3, 4]",
        "total = 0",
        "",
        "for num in numbers:",
        "    total = num",
        "",
        "print(total)",
      ],
      correctAnswer: 5,
      correctCode: "total += num",
      explanation:
        "The = operator replaces the total on every iteration. Use += to add each number to the running total.",
    },
  ],
};
