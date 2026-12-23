import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Image } from "primereact/image";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";

import {
  FormValidationContext,
  useValidatedForm,
} from "../../../shares/formValidation";
import { ValidationMessage } from "../../../shares/ValidationMessage";
import { useAppDispatch } from "../../../shares/storeHooks";
import { payloadHandler } from "../../../helpers/handler";
import { paths } from "../../../constants/paths";
import { loginSchema } from "../authValidation";
import { authService } from "../authService";
import logo from "../../../assets/images/logo.jpeg";
import "./Login.css";

type TypewriterProps = {
  text: string;
  speed?: number;
  startDelay?: number;
  className?: string;
  as?: "span" | "p" | "div";
  showCursor?: boolean;
  hideCursorOnDone?: boolean;
};

const TypewriterText = ({
  text,
  speed = 38,
  startDelay = 0,
  className = "",
  as: Component = "span",
  showCursor = true,
  hideCursorOnDone = true,
}: TypewriterProps) => {
  const [displayedText, setDisplayedText] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    setDisplayedText("");
    setStarted(false);

    const startTimer = window.setTimeout(() => {
      setStarted(true);
    }, startDelay);

    return () => window.clearTimeout(startTimer);
  }, [text, startDelay]);

  useEffect(() => {
    if (!started || displayedText.length >= text.length) return;

    const typingTimer = window.setTimeout(() => {
      setDisplayedText(text.slice(0, displayedText.length + 1));
    }, speed);

    return () => window.clearTimeout(typingTimer);
  }, [started, displayedText, text, speed]);

  const isDone = started && displayedText.length >= text.length;
  const shouldShowCursor =
    showCursor && started && (!isDone || !hideCursorOnDone);

  return (
    <Component
      className={`${className} ${shouldShowCursor ? "typewriter-active" : ""}`}
    >
      {displayedText}
    </Component>
  );
};

export const Login = () => {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [payload, setPayload, validation] = useValidatedForm({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const submitLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validation.validate(loginSchema, payload)) return;

    setLoading(true);
    try {
      const result = await authService.login(payload, dispatch);
      if (result?.status === 200) {
        navigate(paths.dashboard);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormValidationContext.Provider value={validation.errors}>
      <div className="grid grid-nogutter login-wrapper w-full">
        {/* LEFT PANEL: Desktop Hero Image & Typewriter Branding */}
        <div className="hidden lg:flex lg:col-6 flex-column justify-content-between p-5 xl:p-6 text-white relative login-hero-panel overflow-hidden">
          <div className="login-hero-bg" />
          <div className="login-hero-overlay" />

          {/* Top Brand Logo */}
          <div className="flex align-items-center gap-3 z-1 animate-fade-down">
            <div className="brand-logo-box flex align-items-center justify-content-center">
              <Image
                width="46"
                height="46"
                src={logo}
                alt="Smart Living"
                imageClassName="border-round-lg shadow-2"
              />
            </div>
            <div className="flex flex-column">
              <h3 className="font-bold tracking-wider text-sm uppercase m-0">
                Smart Living
              </h3>
            </div>
          </div>

          {/* Center Hero Copy */}
          <div className="my-auto z-1 max-w-30rem">
            <p className="text-xs font-semibold uppercase tracking-widest text-300 mb-3 min-h-1rem">
              <TypewriterText
                text="A HOME AMONG THE GARDENS"
                speed={35}
                startDelay={1350}
              />
            </p>

            <h1 className="hero-heading font-bold line-height-2 mt-0 mb-4">
              <span className="block">
                <TypewriterText
                  text="Thoughtful living,"
                  speed={48}
                  startDelay={2300}
                />
              </span>
              <span className="block">
                <TypewriterText
                  text="beautifully managed."
                  speed={48}
                  startDelay={3250}
                />
              </span>
            </h1>

            <p className="text-base text-200 line-height-3 m-0">
              <TypewriterText
                text="One calm place to care for residents, facilities and the little details that make this estate feel like home."
                speed={22}
                startDelay={4350}
                hideCursorOnDone={false}
              />
            </p>
          </div>

          {/* Bottom Copyright */}
          <div className="z-1 text-xs text-400 animate-fade-up delay-4">
            © 2026 Smart Living
          </div>
        </div>

        {/* RIGHT PANEL: Login Form */}
        <div className="col-12 lg:col-6 flex flex-column align-items-center justify-content-between lg:justify-content-center login-form-panel">
          {/* Mobile & Tablet Top Brand Strip */}
          <div className="flex lg:hidden w-full align-items-center justify-content-between px-4 py-3 mobile-brand-bar text-white">
            <div className="flex align-items-center gap-2">
              <div className="brand-logo-box mobile-logo-box flex align-items-center justify-content-center">
                <Image
                  width="46"
                  height="46"
                  src={logo}
                  alt="Smart Living"
                  imageClassName="border-round-lg shadow-2"
                />
              </div>
              <div className="flex flex-column">
                <span className="font-bold tracking-wider text-xs uppercase">
                  SMART LIVING
                </span>
              </div>
            </div>
            <span className="text-xs mobile-badge">Ownership Portal</span>
          </div>

          {/* Center Card Wrapper */}
          <div className="w-full flex flex-column align-items-center justify-content-center my-auto px-3 sm:px-5 py-4 sm:py-6">
            <div className="w-full max-w-28rem">
              <form
                noValidate
                onSubmit={submitLogin}
                className="surface-card p-4 sm:p-6 border-round-xl shadow-2 login-card-entrance"
              >
                <div className="mb-4 sm:mb-5">
                  <h2 className="text-xl sm:text-2xl font-bold text-900 mt-0 mb-2">
                    Welcome back
                  </h2>
                  <p className="text-xs sm:text-sm text-500 m-0">
                    Sign in to your Smart Living Ownership dashboard
                  </p>
                </div>

                {/* Email Input */}
                <div className="mb-3 sm:mb-4">
                  <IconField
                    iconPosition="left"
                    className="w-full login-icon-field"
                  >
                    <InputIcon className="pi pi-envelope text-500" />
                    <InputText
                      type="email"
                      autoComplete="email"
                      className="w-full custom-auth-input"
                      value={payload.email}
                      disabled={loading}
                      placeholder="Enter email address"
                      onChange={(e) =>
                        payloadHandler(
                          payload,
                          e.target.value,
                          "email",
                          setPayload,
                        )
                      }
                    />
                  </IconField>
                  <ValidationMessage field="email" />
                </div>

                {/* Password Input with Toggle Eye Icon */}
                <div className="mb-4">
                  <IconField
                    iconPosition="left"
                    className="w-full login-icon-field"
                  >
                    <InputIcon className="pi pi-lock text-500" />
                    <InputText
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      className="w-full custom-auth-input password-input"
                      placeholder="Enter password"
                      value={payload.password}
                      disabled={loading}
                      onChange={(e) =>
                        payloadHandler(
                          payload,
                          e.target.value,
                          "password",
                          setPayload,
                        )
                      }
                    />
                    <button
                      type="button"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      disabled={loading}
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="eye-toggle-btn"
                    >
                      <i
                        className={`pi ${showPassword ? "pi-eye-slash" : "pi-eye"} text-500`}
                      />
                    </button>
                  </IconField>
                  <ValidationMessage field="password" />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  label={loading ? "Signing In..." : "Sign In"}
                  icon="pi pi-arrow-right"
                  iconPos="right"
                  loading={loading}
                  disabled={loading}
                  className="w-full py-3 font-semibold border-round-lg custom-signin-btn"
                />
              </form>

              {/* Footer Security & Copyright Notes */}
              <div className="text-center mt-4 px-2 animate-fade-up delay-3">
                <div className="flex align-items-center justify-content-center gap-2 text-xs text-600 mb-2">
                  <i className="pi pi-shield security-shield-icon" />
                  <span>Your estate workspace is private and secure</span>
                </div>
                <p className="text-xs text-400 m-0 line-height-3">
                  © 2026 Smart Living · Resident services, thoughtfully
                  connected
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FormValidationContext.Provider>
  );
};
