import { useReducer } from "react";
import Button from "../../../components/shared/UI/Button";
import InputField from "../../../components/shared/UI/InputField";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle, faGithub } from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";
import { paths } from "../../../config/paths";
import { registerInputSchema, useRegister } from "../../../lib/auth";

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

type RegisterFormProps = {
  onSuccess?: () => void;
};

function RegisterForm({ onSuccess }: RegisterFormProps) {
  const [userDetails, dispatch] = useReducer(
    userReducer,
    initialUserDetails
  );

  const register = useRegister();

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
    console.log(userDetails);
    const data = registerInputSchema.parse(userDetails);
    console.log(data)
    register.mutate(data, {
      onSuccess: () => {
        onSuccess?.();
      }
    });
  }

  return (
    <>
    <h1 className="text-5xl text-white font-bold">Create an account</h1>
        <p className="text-white font-normal">
          Already have an account?{" "}
          <Link
            to={paths.auth.login.getHref()}
            className="underline cursor-pointer"
          >
            Login
          </Link>
        </p>
        <InputField
          type="text"
          placeholder="Username"
          name="username"
          value={userDetails.username}
          className="focus:outline outline-[#9C5BF6] focus:shadow-[#9C5BF6] shadow-sm"
          onChange={handleChange}
        />
        <InputField
          type="email"
          placeholder="Email"
          name="email"
          value={userDetails.email}
          className="focus:outline outline-[#9C5BF6] focus:shadow-[#9C5BF6] shadow-sm"
          onChange={handleChange}
        />
        <InputField
          type="password"
          placeholder="Enter your password"
          name="password"
          value={userDetails.password}
          className="focus:outline outline-[#9C5BF6] focus:shadow-[#9C5BF6] shadow-sm"
          onChange={handleChange}
        />
        <Button
          label="Create account"
          className="bg-linear-to-r from-[#803EEE] via-[#9C5BF6] to-[#A583F9] py-3 text-white font-semibold rounded-2xl shadow-sm shadow-[#803EEE] hover:shadow-2xl transition-shadow duration-200"
          onClick={handleSubmit}
        />
        <p className="text-center text-white">
          Or register with
        </p>
        <div className="flex gap-3">
          <Button
            label="Google"
            icon={<FontAwesomeIcon icon={faGoogle} />}
            className="rounded-xl border border-[#2D2D31] bg-[#18181C] hover:bg-white/10"
            variant="secondary"
          />
          <Button
            label="Github"
            icon={<FontAwesomeIcon icon={faGithub} />}
            className="rounded-xl border border-[#2D2D31] bg-[#18181C] hover:bg-white/10"
            variant="secondary"
          />
        </div>
    </>
  );
}

export default RegisterForm;