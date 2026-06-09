import loading from "./loading.gif";

const Spinner = () => {
  return (
    <div className="text-center">
      <img height="35px" width="35px" src={loading} alt="loading..." />
    </div>
  );
};

export default Spinner;