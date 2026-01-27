export type FilterToogleProps ={
  filters: {
    my_quizzes: boolean;
    not_completed: boolean;
  };
  toggleBooleanFilter: (filterKey: "my_quizzes" | "not_completed") => void;
}