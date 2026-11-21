export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  ProfileSettings: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  AITutor: { initialQuestion?: string } | undefined;
  Topics: { initialTopic?: string } | undefined;
  Code: undefined;
  Visualize: undefined;
  Quizzes: undefined;
  Notes: undefined;
  Progress: undefined;
};

