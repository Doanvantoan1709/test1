import { memo } from "react";
import { ROUTER } from "./router";
import LoTrinhHoc from "../page/lophoccuatoi/lotrinhhoc";
import MasterLayout from "../page/theme/master-layout/MasterLayout";
import { Routes, Route } from "react-router-dom";

const RenderRouter = () => {
  const routee = [
    {
      path: ROUTER.LO_TRINH_HOC,
      component: <LoTrinhHoc />,
    },
  ];

  return (
    <>
      <MasterLayout>
        <Routes>
          {routee.map((item, key) => (
            <Route key={key} path={item.path} element={item.component} />
          ))}
        </Routes>
      </MasterLayout>
    </>
  );
};

const RouterCustom = () => {
  return RenderRouter();
};

export default memo(RouterCustom);
