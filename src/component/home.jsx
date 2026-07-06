import {faArrowAltCircleRight} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import React from "react";
import {Carousel} from "react-bootstrap";
import Image from "react-bootstrap/Image";

const Home = () => {
  return (
    <div className="container">
      <div className="">
        <Carousel style={{paddingTop:"10px"}}>
          <Carousel.Item>
            <img
              className="img d-block mx-auto"
              width="1295"
              height="400"
              src="https://i.pinimg.com/originals/b5/fc/e9/b5fce981d298bf989c295a5a4c091812.jpg"
              alt=""
            />
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="img d-block mx-auto"
              width="1295"
              height="400"
              src="https://t3.ftcdn.net/jpg/03/00/69/78/360_F_300697818_2hO5PJsuR9vH4WMeEuFVxr7Ad6U0d8EV.jpg"
              alt=""
            />
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="img d-block mx-auto"
              width="1295"
              height="400"
              src="https://i.pinimg.com/736x/b8/3f/6c/b83f6c2bb10b0bfe7cf4ab07e3e35b41.jpg"
              alt=""
            />
          </Carousel.Item>
        </Carousel>
      </div>
      <div className="container-foot" style={{paddingBottom:"10px"}}>
        <Image
          className="img-00"
          width="650"
          height="400"
          style={{zIndex: "-2"}}
          src={
            "https://cloudfront-eu-central-1.images.arcpublishing.com/businessoffashion/BNS3JGFM2BBQ3MCBNLU3K4GO3E.jpg"
          }
          alt="Image 1"
        />
        <div
          className=""
          style={{
            position: "absolute",
            zIndex: "1",
            color: "white",
            textAlign: "end",
            padding: "160px",
            marginLeft: "130px",
          }}>
          <h4>
            <strong>The Original Market Store</strong> <br /> in your gadget
          </h4>
          <p>Segera pilih dan pesan fashion anda..!</p>
          <a
            className="btn btn-success"
            href="/menu"
            role="button"
            style={{cursor: "pointer"}}>
            <FontAwesomeIcon icon={faArrowAltCircleRight} /> Pesan di Sini
          </a>
        </div>
        <Image
          className="img-0"
          width="650"
          height="400"
          src={"images/Off-the-Wall.jpg"}
          alt="Image 2"
        />
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
          gap:"22px",
          paddingBottom:"10px"
        }}>
        <img
          className="img-1"
          width="308"
          height="290"
          src={"images/1.png"}
          alt=""
        />
        <img
          className="img-1"
          width="308"
          height="290"
          src={"images/2.png"}
          alt=""
        />
        <img
          className="img-1"
          width="308"
          height="290"
          src={"images/3.png"}
          alt=""
        />
        <img
          className="img-1"
          width="308"
          height="290"
          src={"images/4.png"}
          alt=""
        />
      </div>
      <div className="pic-grid-img-1">
        <img
          className="img-1"
          height="500px"
          width="415"
          src="images/5.jpg"
          alt=""
          srcset=""
        />
        <img
          className="img-1"
          height="500px"
          width="415"
          src="images/6.jpg"
          alt=""
          srcset=""
        />
        <img
          className="img-1"
          height="500px"
          width="415"
          src="images/7.jpg"
          alt=""
        />
        <h4 className="info-of-img-below">For the Young, Wild & Stylish</h4>
        <h4 className="info-of-img-below">Just like your way to Conquer</h4>
        <h4 className="info-of-img-below">Stands out like the Sun</h4>
      </div> <br />
      <div>
        <h2 className=" head-of-offer">TRENDING NOW</h2>
        <p className=" para-of-offer">From the runway to your wadrobe</p>
      </div>
      <div className=" index-grid-img-2">
        <img className="img-1" src="images/12.jpg" id="trans-img" alt=""/>
        <img className="img-1" src="images/9.jpeg" alt="" />
        <img className="img-1" src="images/10.jpg" alt="" />
        <img className="img-1" src="images/11.jpg" alt="" srcset=""/>
        <img className="img-1" src="images/8.jpeg" alt="" srcset=""/>
        <img className="img-1" src="images/13.webp" alt="" srcset=""/>
      </div>
      <br /><br />
      <div>
        <h2 className=" head-of-offer">STYLES TO STEAL</h2>
        <p className=" para-of-offer">Inspired by influencer</p>
      </div>
      <div className=" index-grid-img-3">
        <img className="img-3" src="images/girl1.png" alt="" />
        <img className="img-3" src="images/girl2.png" alt="" srcset=""/>
        <img className="img-3" src="images/girl3.png" alt="" />
        <img className="img-3" src="images/girl4.png" alt="" srcset=""/>
      </div>
    </div>
  );
};

export default Home;
