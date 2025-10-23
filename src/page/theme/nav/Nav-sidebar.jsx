import { useState } from "react";
import { IoHomeSharp } from "react-icons/io5";
import logo from "../../../assets/images/logo.png";
import "./style.scss";
import { IoSchoolSharp } from "react-icons/io5";
import { TbTargetArrow } from "react-icons/tb";
import { IoIosDocument } from "react-icons/io";
import { FaChartBar } from "react-icons/fa";
import { TbTriangleSquareCircle } from "react-icons/tb";
import { IoIosBook } from "react-icons/io";
import { SiBookstack } from "react-icons/si";
import { CgMoreO } from "react-icons/cg";
import { FaHeadphonesAlt } from "react-icons/fa";
import { FaGear } from "react-icons/fa6";
import { FaSignOutAlt } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { Link } from "react-router-dom";

const NavSidebar = () => {
  const [openSubmenus, setOpenSubmenus] = useState({});
  const [activeMenu, setActiveMenu] = useState(0);
  const [activeSubmenu, setActiveSubmenu] = useState(null);

  const toggleSubmenu = (index) => {
    setOpenSubmenus((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleMenuClick = (menuKey, menu) => {
    // Nếu menu có submenu, chỉ toggle submenu
    if (menu.child) {
      toggleSubmenu(menuKey);
    } else {
      setActiveMenu(menuKey);
      setActiveSubmenu(null); 
      setOpenSubmenus({});
    }
  };

  // Set active cho cả menu và submenu item
  const handleSubmenuClick = (parentKey, childKey) => {
    setActiveMenu(parentKey);
    setActiveSubmenu(`${parentKey}-${childKey}`);
  };

  const handleBottomMenuClick = (menuKey) => {
    setActiveMenu(menuKey);
    setActiveSubmenu(null);
    setOpenSubmenus({});
  };

  const [menus, SetMenus] = useState([
    {
      name: "Trang chủ",
      path: "/",
      icon: <IoSchoolSharp />,
    },
    {
      name: "Nhiệm vụ",
      path: "/",
      icon: <TbTargetArrow />,
    },
    {
      name: "Bài giảng",
      path: "/",
      icon: <IoIosDocument />,
    },
    {
      name: "Ôn luyện",
      path: "/",
      icon: <IoIosBook />,
    },
    {
      name: "Đánh giá",
      path: "/",
      icon: <FaChartBar />,
    },
    {
      name: "Khóa học",
      path: "/",
      icon: <TbTriangleSquareCircle />,
      icon2: <IoIosArrowForward />,
    },
    {
      name: "Lớp học của tôi",
      path: "/",
      icon: <SiBookstack />,
      icon2: <IoIosArrowForward />,
      isShowSubMenus: true,
      child: [
        {
          title: "HIT Web Public 2023",
          path: "/",
          icon: "",
        },
        {
          title: "ENT102.14",
          path: "/",
          icon: "",
        },
        {
          title: "ENT100.14",
          path: "/",
          icon: "",
        },
      ],
    },
    {
      name: "Xem thêm",
      path: "/",
      icon: <CgMoreO />,
      icon2: <IoIosArrowForward />,
    },
    {
      title: "Trợ giúp",
      path: "/",
      icon: <FaHeadphonesAlt />,
    },
    {
      title: "Cài đặt",
      path: "/",
      icon: <FaGear />,
    },
    {
      title: "Đăng xuất",
      path: "/",
      icon: <FaSignOutAlt />,
    },
  ]);

  return (
    <>
      <div className="container__menu">
        <div className="menu-logo">
          <div className="menu-logo-left">
            <img src={logo} alt="logo" />
            <span>Foxgo </span>
          </div>
          <div className="menu-logo-right">
            <IoIosArrowBack />
          </div>
        </div>
        <div className="menu-sidebar">
          <div className="sidebar-top">
            <ul>
              {menus?.slice(0, -3).map((menu, menuKey) => (
                <li key={menuKey}>
                  <Link
                    onClick={(e) => {
                      e.preventDefault();
                      handleMenuClick(menuKey, menu);
                    }}
                    to={menu.path}
                    className={activeMenu === menuKey ? "active" : ""}
                  >
                    <div className="item-icon">
                      {menu.icon}
                      {menu.name}
                    </div>

                    {menu.icon2 && (
                      <span
                        className={`icon-arrow ${
                          openSubmenus[menuKey] ? "rotated" : ""
                        }`}
                      >
                        {menu.icon2}
                      </span>
                    )}
                  </Link>
                  {menu.child && openSubmenus[menuKey] && (
                    <ul className="submenu">
                      {menu.child?.map((child, childKey) => (
                        <li key={childKey}>
                          <Link 
                            to={child.path}
                            onClick={(e) => {
                              e.preventDefault();
                              handleSubmenuClick(menuKey, childKey);
                            }}
                            className={activeSubmenu === `${menuKey}-${childKey}` ? "active" : ""}
                          >
                            {child.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="sidebar-bottom">
            <ul>
              {menus?.slice(-3).map((menu, menuKey) => {
                const actualIndex = menus.length - 3 + menuKey;
                return (
                  <li key={menuKey}>
                    <Link 
                      to={menu.path}
                      onClick={(e) => {
                        e.preventDefault();
                        handleBottomMenuClick(actualIndex);
                      }}
                      className={activeMenu === actualIndex ? "active" : ""}
                    >
                      {menu.icon}
                      {menu.name || menu.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default NavSidebar;
