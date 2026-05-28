import InputField from "../../../components/shared/UI/InputField";
import Button from "../../../components/shared/UI/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle, faGithub } from "@fortawesome/free-brands-svg-icons";
import { useReducer, type ChangeEvent } from "react";
import { loginInputSchema, useLogin } from "../../../lib/auth";
import { useNavigate } from "react-router-dom";
import { paths } from "../../../config/paths";


interface LoginFormProps {
  onSuccess: () => void;
}

interface LoginFormState {
  username: string;
  password: string;
}

const initialState: LoginFormState = {
  username: "",
  password: "",
};

function reducer(
  state: LoginFormState,
  action: { field: keyof LoginFormState; value: string }
) {
  return { ...state, [action.field]: action.value };
}

function LoginForm({ onSuccess }: LoginFormProps) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const login = useLogin();
  let navigate = useNavigate();

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    dispatch({
      field: e.target.name as keyof LoginFormState,
      value: e.target.value,
    });
  }

  function handleSubmit() { 
    const data = loginInputSchema.parse(state);
    login.mutate(data);
    onSuccess();
  }

  return (
    <>
    <h1 className="text-5xl text-white font-bold">Login</h1>
      <InputField
        type="text"
        name="username"
        placeholder="Username"
        value={state.username}
        className="focus:outline outline-[#9C5BF6] focus:shadow-[#9C5BF6] focus:shadow-[#9C5BF6] shadow-sm"
        onChange={handleChange}
      />

      <InputField
        type="password"
        name="password"
        className="focus:outline outline-[#9C5BF6] focus:shadow-[#9C5BF6] shadow-sm"
        placeholder="Enter your password"
        value={state.password}
        onChange={handleChange}
      />

      <Button
        label="Sign In"
        onClick={handleSubmit}  
        className="bg-linear-to-r from-[#803EEE] via-[#9C5BF6] to-[#A583F9] py-3 text-white font-semibold rounded-2xl shadow-sm shadow-[#803EEE] hover:shadow-2xl transition-shadow duration-200"
      />

      <p className="text-center text-white">Or continue with</p>

      <div className="flex gap-3">
        <Button
          label="Google"
          icon={<FontAwesomeIcon icon={faGoogle} />}
          variant="secondary"
          className="rounded-xl border border-[#2D2D31] bg-[#18181C] hover:bg-white/10"
        />
        <Button
          label="Github"
          icon={<FontAwesomeIcon icon={faGithub} />}
          variant="secondary"
          className="rounded-xl border border-[#2D2D31] bg-[#18181C] hover:bg-white/10"
        />
      </div>
      <p className="text-[#777484] text-center">Don't have an account? <span onClick={()=>navigate(paths.auth.register.getHref())} className="text-[#5C43E7] hover:text-[#9C5BF6] hover:cursor-pointer">Create one</span></p>
    </>
  );
}

export default LoginForm;