import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa6";
import "./Box.css";
import { BiSolidHide } from "react-icons/bi";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  DeleteToLike,
  GetLikeProduct,
  getProductData,
  GetUserData,
} from "../../servises";

const Box = ({ item, setRestartId }) => {
  const navigate = useNavigate();
  const [like, setLike] = useState(false);
  useEffect(() => {
    GetLikeProduct().then((item) => {

    });
  }, []);

  return (
    <Link to={`/PruductDetail/${item.id}`} className="cardBox">
      <div className="bten">
        <button>Add To Cart</button>
      </div>

      <div className="buttons">
        <button>-40%</button>
      </div>

      <div className="likes">
        <div
          onClick={(e) => {
            e.preventDefault();
          }}
        >
          {item?.is_liked ? (
            <FaHeart
              className="like1"
              onClick={() => {
                DeleteToLike(item.id).then((info) => {
                  setRestartId(info?.error);
                });
              }}
            />
          ) : (
            <FaRegHeart
              className="LikeDefault"
              onClick={() => {
                GetLikeProduct(item.id).then((info) => {
                  if (info?.message) {
                    setRestartId(info?.message);
                  }
                });
              }}
            />
          )}
        </div>

        <div className="like">
          <BiSolidHide className="hideEye" />
        </div>
      </div>

      <div className="image">
        <img
          src={`https://ecommercev01.pythonanywhere.com/${item?.pictures[0]}`}
          alt=""
        />
      </div>

      <h4 className="btnItem">{item?.category?.title}</h4>

      <div className="spans">
        <span className="red">${item?.price}</span>
        <span className="line">${item?.discount_price}</span>
      </div>

      <div className="boxses">
        <div className="icons">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <h5>(88)</h5>
        </div>
      </div>
    </Link>
  );
};

export default Box;
