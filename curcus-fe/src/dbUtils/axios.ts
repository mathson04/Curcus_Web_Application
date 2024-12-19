import axios from "axios";

const instance = axios.create({
  baseURL: "https://curcus-be-ajcgdsgjhmasgka4.eastasia-01.azurewebsites.net/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default instance;
