import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Logout() {

  const navigate = useNavigate();

  useEffect(() => {

    alert("Logged Out Successfully");

    navigate("/login");

  }, []);

  return null;

}

export default Logout;