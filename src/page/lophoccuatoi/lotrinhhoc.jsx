import "./style.scss";
import { IoIosArrowDown } from "react-icons/io";
import avatar from "../../assets/images/shocked.jpg";
import flag from "../../assets/images/Flag_of_Vietnam.png";
import item1 from "../../assets/images/item1.png";
import item2 from "../../assets/images/item2.png";
import ads from "../../assets/images/ads.png";
import { FaBell } from "react-icons/fa";
import { LuBox } from "react-icons/lu";
import { FaFire } from "react-icons/fa6";
import { IoIosArrowBack } from "react-icons/io";
import { Lock, Play, Check } from "lucide-react";
import { IoIosBook } from "react-icons/io";
import { GiChest } from "react-icons/gi";

const LoTrinhHoc = () => {
  const nodes = [
    {
      id: 0,
      label: "Bài 0",
      type: "character",
      position: { x: 60, y: 5 },
      character: "fox",
    },
    {
      id: 1,
      label: "BÀI 1",
      type: "checkpoint",
      tick: true,
      locked: false,
      position: { x: 50, y: 10 },
    },
    {
      id: 2,
      label: "BÀI 3",
      locked: true,
      type: "checkpoint",
      position: { x: 25, y: 30 },
    },
    {
      id: 3,
      label: "BÀI 2",
      tick: false,
      locked: false,
      type: "checkpoint",
      position: { x: 60, y: 30 },
    },
    {
      id: 4,
      label: "Bài 4",
      locked: true,
      type: "checkpoint",
      position: { x: 17, y: 52 },
    },
    {
      id: 5,
      label: "BÀI 5",
      locked: true,
      type: "checkpoint",
      position: { x: 50, y: 52 },
    },
    {
      id: 6,
      label: "BÀI 6",
      locked: true,
      type: "checkpoint",
      position: { x: 72, y: 72 },
    },
    {
      id: 7,
      label: "BÀI 7",
      locked: true,
      type: "checkpoint",
      position: { x: 40, y: 78 },
    },
    {
      id: 8,
      label: "BÀI 8",
      locked: true,
      type: "checkpoint",
      position: { x: 15, y: 90 },
    },
    {
      id: 9,
      label: "ÔN TẬP",
      locked: true,
      type: "checkpoint",
      position: { x: 50, y: 100 },
    },
  ];

  const pathD = `
        M 180 80
        Q 280 80, 280 120
        Q 280 160, 180 180
        Q 80 200, 80 260
        Q 80 320, 180 340
        Q 280 360, 280 400
        Q 280 440, 180 460
        Q 80 480, 80 540
        Q 80 600, 180 620
      `;

  return (
    <>
      <div className="header">
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <div className="header-top">
                <div className="item__flag">
                  <img src={flag} alt="flag" />
                </div>
                <div className="item__steak">
                  <FaFire />
                  <span>10</span>
                </div>
                <div className="item__box">
                  <LuBox />
                  <span>10</span>
                </div>
                <div className="item__notifi">
                  <FaBell />
                </div>
                <div className="item__avatar">
                  <img src={avatar} alt="avatar" />
                  <IoIosArrowDown />
                </div>
              </div>
            </div>
          </div>

          <div className="dashboard">
            <div className="row">
              {/* group left */}
              <div className="col-xl-9">
                <div className="group__trip-left">
                  <div className="trip__title">
                    <div className="row">
                      <div className="col-xl-6">
                        <div className="trip__title-left">
                          <IoIosArrowBack />
                          <span>Lộ trình học: Toán lớp 5</span>
                        </div>
                      </div>
                      <div className="col-xl-6">
                        <div className="trip__title-right">
                          <img src={item1} alt="item1" />
                          <img src={item2} alt="item2" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="trip__topic">
                    <div className="row">
                      <div className="col-xl-12">
                        <span>Chủ đề 1</span>
                        <p>ôn tập và bổ sung</p>
                        <div className="container__line__process">
                          <div className="line__process">
                            <div className="process"></div>
                          </div>
                          <h4>2/10</h4>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="trip__content">
                    <div className="row">
                      <div className="col-xl-12">
                        <div className="roadmap-container">
                          <svg
                            className="roadmap-svg"
                            viewBox="0 30 400 700"
                            preserveAspectRatio="xMidYMid meet"
                          >
                            {/* Background path (gray) */}
                            <path
                              d={pathD}
                              fill="none"
                              stroke="#E5E7EB"
                              strokeWidth="60"
                              strokeLinecap="round"
                            />

                            {/* Active path (orange) - only first segment */}
                            <path
                              d="M 180 80 Q 280 80, 280 120 Q 280 160, 210 173 Q 80 200"
                              fill="none"
                              stroke="#FFA726"
                              strokeWidth="60"
                              strokeLinecap="round"
                            />

                            {/* Nodes */}
                            {nodes.map((node) => {
                              const x = (node.position.x / 100) * 400;
                              const y = (node.position.y / 100) * 600;

                              if (
                                node.type === "character" &&
                                node.character === "fox"
                              ) {
                                return (
                                  <g key={node.id}>
                                    <image
                                      href="https://public.youware.com/users-website-assets/prod/2bdaf8b6-83e9-4bb9-b09a-6290f6d0f6f0/f148ac3d6d294396884c52920de54f1c.png"
                                      x={x - 35}
                                      y={y - -70}
                                      width="70"
                                      height="70"
                                    />
                                  </g>
                                );
                              }

                              return (
                                <g key={node.id}>
                                  {/* Checkpoint circle */}
                                  <circle
                                    cx={x}
                                    cy={y}
                                    r="22"
                                    fill="white"
                                    className="checkpoint-circle"
                                  />
                                  {/* Điều kiện 1: Nếu locked = false thì tick = true và ngược lại */}
                                  {node.locked && (
                                    <foreignObject
                                      x={x - 9}
                                      y={y - 9}
                                      width="20"
                                      height="20"
                                    >
                                      <Lock size={16} color="#999" />
                                    </foreignObject>
                                  )}

                                  {/* Điều kiện 2: Nếu locked = false và tick = false thì hiển thị icon play */}
                                  {!node.locked && !node.tick && (
                                    <foreignObject
                                      x={x - 9}
                                      y={y - 9}
                                      width="20"
                                      height="20"
                                    >
                                      <Play size={16} color="#FFA726" />
                                    </foreignObject>
                                  )}

                                  {/* Nếu locked = false và tick = true thì hiển thị icon check */}
                                  {!node.locked && node.tick && (
                                    <foreignObject
                                      x={x - 9}
                                      y={y - 9}
                                      width="20"
                                      height="20"
                                    >
                                      <Check size={16} color="#4CAF50" />
                                    </foreignObject>
                                  )}
                                  {/* Label below */}
                                  <rect
                                    x={x - 25}
                                    y={y + 30}
                                    width="50"
                                    height="24"
                                    rx="12"
                                    fill="#E5E7EB"
                                    className="label-bg"
                                  />
                                  <text
                                    x={x}
                                    y={y + 46}
                                    textAnchor="middle"
                                    className="checkpoint-label"
                                    fontSize="11"
                                    fontWeight="600"
                                    fill="#666"
                                  >
                                    {node.label}
                                  </text>
                                </g>
                              );
                            })}
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="trip__topic">
                    <div className="row">
                      <div className="col-xl-12">
                        <span>Chủ đề 2</span>
                        <p>ôn tập và bổ sung</p>
                        <div className="container__line__process">
                          <div className="line__process">
                            <div className="process"></div>
                          </div>
                          <h4>2/10</h4>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* group right */}
              <div className="col-xl-3">
                <div className="group__mission-right">
                  <div className="rankings-mission">
                    <div className="ranking">
                      <span>Bảng xếp hạng</span>
                      <div className="ranking__item">
                        <GiChest />
                        <p>Hoàn thành thêm 9 bài học để mở khóa</p>
                      </div>
                    </div>
                    <div className="mission">
                      <div className="mission__title">
                        <span>Nhiệm vụ hàng ngày</span>
                        <p>Xem tất cả</p>
                      </div>

                      <div className="mission__item">
                        <FaFire />
                        <div className="mission__item-content">
                          <span>Tích lũy 20 kinh nghiệm</span>
                          <div className="container__line__progress">
                            <div className="line__progress">
                              <div className="process"></div>
                            </div>
                          </div>
                        </div>
                        <div className="text-edit">
                          <p>13/20</p>
                        </div>
                      </div>
                      <div className="mission__item">
                        <IoIosBook />
                        <div className="mission__item-content">
                          <span>Hoàn thiện 2 bài tập</span>
                          <div className="container__line__progress">
                            <div className="line__progress">
                              <div className="process"></div>
                            </div>
                          </div>
                        </div>
                        <div className="text-edit">
                          <p>13/20</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="group__ads">
                    <img src={ads} alt="ads" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoTrinhHoc;
