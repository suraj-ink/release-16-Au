/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable prefer-const */
"use client";
import { SignInPage } from "@toolpad/core/SignInPage";
import type { Session } from "@toolpad/core/AppProvider";
import { useNavigate } from "react-router-dom";
import { useSession } from "../../contexts/SessionContext";
import { FormControl, IconButton, InputAdornment, InputLabel, Link, OutlinedInput, TextField, Typography } from "@mui/material";
import { useSignInMutation } from "../../__generated__/graphql";
import { useState } from "react";
import GlobalLoader from "../../components/layouts/GlobalLoader";
import { useNotifications } from "@toolpad/core";
import { AccountCircle, KeyRounded, Visibility, VisibilityOff } from "@mui/icons-material";
import React from "react";

export default function SignIn() {
  const navigate = useNavigate();
  const { setSession } = useSession();
  const [userSignIn, { loading }] = useSignInMutation();
  const [isSpinner, setSpinner] = useState<boolean>(true);
  const notifications = useNotifications();
  const [severity] = useState<"info" | "success" | "warning" | "error">(
    "error"
  );

  const logInInAccount = async (formData: any) => {
    if (formData.get("password") && formData.get("email")) {
      console.log(formData.get("password"), formData.get("email"));
      const res = await userSignIn({
        variables: {
          username: formData.get("email"),
          password: formData.get("password"),
        },
      });
      return res.data;
    }
  };

  const handleCloseSpinner = () => setSpinner(false);

  if (loading) {
    return <GlobalLoader open={isSpinner} handleClose={handleCloseSpinner} />;
  }

  function SignUpLink() {
    return (
      <>
        <Typography sx={{ textAlign: "center" }}>
          If you don't have an account ?
          <Link href="/sign-up" variant="body2" ml={1}>
            Sign up
          </Link>
        </Typography>
      </>
    );
  }

  function ForgotPasswordLink() {
    return (
      <Link href="/" variant="body2">
        Forgot password?
      </Link>
    );
  }


  function CustomUsernameField() {
    return (
      <TextField
        id="input-with-icon-textfield"
        label="UserName"
        name="email"
        type="text"
        size="small"
        required
        fullWidth
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <AccountCircle fontSize="inherit" />
              </InputAdornment>
            ),
          },
        }}
        variant="outlined"
      />
    );
  }
  function CustomPasswordField() {
    const [showPassword, setShowPassword] = useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const handleMouseDownPassword = (event: React.MouseEvent) => {
      event.preventDefault();
    };

    return (
      <FormControl sx={{ my: 2 }} fullWidth variant="outlined">
        <InputLabel size="small" htmlFor="outlined-adornment-password" >
          Password
        </InputLabel>
        <OutlinedInput
          id="outlined-adornment-password"
          type={showPassword ? 'text' : 'password'}
          name="password"
          size="small"
          startAdornment={<InputAdornment position="start">
            <KeyRounded />
          </InputAdornment>}
          endAdornment={
            <InputAdornment position="end">
              <IconButton
                aria-label="toggle password visibility"
                onClick={handleClickShowPassword}
                onMouseDown={handleMouseDownPassword}
                edge="end"
                size="small"
              >
                {showPassword ? (
                  <VisibilityOff fontSize="inherit" />
                ) : (
                  <Visibility fontSize="inherit" />
                )}
              </IconButton>
            </InputAdornment>
          }
          label="Password"
        />
      </FormControl>
    );
  }

  return (
    <SignInPage
      providers={[{ id: "credentials", name: "Credentials" }]}
      signIn={async (_provider, formData, callbackUrl) => {
        try {
          let data = await logInInAccount(formData);
          if (data?.signIn) {
            localStorage.setItem("session", JSON.stringify(data.signIn));
            localStorage.setItem("token", data.signIn.token);
            setSession(data.signIn as Session);
            navigate(callbackUrl || "/dashboard", { replace: true });
            return {};
          }
        } catch (error) {
          notifications.show(
            error instanceof Error
              ? error.message
              : "An error occurred please Try Again !",
            {
              severity,
              autoHideDuration: 3000,
            }
          );
        }
        return {};
      }}
      slots={{
        emailField: CustomUsernameField,
        passwordField: CustomPasswordField,
        signUpLink: SignUpLink,
        forgotPasswordLink: ForgotPasswordLink,
      }}
    />
  );
}
