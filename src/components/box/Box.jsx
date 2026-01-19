import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa6";
import "./Box.css";
import { BiSolidHide } from "react-icons/bi";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { GetLikeProduct, getProductData, GetUserData } from "../../servises";

const Box = ({ item }) => {
  const navigate = useNavigate();
  const [like, setLike] = useState(false);
  useEffect(() => {
    GetLikeProduct().then((item) => {
      console.log(item);
    });
  }, []);

  return (
    <div to={`/PruductDetail/${item.id}`} className="cardBox">
      <div className="bten">
        <button>Add To Cart</button>
      </div>

      <div className="buttons">
        <button>-40%</button>
      </div>

      <div className="likes">
        <div
          className="like"
          onClick={(e) => {
            e.preventDefault();
          }}
        >
          {item?.is_liked ? (
            <FaHeart />
          ) : (
            <FaRegHeart
              onClick={() => {
                GetLikeProduct(item.id).then((info) => {
                  console.log(info);
                  const token = localStorage.getItem("ShopToken");
                  if (!token) {
                    navigate("/SignUp");
                    return;
                  }

                  try {
                    GetLikeProduct(item.id);
                    setLike(true);
                    navigate("/wishlist");
                  } catch (err) {
                    console.log(console.error);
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

      <h4>{item?.category?.title}</h4>

      <div className="spans">
        <span className="red">${item?.price}</span>
        <span className="line">${item?.discount_price}</span>
      </div>

      <div className="boxses">
        <div className="icons">
          <FaStar />
          <h5>(88)</h5>
        </div>
      </div>
    </div>
  );
};

export default Box;
