import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { addUser, removeUser } from "../utils/userSlice";
import { LOGO } from "../utils/constant";
import { toggleGptSearchView } from "../utils/gptSlice";

const Header = () => {
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const gptSearch = useSelector((store) => store.gpt.showGptSearch);

  const handleSignOut = () => {
    signOut(auth)
      .then(() => {})
      .catch((error) => {
        navigate("/error");
      });
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(
          addUser({
            uid: uid,
            email: email,
            displayName: displayName,
            photoURL: photoURL,
          }),
        );
        navigate("/browse");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });
    return () => unsubscribe();
  }, []);

  const handleGPTSearchClick = () => {
    dispatch(toggleGptSearchView());
  };

  return (
    <div>
      <div className="h-20 bg-gradient-to-b from-black px-8 py-2 w-full flex justify-between md:h-auto">
        <img className="w-28 md:w-48" src={LOGO} alt="Netflix-logo" />

        {user && (
          <div className="flex items-center">
            <button
              className="py-1 px-2 rounded-lg bg-purple-800 text-white mr-5 hover:bg-opacity-80 md:py-2 md:px-4"
              onClick={handleGPTSearchClick}
            >
              {gptSearch ? "Home Page" : "GPT Search"}
            </button>
            <img
              src={user.photoURL}
              alt="user-image"
              className="hidden w-10 h-10 pr-2 sm:block"
            />
            <button className="text-white font-bold" onClick={handleSignOut}>
              Log Out
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
