import React, { useState, useEffect } from "react";
/*
  INSTRUCTION:
  - import fetchCourses, fetchCategories, fetchDifficulties, fetchPrices functions from the utils/api.js file
*/
import {
  fetchCourses,
  fetchCategories,
  fetchDifficulties,
  fetchPrices,
} from "./utils/api";

import Filter from "./component/Filter";
import CoursesGrid from "./component/CoursesGrid";

function App() {
  // INSTRUCTIONS:
  // - use useState to store the data for the courses, categories, difficulties, and prices
  const [courses, setCourses] = useState();
  const [categories, setCategories] = useState();
  const [difficulties, setDifficulties] = useState();
  const [prices, setPrice] = useState();

  // - use useState to store the data for the category, difficulty, price, search, and sort
  const [category, setCategory] = useState();
  const [difficulty, setDifficulty] = useState();
  const [search, setSearch] = useState();
  const [sort, setSort] = useState();
  // INSTRUCTIONS:
  // - use useEffect to fetch the data for the courses using the fetchCourses function
  useEffect(() => {
    fetchCourses(courses).then((data) => {
      setCourses(data);
      console.log(data);
    });
  }, [courses]);

  // - use useEffect to fetch the data for the categories using the fetchCategories function

  useEffect(() => {
    fetchCategories(categories).then((data) => {
      setCategories(data);
      console.log(data);
    });
  }, [categories]);
  // - use useEffect to fetch the data for the difficulties using the fetchDifficulties function
  useEffect(() => {
    fetchDifficulties(difficulties).then((data) => {
      setDifficulties(data);
      console.log(data);
    });
  }, [difficulties]);

  // - use useEffect to fetch the data for the prices using the fetchPrices function

  useEffect(() => {
    fetchPrices(prices).then((data) => {
      setPrice(data);
      console.log(data);
    });
  }, [prices]);

  return (
    <div className="app">
      <h1>Top 20 Programming Courses</h1>
      {/*
      INSTRUCTIONS:
      - Add a search input for searching by title
      - Add a selector for filtering by category
      - Add a selector for filtering by difficulty
      - Add a selector for filtering by price
      - Add a selector for sorting
      */}
      <Filter />
      {/*
      INSTRUCTIONS:
      - Display the courses in the following card format:
        - 3 columns in a row for desktop
        - 2 columns in a row for tablet
        - 1 column in a row for mobile
      - For each course, display the following information in the card:
        - Course category
        - Course title
        - Course difficulty
        - Course price
      - If no courses are found, display a message saying "No courses found"
      */}
      <CoursesGrid />
    </div>
  );
}

export default App;
