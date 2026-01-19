import { FaRegHeart, FaStar } from "react-icons/fa6";
import "./ProductDetail.css";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductDetail } from "../../servises";
import { baseUrl } from "../../servises/token";
const ProductDetail = ({ count, setCount }) => {
  const [mainImg, setMainImg] = useState("");
  const [product, setProduct] = useState();
  const { id } = useParams();
  useEffect(() => {
    getProductDetail(id)?.then((data) => {
      console.log(data);
      setMainImg(data?.pictures[0].file);
      setProduct(data);
    });
  }, [id]);
  return (
    <div className="ProductDetail">
      <div className="container">
        <div className="proInfo">
          <Link to={"/account"} className="grey">
            Account
          </Link>
          /<h3 className="grey">Gaming</h3>/
          <h4 className="padgame">Havic HV G-92 Gamepad</h4>
        </div>

        <div className="allGemepad">
          <div className="detailInfo">
            <div className="detailImgs">
              <div className="detailImg">
                {product?.pictures?.map((item) => {
                  return (
                    <div className="proImg">
                      <img
                        onClick={() => {
                          setMainImg(item.file);
                        }}
                        src={`${baseUrl}${item.file}`}
                        alt=""
                      />
                    </div>
                  );
                })}
              </div>
              <div className="detailImg1">
                <img src={`${baseUrl}${mainImg}`} alt="" />
              </div>
            </div>
            <div className="productInfo">
              <h1>Havic HV G-92 Gamepad</h1>
              <div className="productIcons">
                <div className="productIcon">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar className="grey" />
                </div>
                <div className="rewiew">
                  <h5> (150 Reviews)</h5>
                </div>
                /
                <div className="stok">
                  <h4> In Stock</h4>
                </div>
              </div>
              <div className="detailSpan">
                <h1>$192.00</h1>
              </div>
              <div className="detailLorem">
                <p>
                  PlayStation 5 Controller Skin High quality vinyl with air
                  channel adhesive for easy bubble free install & mess free
                  removal Pressure sensitive.
                </p>
              </div>
              <hr />
              <div className="detailColors">
                <h2>Colours:</h2>
                <div className="detailColor">
                  <h3 className="blue">s</h3>
                </div>
                <div className="detailColor">
                  <h3>s</h3>
                </div>
              </div>
              <div className="detailSize">
                <h2>Size:</h2>
                <div className="detailBtn">
                  <button>XS</button>
                  <button>S</button>
                  <button>M</button>
                  <button>L</button>
                  <button>XL</button>
                </div>
              </div>
              <div className="detailButtons">
                <div className="detailButton">
                  <button
                    onClick={() => {
                      setCount(count - 1);
                    }}
                  >
                    -
                  </button>
                  <button>{count}</button>
                  <button
                    onClick={() => {
                      setCount(count + 1);
                    }}
                  >
                    +
                  </button>
                </div>
                <div className="byBtns">
                  <Link to={"/signUp"} className="byBtn">
                    <button>Buy Now</button>
                  </Link>
                  <div className="BtnLike">
                    <button>
                      <FaRegHeart />
                    </button>
                  </div>
                </div>
              </div>
              <div className="deatilPhoto">
                <img src="/imgs/Frame 911.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
