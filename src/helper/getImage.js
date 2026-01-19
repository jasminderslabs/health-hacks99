import { getDownloadURL, ref } from "firebase/storage";
import { storage } from "../fireabaseConfig";

export const getImage = async (path) => {
  try {
    const storageRef = ref(storage, path);
    const url = await getDownloadURL(storageRef);

    return url;
  } catch (error) {
    console.log(error.code);
  }
};
