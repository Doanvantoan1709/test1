import NavSidebar from "../nav/Nav-sidebar";

const MasterLayout = ({ children, ...props }) => {
  return (
    <div className="container" {...props}>
      <div className="row">
        <div className="col-xl-2">
          <NavSidebar />
        </div>
        <div className="main-content">
          {children}
        </div>
      </div>

    </div>
  );
};

export default MasterLayout;
