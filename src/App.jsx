import AppRoutes from "./routes/AppRoutes";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import {getCurrentUser} from "./features/auth/api/auth.api";
import {setUser, clearUser} from "./features/auth/redux/authSlice";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await getCurrentUser();
        const user = response.data?.data ?? response.data;
        dispatch(setUser(user));
      }
      catch (error) {
        dispatch(clearUser());
      }
    };

    fetchCurrentUser();
  }, [])

  return <AppRoutes />;
}

export default App;
