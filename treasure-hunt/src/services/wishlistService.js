import axios from "axios";

// const API_URL =
//   "http://localhost:5000/api/wishlist";

  const API_URL =
  "https://rakshabandhan-special-u68i.onrender.com.";


export const verifyWishlistAccess = async (
  answer
) => {
  const response = await axios.post(
    `${API_URL}/verify-access`,
    {
      answer,
    }
  );

  return response.data;
};


export const getWishlist = async () => {
  const response = await axios.get(
    API_URL
  );

  return response.data.data;
};


export const createWish = async (
  wishData
) => {
  const response = await axios.post(
    API_URL,
    wishData
  );

  return response.data.data;
};


export const updateWish = async (
  id,
  wishData
) => {
  const response = await axios.put(
    `${API_URL}/${id}`,
    wishData
  );

  return response.data.data;
};


export const deleteWish = async (id) => {
  const response = await axios.delete(
    `${API_URL}/${id}`
  );

  return response.data;
};