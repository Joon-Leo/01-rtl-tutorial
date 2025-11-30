import { render, screen, logRoles } from "@testing-library/react";
import Sandbox from "./Sandbox";
import userEvent, { UserEvent } from "@testing-library/user-event";

const getFormElement = () => {
  const elements = {
    emailInputElement: screen.getByRole("textbox", { name: /email/i }),
    passwordInputElement: screen.getByLabelText("Password"),
    confirmPasswordInputElement: screen.getByLabelText(/confirm password/i),
    submitButton: screen.getByRole("button", { name: /submit/i }),
  };
  return elements;
};

describe("05-form-testing", () => {
  let user: UserEvent;
  beforeEach(() => {
    user = userEvent.setup();
    render(<Sandbox />);
  });

  test("inputs should be initally empty", () => {
    // const { container } = render(<Sandbox />);
    // screen.debug();
    // logRoles(container);
    const {
      emailInputElement,
      passwordInputElement,
      confirmPasswordInputElement,
    } = getFormElement();

    expect(emailInputElement).toHaveValue("");

    expect(passwordInputElement).toHaveValue("");

    expect(confirmPasswordInputElement).toHaveValue("");
  });

  test("should be able to type in the input", async () => {
    const {
      emailInputElement,
      passwordInputElement,
      confirmPasswordInputElement,
    } = getFormElement();

    await user.type(emailInputElement, "test@test.com");
    expect(emailInputElement).toHaveValue("test@test.com");

    await user.type(passwordInputElement, "1234");
    expect(passwordInputElement).toHaveValue("1234");

    await user.type(confirmPasswordInputElement, "1234");
    expect(confirmPasswordInputElement).toHaveValue("1234");
  });
});
