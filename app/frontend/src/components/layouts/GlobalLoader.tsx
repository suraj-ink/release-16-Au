/* eslint-disable @typescript-eslint/no-unsafe-function-type */
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";

const GlobalLoader = ({
  open,
  handleClose,
}: {
  open: boolean;
  handleClose?: Function;
}) => {
  return (
    <div>
      <Backdrop
        sx={(theme) => ({
          color: "#fff",
          zIndex: theme.zIndex.modal + 1,
          backgroundColor: "rgba(2, 55, 189, 0.4)",
        })}
        open={open}
        onClick={() => handleClose}
      >
        <>
          <svg width={0} height={0}>
            <defs>
              <linearGradient
                id="my_gradient"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#e01cd5" />
                <stop offset="100%" stopColor="#1CB5E0" />
              </linearGradient>
            </defs>
          </svg>
          <CircularProgress
            size={100}
            sx={{ "svg circle": { stroke: "url(#my_gradient)" } }}
          />
        </>
      </Backdrop>
    </div>
  );
};

export default GlobalLoader;
