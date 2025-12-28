import { useReducer } from "react";
import Button from "../../shared/UI/Button";
import InputField from "../../shared/UI/InputField";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle, faGithub } from "@fortawesome/free-brands-svg-icons";
import background from "../../../assets/images/background.jpg";

interface UserDetails {
  username: string;
  email: string;
  password: string;
}

type Action =
  | {
      type: "CHANGE_FIELD";
      field: keyof UserDetails;
      value: string;
    }
  | { type: "RESET" };

const initialUserDetails: UserDetails = {
  username: "",
  email: "",
  password: "",
};

function userReducer(state: UserDetails, action: Action): UserDetails {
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

function Register() {
  const [userDetails, dispatch] = useReducer(
    userReducer,
    initialUserDetails
  );

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    dispatch({
      type: "CHANGE_FIELD",
      field: e.target.name as keyof UserDetails,
      value: e.target.value,
    });
  }

  function handleSubmit() {
    console.log("Submitting:", userDetails);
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
        <h1 className="text-5xl text-white font-bold">
          Create an account
        </h1>

        <p className="text-white font-normal">
          Already have an account?{" "}
          <span className="underline cursor-pointer">Login</span>
        </p>
        <InputField
          type="text"
          placeholder="Username"
          name="username"
          onChange={handleChange}
        />
        <InputField
          type="email"
          placeholder="Email"
          name="email"
          onChange={handleChange}
        />
        <InputField
          type="password"
          placeholder="Enter your password"
          name="password"
          onChange={handleChange}
        />
        <Button
          label="Create account"
          onClick={handleSubmit}
        />
        <p className="text-center text-white">
          Or register with
        </p>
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

export default Register;
