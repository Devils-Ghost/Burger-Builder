import axios from "axios";

const instance = axios.create({
  baseURL: "https://burgerbuilderddt.firebaseio.com/",
});

export default instance;
