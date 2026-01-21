import InputField from "../../../components/shared/UI/InputField";
import Button from "../../../components/shared/UI/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle, faGithub } from "@fortawesome/free-brands-svg-icons";
import { useReducer, type ChangeEvent } from "react";
import { loginInputSchema, useLogin } from "../../../lib/auth";


interface LoginFormProps {
  onSuccess?: () => void;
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

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    dispatch({
      field: e.target.name as keyof LoginFormState,
      value: e.target.value,
    });
  }

  function handleSubmit() { 
    const data = loginInputSchema.parse(state);
    login.mutate(data);
    console.log("success");
  }

  return (
    <>
      <InputField
        type="text"
        name="username"
        placeholder="Username"
        value={state.username}
        onChange={handleChange}
      />

      <InputField
        type="password"
        name="password"
        placeholder="Enter your password"
        value={state.password}
        onChange={handleChange}
      />

      <Button
        label="Login"
        onClick={handleSubmit}  
        // isDisabled={login.isPending}
      />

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
    </>
  );
}

export default LoginForm;