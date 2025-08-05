import { Typography, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Robot from "../assets/images/Robo404.jpg"; 
import { styled } from "@mui/system";

const Background = styled(Box)({
  backgroundImage: `url(${Robot})`, 
  backgroundSize: "cover",
  backgroundPosition: "center",
  position: "relative",
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
  color: "#fff",
});

const Overlay = styled(Box)({
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(11, 70, 219, 0.5)", // Light blue color with transparency
});

const Content = styled(Box)({
  position: "relative",
  zIndex: 1,
});

const PageNotFound = () => {
  const navigate = useNavigate();
  const handleGoHome = () => {
    // navigate(AppPath.HomePage);
  };

  return (
    <Background>
      <Overlay />
      <Content>
        <Typography className="glow-text" sx={{ mt: 3, fontSize: "5rem" }}>
          404
        </Typography>
        <Typography variant="h4" className="glow-text">
          Oops! Page not found.
        </Typography>
        <Typography variant="h5" sx={{ mt: 1 }}>
          It looks like the page you are looking for doesn't exist.
        </Typography>
        <Button
          variant="contained"
          color="secondary"
          sx={{ mt: 3 }}
          onClick={handleGoHome}
        >
          Go to Home
        </Button>
      </Content>
    </Background>
  );
};

export default PageNotFound;
