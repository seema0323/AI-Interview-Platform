import { SignUp } from "@clerk/react";

function Signup() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0F172A",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 20px",
      }}
    >
      <SignUp
        signInUrl="/login"
        fallbackRedirectUrl="/dashboard"
        appearance={{
          variables: {
            colorPrimary: "#F59E0B",
            colorBackground: "#1E293B",
            colorText: "#FFFFFF",
            colorTextSecondary: "#CBD5E1",
            borderRadius: "12px",
          },
          elements: {
            card: {
              background: "#1E293B",
              boxShadow: "0 10px 40px rgba(0,0,0,0.35)",
              borderRadius: "20px",
            },

            formFieldInput: {
              background: "#0F172A",
              color: "#FFFFFF",
              border: "1px solid #475569",
            },

            formButtonPrimary: {
              background: "#F59E0B",
              color: "#111827",
              fontWeight: "bold",
            },

            socialButtonsBlockButton: {
              background: "#FFFFFF",
              color: "#111827",
            },

            footerActionText: {
              color: "#CBD5E1",
            },

            footerActionLink: {
              color: "#F59E0B",
              fontWeight: "bold",
            },
          },
        }}
      />
    </div>
  );
}

export default Signup;