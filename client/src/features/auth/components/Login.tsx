import background from "../../../assets/images/background.jpg";
import InputField from "../../shared/UI/InputField";
import Button from "../../shared/UI/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle, faGithub } from "@fortawesome/free-brands-svg-icons";
import { useReducer, type ChangeEvent } from "react";

interface LoginFormProps {
  username: string;
  password: string;
}

type Action =
  | {
      type: "CHANGE_FIELD";
      field: keyof LoginFormProps;
      value: string;
    }
  | { type: "RESET" };

const initialUserDetails: LoginFormProps = {
  username: "",
  password: "",
};

function userReducer(state: LoginFormProps, action: Action): LoginFormProps {
  switch (action.type) {
    case "CHANGE_FIELD":
      return {
        ...state,
        [action.field]: action.value, 
      };
    case "RESET":
      return initialUserDetails;
    default:
      return state;
  }
}

function Login() {
  const [userDetails, dispatch] = useReducer(
    userReducer,
    initialUserDetails
  );

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    dispatch({
      type: "CHANGE_FIELD",
      field: e.target.name as keyof LoginFormProps,
      value: e.target.value,
    });
  }

  function handleSubmit() {
    console.log("Login payload:", userDetails);
  }

  return (
    <div className="flex h-screen">
      <div className="flex-1 hidden lg:block">
        <img
          src={background}
          alt="background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col justify-center flex-1 p-12 bg-[#2B2638] gap-6">
        <h1 className="text-5xl text-white font-bold">Login</h1>

        <InputField
          type="text"
          name="username"
          placeholder="Username"
          value={userDetails.username}
          onChange={handleChange}
        />

        <InputField
          type="password"
          name="password"
          placeholder="Enter your password"
          value={userDetails.password}
          onChange={handleChange}
        />

        <Button label="Login" onClick={handleSubmit} />

        <p className="text-center text-white">Or login with</p>

        <div className="flex gap-3">
          <Button
            label="Google"
            icon={<FontAwesomeIcon icon={faGoogle} />}
            variant="secondary"
          />
          <Button
            label="Github"
            icon={<FontAwesomeIcon icon={faGithub} />}
            variant="secondary"
          />
        </div>
      </div>
    </div>
  );
}

export default Login;
