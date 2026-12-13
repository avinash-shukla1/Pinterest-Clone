import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../ideas";
export default function Editor({ mode, user, signIn }) {
  const create = mode === "create",
    signup = mode === "register";
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [preview, setPreview] = useState("");
  const [code, setCode] = useState(false),
    [requested, setRequested] = useState(false);
  const navigate = useNavigate();
  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview],
  );
  function selectImage(event) {
    const file = event.target.files[0];
    if (!file) return;
    if (
      file.size > 5242880 ||
      !["image/jpeg", "image/png", "image/webp"].includes(file.type)
    ) {
      event.target.value = "";
      setPreview("");
      setError("Choose a JPEG, PNG or WebP up to 5 MB.");
      return;
    }
    setError("");
    setPreview(URL.createObjectURL(file));
  }
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const data = new FormData(e.currentTarget);
    try {
      if (create) {
        await api("pins", {
          method: "POST",
          headers: { Authorization: "Bearer " + user.token },
          body: data,
        });
      } else {
        const result = await api("auth/" + (requested ? "verify-otp" : mode), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(Object.fromEntries(data)),
        });
        if (code && !requested) {
          setRequested(true);
          return;
        }
        signIn(result);
      }
      navigate("/home");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <main>
      <form onSubmit={submit}>
        <h1>
          {create ? "New pin" : signup ? "Join Pinboard" : "Welcome back"}
        </h1>
        {create ? (
          <>
            <label>
              Image · JPG, PNG or WebP up to 5 MB
              <input
                type="file"
                name="image"
                accept="image/jpeg,image/png,image/webp"
                required
                onChange={selectImage}
              />
            </label>
            {preview && (
              <img className="preview" src={preview} alt="Selected upload" />
            )}
            <label>
              Title
              <input name="title" maxLength={100} required />
            </label>
            <label>
              Description
              <textarea name="description" rows={3} required maxLength={600} />
            </label>
          </>
        ) : (
          <>
            {signup && (
              <label>
                Handle
                <input
                  name="username"
                  autoComplete="username"
                  minLength={3}
                  maxLength={32}
                  required
                />
              </label>
            )}
            <label>
              Email
              <input
                type="email"
                name="email"
                autoComplete="email"
                readOnly={requested}
                required
              />
            </label>
            {!code && (
              <label>
                Password
                <input
                  type="password"
                  name="password"
                  minLength={signup ? 8 : 1}
                  autoComplete={signup ? "new-password" : "current-password"}
                  required
                />
              </label>
            )}
            {requested && (
              <label>
                Six-digit code from the API terminal
                <input
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  name="otp"
                  required
                />
              </label>
            )}
          </>
        )}
        {error && <p role="alert">{error}</p>}
        <button className="primary" disabled={busy}>
          {busy
            ? "Please wait…"
            : create
              ? "Publish pin"
              : signup
                ? "Create account"
                : code && !requested
                  ? "Request code"
                  : "Sign in"}
        </button>
        {mode === "login" &&
          import.meta.env.DEV &&
          import.meta.env.VITE_DEV_OTP === "true" && (
            <button
              type="button"
              onClick={() => {
                setCode(!code);
                setRequested(false);
                setError("");
              }}
            >
              {code ? "Use password" : "Use development code"}
            </button>
          )}
        {!create && (
          <Link to={signup ? "/login" : "/register"}>
            {signup ? "Already registered? Sign in" : "Create an account"}
          </Link>
        )}
      </form>
    </main>
  );
}
