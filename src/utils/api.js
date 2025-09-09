import axios from "axios";

// INSTRUCTIONS:
// - create a constant API_URL that contains the base URL for the API
import { API_URL } from "./constant";
// - create a function fetchCourses that fetches the courses from the API

export const fetchCourses = async (
  searchkeyword,
  category,
  difficulty,
  price
) => {
  try {
    const response = await axios.get(API_URL + "/courses", {
      searchkeyword,
      category,
      difficulty,
      price,
    });
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

// - create a function fetchCategories that fetches the categories from the API
export const fetchCategories = async (category) => {
  try {
    const response = await axios.get(API_URL + "/categories", {
      category,
    });
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

// - create a function fetchDifficulties that fetches the difficulties from the API
export const fetchDifficulties = async () => {
  try {
    const response = await axios.get(API_URL + "/difficulties");
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

// - create a function fetchPrices that fetches the prices from the API
export const fetchPrices = async (price) => {
  try {
    const response = await axios.get(API_URL + "/prices", {
      price,
    });
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};
