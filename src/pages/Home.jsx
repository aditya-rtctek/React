import Navbar from "../components/Navbar";
import LeftSide from "../components/LeftSide";
import RightSide from "../components/RightSide";
import Content from "../components/Content";

function Home() {
  return (
    <div className="d-flex flex-column vh-100">
      <Navbar />
      <div className="container-fluid flex-grow-1">
        <div className="row h-100">
          <div className="col-12 col-md-3 col-lg-2 border-end">
            <LeftSide />
          </div>
          <div className="col-12 col-md-6 col-lg-8">
            <Content />
          </div>
          <div className="col-12 col-md-3 col-lg-2 border-start">
            <RightSide />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home