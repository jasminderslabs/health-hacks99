import { collection, doc, getDocs } from "firebase/firestore";
import { db } from "../fireabaseConfig";

export const getVideos = async (id) => {
  try {
    if (!id) {
      alert("Missing unique id");
      return;
    }
    const collectionRef = collection(db, "health-hacks", id, "videos");
    const docs = await getDocs(collectionRef);

    if (!docs.empty) {
      docs.forEach((doc) => console.log(doc.data()));
    }
  } catch (error) {
    console.log(error.code);
    alert(error.code.replace(/-/g, " "));
  }
};
